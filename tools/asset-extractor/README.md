# Asset Extractor — Read-Only Tooling

Read-only Python 3 CLI tooling for inspecting a user's legally purchased copy of *Grand Theft Auto: San Andreas* (PC 1.0).

## Hard Legal Guarantee

Tools in this directory **never** extract, copy, modify, create, or delete any file in your game directory. Do **not** place game files inside this repository; the root `.gitignore` blocks `.img`, `.txd`, `.dff`, `.col`, `.ifp`, `.scm`, `.exe`, `.asi`, `.wav`, `.ogg`, and `game_files/`.

## Requirements

- **Python 3.9+** (standard library only — zero third-party runtime dependencies)

## 1. Verify Legal Install (`verify_install.py`)

```bash
python tools/asset-extractor/verify_install.py "C:\Path\To\GTA San Andreas"
```

Options:
- `--no-hash` — Skip SHA-256 hashing and report sizes only.
- `--indent N` — JSON indentation level (default `2`; `0` for compact output).

Exit codes: `0` when all required targets exist cleanly, `1` when missing or unreadable.

## 2. Inspect VER2 Archive Directory (`read_img.py`)

Lists internal filenames, sector/byte offsets, and byte sizes from a legal `models/gta3.img` archive in **strictly read-only** mode:

```bash
python tools/asset-extractor/read_img.py "C:\Path\To\GTA San Andreas\models\gta3.img"
python tools/asset-extractor/read_img.py "C:\Path\To\GTA San Andreas\models\gta3.img" --filter .dff --limit 20
python tools/asset-extractor/read_img.py "C:\Path\To\GTA San Andreas\models\gta3.img" --filter cheetah
```

Options:
- `--filter TEXT` — Case-insensitive substring match against internal filenames.
- `--limit N` — Cap returned entries (retains accurate `total_entries` and `matched_entries`).
- `--indent N` — JSON indentation level (default `2`; `0` for compact output).

## Running Unit Tests

Uses only synthetic in-memory VER2 archives (zero game files required):

```bash
python -m unittest discover -s tools/asset-extractor -p "test_*.py" -v
```
