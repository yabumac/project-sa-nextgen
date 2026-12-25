# Asset Extractor — Install Verifier

Read-only Python 3 CLI tooling for inspecting a user's legally purchased copy of *Grand Theft Auto: San Andreas* (PC 1.0).

## Hard Legal Guarantee

`verify_install.py` **never** copies, extracts, modifies, creates, or deletes any file in your game directory. Do **not** place game files inside this repository; the root `.gitignore` blocks `.img`, `.txd`, `.dff`, `.col`, `.ifp`, `.scm`, `.exe`, `.asi`, `.wav`, `.ogg`, and `game_files/`.

## Requirements

- **Python 3.9+** (standard library only — `requirements.txt` has no external runtime dependencies)

## Usage

```bash
python tools/asset-extractor/verify_install.py "C:\Path\To\GTA San Andreas"
```

### Options

- `--no-hash` — Skip SHA-256 hashing and report file existence and byte sizes only (faster on HDDs).
- `--indent N` — Control JSON output indentation (default `2`; pass `0` for single-line output).

### Verified Targets

| Relative Path | Type | Purpose |
| --- | --- | --- |
| `models/gta3.img` | File | Core world and vehicle archive presence |
| `audio/SFX` | Directory | Sound effects bank directory |
| `audio/streams` | Directory | Radio & voice stream directory |
| `data/script/main.scm` | File | Compiled mission script reference |

### Exit Codes

- `0` — Install directory exists and all required targets were found with no read errors.
- `1` — Install directory is missing/invalid, one or more targets are missing, or a read error occurred.

### Sample JSON Shape

```json
{
  "schema_version": "1.0.0",
  "checked_at_utc": "2026-12-25T10:55:00+00:00",
  "install_path": "C:\\Path\\To\\GTA San Andreas",
  "install_exists": true,
  "read_only": true,
  "hashing_enabled": true,
  "is_complete": true,
  "targets": {
    "models/gta3.img": { "kind": "file", "exists": true, "size_bytes": 0, "sha256": "..." },
    "audio/SFX": { "kind": "directory", "exists": true, "file_count": 0, "total_size_bytes": 0, "files": [] },
    "audio/streams": { "kind": "directory", "exists": true, "file_count": 0, "total_size_bytes": 0, "files": [] },
    "data/script/main.scm": { "kind": "file", "exists": true, "size_bytes": 0, "sha256": "..." }
  },
  "missing": [],
  "warnings": []
}
```
