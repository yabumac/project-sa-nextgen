# Contributing to Project SA: NextGen

Welcome! Read [`docs/VISION.md`](docs/VISION.md) and [`docs/LEGAL.md`](docs/LEGAL.md) first. **Hard rule:** never commit, upload, or attach copyrighted Rockstar Games files (`.img`, `.txd`, `.dff`, `.col`, `.ifp`, `.scm`, `.wav`, `.ogg`, `.exe`, `.asi`, or `game_files/`).

## 3-Step Onboarding

### Step 1 — Set Up a Clean Local Environment
- Fork and clone `https://github.com/yabumac/project-sa-nextgen`.
- Keep your legally purchased GTA: San Andreas PC 1.0 install **outside** this repository.
- Verify your local install read-only with Python 3.9+:
  ```bash
  python tools/asset-extractor/verify_install.py "C:\Path\To\GTA San Andreas"
  ```

### Step 2 — Pick One Track & Claim an Issue
Choose an open ticket labeled `good first issue` on [GitHub Issues](https://github.com/yabumac/project-sa-nextgen/issues), then drop a quick note in our [Discord](https://discord.gg/bsQFNCyw):

- **Python Tooling (`tools/asset-extractor/`)** — Keep parsers strictly read-only, standard-library only when possible, and covered by synthetic in-memory unit tests (`test_*.py`). Run:
  ```bash
  python -m unittest discover -s tools/asset-extractor -p "test_*.py" -v
  ```
- **3D Blender Vehicles (`engine/garage/`)** — All submitted vehicles must be **original or permission-cleared** unbadged models inspired by real-world eras—never converted Rockstar `.dff`/`.txd` meshes. Use Blender 4.2+, real-world meter scale (exporting to UE5 cm, `X` forward / `Z` up), separate wheel/door/hood pivots, and match sockets defined in [`engine/garage/vehicle_schema.json`](engine/garage/vehicle_schema.json). (Install **DragonFF** or **INU Tools 1.7** locally only if inspecting proportions for reference.)
- **Unreal Engine 5 Gameplay (`engine/ProjectSANextGen/`)** — Follow [`docs/UE5_SETUP.md`](docs/UE5_SETUP.md) for folder layout, Chaos Vehicles handling contracts, and Git LFS rules before adding `.uasset` or `.umap` files.

### Step 3 — Open a Clean-Room Pull Request
1. Create a feature branch (`git checkout -b feat/short-name`).
2. Verify `git status` contains zero copyrighted files and zero UE5 build caches (`Binaries/`, `DerivedDataCache/`, `Intermediate/`, `Saved/`).
3. Include test output (for Python/schema PRs) or a short screenshot/clip (for 3D/UE5 PRs) and link the issue number in your PR description.
