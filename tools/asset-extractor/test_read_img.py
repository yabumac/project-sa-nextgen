#!/usr/bin/env python3
"""Unit tests for read_img.py using synthetic in-memory VER2 archives."""

from __future__ import annotations

import contextlib
import io
import json
from pathlib import Path
import struct
import sys
import tempfile
import unittest

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import read_img  # noqa: E402


def build_synthetic_ver2(
    entries: list[tuple[int, int, str]],
    *,
    signature: bytes = b"VER2",
    payload_sectors: int = 16,
) -> bytes:
    """Build a synthetic VER2 .img archive in memory.

    Each entry is (streaming_size_sectors, archive_size_sectors, filename).
    """
    header_and_dir_bytes = read_img.HEADER_STRUCT.size + len(entries) * read_img.ENTRY_STRUCT.size
    first_data_sector = (header_and_dir_bytes + read_img.SECTOR_SIZE - 1) // read_img.SECTOR_SIZE
    next_sector = first_data_sector

    buf = bytearray(struct.pack("<4sI", signature, len(entries)))
    for streaming_size, archive_size, name in entries:
        encoded = name.encode("ascii")[:23]
        padded_name = encoded + b"\x00" * (24 - len(encoded))
        buf.extend(read_img.ENTRY_STRUCT.pack(next_sector, streaming_size, archive_size, padded_name))
        used = streaming_size if streaming_size != 0 else archive_size
        next_sector += used

    target_size = max(next_sector, first_data_sector + payload_sectors) * read_img.SECTOR_SIZE
    if len(buf) < target_size:
        buf.extend(b"\x00" * (target_size - len(buf)))
    return bytes(buf)


class ReadImgVer2Tests(unittest.TestCase):
    def setUp(self) -> None:
        self.sample_entries = [
            (2, 0, "cheetah.dff"),
            (1, 0, "cheetah.txd"),
            (0, 3, "savanna.dff"),
            (4, 0, "ganton_block.col"),
        ]
        self.archive_bytes = build_synthetic_ver2(self.sample_entries)

    def test_parses_header_offsets_and_sizes(self) -> None:
        manifest = read_img.parse_ver2_stream(io.BytesIO(self.archive_bytes))
        self.assertEqual(manifest["format"], "VER2")
        self.assertTrue(manifest["read_only"])
        self.assertEqual(manifest["total_entries"], 4)
        self.assertEqual(manifest["matched_entries"], 4)
        self.assertEqual(manifest["returned_entries"], 4)
        self.assertEqual(manifest["warnings"], [])

        first = manifest["entries"][0]
        self.assertEqual(first["name"], "cheetah.dff")
        self.assertEqual(first["offset_sectors"], 1)
        self.assertEqual(first["byte_offset"], 2048)
        self.assertEqual(first["size_bytes"], 2 * 2048)

        # Fallback to archive_size_sectors when streaming_size_sectors is 0.
        savanna = manifest["entries"][2]
        self.assertEqual(savanna["name"], "savanna.dff")
        self.assertEqual(savanna["streaming_size_sectors"], 0)
        self.assertEqual(savanna["archive_size_sectors"], 3)
        self.assertEqual(savanna["size_bytes"], 3 * 2048)
        self.assertEqual(savanna["byte_offset"], 4 * 2048)

    def test_filter_is_case_insensitive_substring(self) -> None:
        dff_manifest = read_img.parse_ver2_stream(
            io.BytesIO(self.archive_bytes), name_filter=".DFF"
        )
        self.assertEqual(dff_manifest["matched_entries"], 2)
        self.assertEqual([e["name"] for e in dff_manifest["entries"]], ["cheetah.dff", "savanna.dff"])

        cheetah_manifest = read_img.parse_ver2_stream(
            io.BytesIO(self.archive_bytes), name_filter="Cheetah"
        )
        self.assertEqual(cheetah_manifest["matched_entries"], 2)
        self.assertEqual([e["name"] for e in cheetah_manifest["entries"]], ["cheetah.dff", "cheetah.txd"])

    def test_limit_caps_returned_entries_only(self) -> None:
        manifest = read_img.parse_ver2_stream(io.BytesIO(self.archive_bytes), limit=2)
        self.assertEqual(manifest["total_entries"], 4)
        self.assertEqual(manifest["matched_entries"], 4)
        self.assertEqual(manifest["returned_entries"], 2)
        self.assertEqual(len(manifest["entries"]), 2)

        zero_manifest = read_img.parse_ver2_stream(io.BytesIO(self.archive_bytes), limit=0)
        self.assertEqual(zero_manifest["matched_entries"], 4)
        self.assertEqual(zero_manifest["returned_entries"], 0)
        self.assertEqual(zero_manifest["entries"], [])

    def test_rejects_negative_limit(self) -> None:
        with self.assertRaises(ValueError):
            read_img.parse_ver2_stream(io.BytesIO(self.archive_bytes), limit=-1)

    def test_rejects_invalid_signature(self) -> None:
        bad = build_synthetic_ver2(self.sample_entries, signature=b"DIR1")
        with self.assertRaises(read_img.ImgFormatError):
            read_img.parse_ver2_stream(io.BytesIO(bad))

    def test_rejects_truncated_header_and_directory(self) -> None:
        with self.assertRaises(read_img.ImgFormatError):
            read_img.parse_ver2_stream(io.BytesIO(b"VER2"))

        truncated_dir = struct.pack("<4sI", b"VER2", 5) + b"\x00" * 32
        with self.assertRaises(read_img.ImgFormatError):
            read_img.parse_ver2_stream(io.BytesIO(truncated_dir))

    def test_warns_on_out_of_bounds_entry(self) -> None:
        tiny = struct.pack("<4sI", b"VER2", 1) + read_img.ENTRY_STRUCT.pack(
            10, 5, 0, b"missing.dff" + b"\x00" * 13
        )
        manifest = read_img.parse_ver2_stream(io.BytesIO(tiny))
        self.assertEqual(manifest["total_entries"], 1)
        self.assertEqual(len(manifest["warnings"]), 1)

    def test_cli_outputs_valid_json_without_modifying_file(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            archive = Path(tmp) / "synthetic.img"
            archive.write_bytes(self.archive_bytes)
            before_bytes = archive.read_bytes()

            stdout = io.StringIO()
            with contextlib.redirect_stdout(stdout):
                exit_code = read_img.main(
                    [str(archive), "--filter", "cheetah", "--limit", "1", "--indent", "0"]
                )

            self.assertEqual(exit_code, 0)
            parsed = json.loads(stdout.getvalue())
            self.assertEqual(parsed["matched_entries"], 2)
            self.assertEqual(parsed["returned_entries"], 1)
            self.assertEqual(parsed["entries"][0]["name"], "cheetah.dff")
            self.assertEqual(archive.read_bytes(), before_bytes)


if __name__ == "__main__":
    unittest.main()
