#!/usr/bin/env python3
"""Read-only verifier for a legal GTA: San Andreas PC 1.0 installation directory.

Inspects required archives and audio directories without modifying, creating, or
copying any files, and emits a structured JSON report to stdout.
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import sys
from typing import Any

CHUNK_SIZE = 1024 * 1024  # 1 MiB streaming buffer

# Relative paths required for a baseline PC 1.0 installation check.
REQUIRED_TARGETS: tuple[tuple[str, str], ...] = (
    ("models/gta3.img", "file"),
    ("audio/SFX", "directory"),
    ("audio/streams", "directory"),
    ("data/script/main.scm", "file"),
)

SCHEMA_VERSION = "1.0.0"


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        while True:
            chunk = handle.read(CHUNK_SIZE)
            if not chunk:
                break
            digest.update(chunk)
    return digest.hexdigest()


def resolve_case_insensitive(base: Path, relative_posix: str) -> Path | None:
    """Resolve a relative path under base, supporting case-insensitive matches on Linux/macOS."""
    direct = base / relative_posix
    if direct.exists():
        return direct

    current = base
    for part in relative_posix.split("/"):
        if not current.is_dir():
            return None
        try:
            children = {entry.name.lower(): entry for entry in current.iterdir()}
        except OSError:
            return None
        match = children.get(part.lower())
        if match is None:
            return None
        current = match
    return current


def inspect_file(target_path: Path, rel_path: str, compute_hash: bool) -> dict[str, Any]:
    record: dict[str, Any] = {
        "path": rel_path,
        "kind": "file",
        "exists": True,
        "resolved_path": str(target_path),
        "size_bytes": None,
        "sha256": None,
        "error": None,
    }
    try:
        stat = target_path.stat()
        record["size_bytes"] = stat.st_size
        if compute_hash:
            record["sha256"] = sha256_file(target_path)
    except OSError as exc:
        record["error"] = f"{type(exc).__name__}: {exc}"
    return record


def inspect_directory(target_path: Path, rel_path: str, compute_hash: bool) -> dict[str, Any]:
    record: dict[str, Any] = {
        "path": rel_path,
        "kind": "directory",
        "exists": True,
        "resolved_path": str(target_path),
        "file_count": 0,
        "total_size_bytes": 0,
        "files": [],
        "error": None,
    }
    files_info: list[dict[str, Any]] = []
    total_size = 0

    try:
        entries = sorted(
            (p for p in target_path.rglob("*") if p.is_file()),
            key=lambda p: p.relative_to(target_path).as_posix().lower(),
        )
    except OSError as exc:
        record["error"] = f"{type(exc).__name__}: {exc}"
        return record

    for file_path in entries:
        rel_child = file_path.relative_to(target_path).as_posix()
        item: dict[str, Any] = {
            "name": rel_child,
            "size_bytes": None,
            "sha256": None,
            "error": None,
        }
        try:
            size = file_path.stat().st_size
            item["size_bytes"] = size
            total_size += size
            if compute_hash:
                item["sha256"] = sha256_file(file_path)
        except OSError as exc:
            item["error"] = f"{type(exc).__name__}: {exc}"
        files_info.append(item)

    record["file_count"] = len(files_info)
    record["total_size_bytes"] = total_size
    record["files"] = files_info
    return record


def verify_install(install_path: Path, compute_hash: bool = True) -> dict[str, Any]:
    resolved_root = install_path.expanduser()
    report: dict[str, Any] = {
        "schema_version": SCHEMA_VERSION,
        "checked_at_utc": utc_now_iso(),
        "install_path": str(resolved_root),
        "install_exists": False,
        "read_only": True,
        "hashing_enabled": compute_hash,
        "is_complete": False,
        "targets": {},
        "missing": [],
        "warnings": [],
    }

    try:
        root_exists = resolved_root.exists()
        root_is_dir = resolved_root.is_dir()
    except OSError as exc:
        report["missing"] = [rel for rel, _ in REQUIRED_TARGETS]
        report["warnings"].append(f"Unable to access install path: {exc}")
        return report

    if not root_exists:
        report["missing"] = [rel for rel, _ in REQUIRED_TARGETS]
        report["warnings"].append("Installation directory does not exist.")
        return report

    if not root_is_dir:
        report["missing"] = [rel for rel, _ in REQUIRED_TARGETS]
        report["warnings"].append("Provided path is a file, not a directory.")
        return report

    report["install_exists"] = True

    missing: list[str] = []
    warnings: list[str] = []

    for rel_path, expected_kind in REQUIRED_TARGETS:
        found = resolve_case_insensitive(resolved_root, rel_path)
        if found is None:
            missing.append(rel_path)
            report["targets"][rel_path] = {
                "path": rel_path,
                "kind": expected_kind,
                "exists": False,
                "resolved_path": None,
                "error": "Not found",
            }
            continue

        if expected_kind == "file" and not found.is_file():
            missing.append(rel_path)
            report["targets"][rel_path] = {
                "path": rel_path,
                "kind": expected_kind,
                "exists": False,
                "resolved_path": str(found),
                "error": "Expected a file, found a directory or special path",
            }
            warnings.append(f"{rel_path} exists but is not a regular file.")
            continue

        if expected_kind == "directory" and not found.is_dir():
            missing.append(rel_path)
            report["targets"][rel_path] = {
                "path": rel_path,
                "kind": expected_kind,
                "exists": False,
                "resolved_path": str(found),
                "error": "Expected a directory, found a file or special path",
            }
            warnings.append(f"{rel_path} exists but is not a directory.")
            continue

        if expected_kind == "file":
            entry = inspect_file(found, rel_path, compute_hash)
            if entry.get("size_bytes") == 0:
                warnings.append(f"{rel_path} is empty (0 bytes).")
        else:
            entry = inspect_directory(found, rel_path, compute_hash)
            if entry.get("file_count") == 0:
                warnings.append(f"{rel_path} directory is empty.")

        if entry.get("error"):
            warnings.append(f"Error inspecting {rel_path}: {entry['error']}")

        report["targets"][rel_path] = entry

    report["missing"] = missing
    report["warnings"] = warnings
    report["is_complete"] = (
        len(missing) == 0
        and all(t.get("error") is None for t in report["targets"].values())
        and all(
            all(f.get("error") is None for f in t.get("files", []))
            for t in report["targets"].values()
            if t.get("kind") == "directory"
        )
    )
    return report


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="verify_install.py",
        description=(
            "Read-only verifier for a user's legal GTA: San Andreas PC 1.0 installation. "
            "Checks required archives/folders and outputs a JSON summary with sizes and SHA-256 hashes."
        ),
    )
    parser.add_argument(
        "install_path",
        type=Path,
        help="Path to your legal GTA: San Andreas PC 1.0 installation directory.",
    )
    parser.add_argument(
        "--no-hash",
        action="store_true",
        help="Skip SHA-256 hashing and report file sizes only for a faster check.",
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
    report = verify_install(args.install_path, compute_hash=not args.no_hash)
    indent = args.indent if args.indent and args.indent > 0 else None
    print(json.dumps(report, indent=indent))
    return 0 if report["is_complete"] else 1


if __name__ == "__main__":
    sys.exit(main())
