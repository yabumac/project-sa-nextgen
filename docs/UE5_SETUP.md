# Unreal Engine 5 Setup — Project SA: NextGen

**Unreal Engine 5** is the locked engine target for **Project SA: NextGen**, targeting a 64-bit Ganton / Grove Street vertical slice powered by **Chaos Vehicles** and physically based rendering (PBR).

## Folder Layout

All Unreal Engine assets and C++ source live under `engine/ProjectSANextGen/`:

```text
engine/
├── garage/
│   ├── vehicle_schema.json             # UE5 vehicle, Chaos handling & mod-slot contract
│   └── examples/
│       └── savanna_nextgen.json        # Example unbadged vehicle config
└── ProjectSANextGen/
    ├── ProjectSANextGen.uproject       # UE5 project descriptor (enable ChaosVehiclesPlugin)
    ├── Config/                         # DefaultEngine.ini, DefaultInput.ini, etc. (tracked in Git)
    ├── Content/
    │   ├── Core/                       # GameModes, PlayerController, install-loader bridge
    │   ├── Vehicles/                   # Original / permission-cleared skeletal meshes & MI_*
    │   ├── Environments/
    │   │   └── Ganton_Block01/         # Phase 02 vertical slice block
    │   └── Audio/                      # Original foley & DSP graphs (NO Rockstar audio)
    ├── Plugins/                        # Clean-room plugins (e.g., runtime legal asset reader)
    └── Source/
        └── ProjectSANextGen/           # C++20 gameplay & loader modules
```

> **Asset Boundary:** Original voice acting, radio feel, and mission metadata are read **strictly at runtime** from the player's own legal PC 1.0 directory. Never import Rockstar `.img`, `.txd`, `.dff`, `.col`, `.ifp`, `.scm`, `.wav`, or `.ogg` files into `Content/`.

## Strict `.gitignore` Rules (Root `.gitignore`)

Compiled caches and machine-specific IDE outputs are blocked at the repository root and must never be committed:

- `Binaries/` — Compiled engine/game binaries
- `DerivedDataCache/` — Local shader & asset cache (multi-GB)
- `Intermediate/` — Generated headers, build artifacts, and temp files
- `Saved/` — Logs, autosaves, screenshots, and local config overrides
- `Build/`, `.vs/`, `*.sln`, `*.suo`, `*.VC.db`, `*.opensdf`, `*.opendb`, `*.sdf`, `*.xcodeproj`, `*.xcworkspace`

## Git LFS Rules (`.uasset` & `.umap`)

Install [Git LFS](https://git-lfs.com/) before creating or committing binary Unreal assets so Git history stays lightweight.

```bash
git lfs install
```

Add the following entries to a root `.gitattributes` file right before the first UE5 binary asset commit:

```gitattributes
# Unreal Engine binary assets tracked via Git LFS
*.uasset filter=lfs diff=lfs merge=lfs -text
*.umap   filter=lfs diff=lfs merge=lfs -text

# Optional original source textures/meshes stored outside Content/
*.fbx filter=lfs diff=lfs merge=lfs -text
*.tga filter=lfs diff=lfs merge=lfs -text
```

> **Note on Audio:** Root `.gitignore` globally blocks `*.wav` and `*.ogg` to prevent accidental commits of Rockstar game audio. If original contributor foley stems are later stored in Git, place them under a dedicated path (e.g., `engine/ProjectSANextGen/SourceAudio/`) with explicit negative `.gitignore` + LFS rules reviewed by maintainers.

## Coordinate & Physics Conventions

- **World Scale:** `1 Unreal Unit = 1 cm` (export Blender meshes at metric scale with UE5 axis conversion: `X` forward, `Y` right, `Z` up).
- **Vehicle Contract:** Every UE5 vehicle asset must have a matching JSON config validated against [`engine/garage/vehicle_schema.json`](../engine/garage/vehicle_schema.json).
- **Target Performance:** 60+ FPS at 1440p on mid-range hardware for Phase 02 (`Ganton_Block01`, 3–5 remade vehicles).
