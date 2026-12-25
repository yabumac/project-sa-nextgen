# Project SA: NextGen

> **Original voices. Original story. Everything else rebuilt for modern hardware.**

An open-source, community-driven, non-commercial total remake of *Grand Theft Auto: San Andreas*. This repository strictly hosts clean-room code, documentation, tooling, and the contributor landing page—**zero copyrighted Rockstar Games assets are hosted or distributed here.**

## Repository Layout

```text
.
├── docs/
│   ├── VISION.md               # Core direction and design scope
│   └── LEGAL.md                # Hard asset boundary rules
├── tools/
│   └── asset-extractor/        # Read-only Python CLI tools for legal local installs
│       ├── verify_install.py
│       ├── requirements.txt
│       └── README.md
├── website/                    # Contributor landing page (React + TypeScript + Vite + Tailwind v4)
└── .gitignore                  # Blocks *.img, *.txd, *.dff, *.col, *.ifp, *.scm, *.exe, *.asi, *.wav, *.ogg, game_files/
```

## Quick Start

### 1. Verify Your Legal PC 1.0 Install (Read-Only)

```bash
python tools/asset-extractor/verify_install.py "C:\Path\To\GTA San Andreas"
```

Pass `--no-hash` for a quick existence/size check without SHA-256 hashing. See [`tools/asset-extractor/README.md`](tools/asset-extractor/README.md).

### 2. Run the Contributor Website Locally

```bash
cd website
npm install
npm run dev
```

For Vercel deployment, import this repository and set **Root Directory** to `website`. The static build outputs to `website/dist/` with headers configured in `website/vercel.json`.

## Contributing

1. Read [`docs/VISION.md`](docs/VISION.md) and [`docs/LEGAL.md`](docs/LEGAL.md) before opening a PR.
2. Never commit extracted or copyrighted game archives, audio, scripts, or executables.
3. Grab an open issue labeled **`good first issue`** on [GitHub Issues](https://github.com/yabumac/project-sa-nextgen/issues) and share your work with the team.

### 3D Asset Bridge (Blender 4.2+)

Contributors inspecting legacy formats locally (never committed to Git) can install Blender 4.2+ with either:
- **DragonFF** (`Blender → Preferences → Get Extensions → DragonFF`)
- **INU Tools 1.7** (`INU-ez/INU_Tools-GTA-sa-` on GitHub)

## Community Links

- **GitHub:** https://github.com/yabumac/project-sa-nextgen
- **Discord:** _Add invite link here and in `website/src/data/site.ts`_

## Legal Notice

Project SA: NextGen is a non-commercial, fan-made open-source project and is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive Software, Inc. Players must supply their own legally purchased copy of *Grand Theft Auto: San Andreas*.
