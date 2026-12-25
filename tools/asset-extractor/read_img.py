#!/usr/bin/env python3
"""Read-only parser for GTA: San Andreas VER2 IMG archives (e.g., models/gta3.img).

Reads only the 8-byte VER2 header and 32-byte directory entry table, emitting a
searchable JSON manifest of internal filenames, byte offsets, and byte sizes.
Never extracts, copies, creates, or modifies any game files.
"""

from __future__ import annotations

import argparse
import io
import json
from pathlib import Path
import struct
import sys
from typing import Any, BinaryIO

IMG_SIGNATURE = b"VER2"
HEADER_STRUCT = struct.Struct("<4sI")  # signature (4 bytes), entry_count (uint32)
ENTRY_STRUCT = struct.Struct("<IHH24s")  # offset, streaming_size, archive_size, name
SECTOR_SIZE = 2048
SCHEMA_VERSION = "1.0.0"


class ImgFormatError(ValueError):
    """Raised when an input stream is not a valid VER2 IMG archive."""


def _decode_entry_name(raw_name: bytes) -> str:
    """Decode a null-terminated 24-byte IMG directory entry name."""
    trimmed = raw_name.split(b"\x00", 1)[0]
    try:
        return trimmed.decode("ascii")
    except UnicodeDecodeError:
        return trimmed.decode("latin-1", errors="replace")


def parse_ver2_stream(
    stream: BinaryIO,
    archive_size_bytes: int | None = None,
    archive_path: str = "<memory>",
    name_filter: str | None = None,
    limit: int | None = None,
) -> dict[str, Any]:
    """Parse a VER2 IMG archive from a readable binary stream without mutation."""
    if limit is not None and limit < 0:
        raise ValueError("--limit must be a non-negative integer.")

    stream.seek(0, io.SEEK_END)
    actual_size = stream.tell() if archive_size_bytes is None else archive_size_bytes
    stream.seek(0)

    if actual_size < HEADER_STRUCT.size:
        raise ImgFormatError(
            f"Archive is too small ({actual_size} bytes); expected at least "
            f"{HEADER_STRUCT.size} bytes for VER2 header."
        )

    header_bytes = stream.read(HEADER_STRUCT.size)
    if len(header_bytes) != HEADER_STRUCT.size:
        raise ImgFormatError("Unexpected end of stream while reading VER2 header.")

    signature, entry_count = HEADER_STRUCT.unpack(header_bytes)
    if signature != IMG_SIGNATURE:
        raise ImgFormatError(
            f"Invalid IMG signature {signature!r}; expected {IMG_SIGNATURE!r} (VER2)."
        )

    directory_bytes_len = entry_count * ENTRY_STRUCT.size
    directory_end = HEADER_STRUCT.size + directory_bytes_len
    if directory_end > actual_size:
        raise ImgFormatError(
            f"Truncated VER2 directory: header declares {entry_count} entries "
            f"({directory_end} bytes required), but archive is {actual_size} bytes."
        )

    directory_data = stream.read(directory_bytes_len)
    if len(directory_data) != directory_bytes_len:
        raise ImgFormatError("Unexpected end of stream while reading VER2 directory table.")

    warnings: list[str] = []
    needle = name_filter.lower() if name_filter else None
    matched_entries: list[dict[str, Any]] = []
    out_of_bounds_count = 0

    for idx, (offset_sectors, streaming_size, archive_size, raw_name) in enumerate(
        ENTRY_STRUCT.iter_unpack(directory_data)
    ):
        name = _decode_entry_name(raw_name)
        effective_sectors = streaming_size if streaming_size != 0 else archive_size
        byte_offset = offset_sectors * SECTOR_SIZE
        size_bytes = effective_sectors * SECTOR_SIZE

        if byte_offset + size_bytes > actual_size:
            out_of_bounds_count += 1

        if needle is not None and needle not in name.lower():
            continue

        matched_entries.append(
            {
                "index": idx,
                "name": name,
                "offset_sectors": offset_sectors,
                "byte_offset": byte_offset,
                "streaming_size_sectors": streaming_size,
                "archive_size_sectors": archive_size,
                "size_bytes": size_bytes,
            }
        )

    if out_of_bounds_count > 0:
        warnings.append(
            f"{out_of_bounds_count} directory entry/entries extend past archive EOF."
        )

    returned_entries = matched_entries if limit is None else matched_entries[:limit]

    return {
        "schema_version": SCHEMA_VERSION,
        "format": "VER2",
        "read_only": True,
        "archive_path": archive_path,
        "archive_size_bytes": actual_size,
        "sector_size_bytes": SECTOR_SIZE,
        "total_entries": entry_count,
        "matched_entries": len(matched_entries),
        "returned_entries": len(returned_entries),
        "filter": name_filter,
        "limit": limit,
        "warnings": warnings,
        "entries": returned_entries,
    }


def read_img_manifest(
    archive_path: Path,
    name_filter: str | None = None,
    limit: int | None = None,
) -> dict[str, Any]:
    """Open an IMG file strictly read-only and return its parsed JSON manifest."""
    expanded = archive_path.expanduser()
    if not expanded.exists():
        raise FileNotFoundError(f"Archive not found: {expanded}")
    if not expanded.is_file():
        raise IsADirectoryError(f"Expected a file, got a directory: {expanded}")

    size_bytes = expanded.stat().st_size
    with expanded.open("rb") as handle:
        return parse_ver2_stream(
            handle,
            archive_size_bytes=size_bytes,
            archive_path=str(expanded),
            name_filter=name_filter,
            limit=limit,
        )


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="read_img.py",
        description=(
            "Read-only GTA: San Andreas VER2 .img directory parser. Outputs a searchable "
            "JSON manifest of internal filenames, byte offsets, and sizes without extracting "
            "or modifying any files."
        ),
    )
    parser.add_argument(
        "archive_path",
        type=Path,
        help="Path to a legal GTA: San Andreas VER2 archive (e.g., models/gta3.img).",
    )
    parser.add_argument(
        "--filter",
        dest="name_filter",
        default=None,
        help="Case-insensitive substring filter (e.g., .dff, .txd, cheetah).",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="Maximum number of matched entries to include in the output array.",
    )
    parser.add_argument(
        "--indent",
        type=int,
        default=2,
        help="JSON indentation level (default: 2; use 0 for compact output).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    indent = args.indent if args.indent and args.indent > 0 else None
    try:
        manifest = read_img_manifest(
            args.archive_path,
            name_filter=args.name_filter,
            limit=args.limit,
        )
    except (OSError, ValueError) as exc:
        print(json.dumps({"error": f"{type(exc).__name__}: {exc}"}), file=sys.stderr)
        return 1

    print(json.dumps(manifest, indent=indent))
    return 0


if __name__ == "__main__":
    sys.exit(main())
