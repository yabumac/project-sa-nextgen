import conceptCuldesac from '../assets/concept-culdesac.jpg';
import conceptGarage from '../assets/concept-garage.jpg';
import conceptFreeway from '../assets/concept-freeway.jpg';
import conceptCanyon from '../assets/concept-canyon.jpg';

export type RoleCategory =
  | 'All'
  | 'Engineering'
  | '3D & World'
  | 'Audio'
  | 'AI & Tooling'
  | 'QA & Lore';

export interface VisionPillar {
  index: string;
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ConceptShot {
  id: string;
  index: string;
  title: string;
  location: string;
  lighting: string;
  caption: string;
  focus: string;
  image: string;
  alt: string;
}

export interface PipelineCallout {
  index: string;
  label: string;
  value: string;
  detail: string;
}

export interface RoadmapPhase {
  index: string;
  phase: string;
  title: string;
  subtitle: string;
  status: 'FOUNDATION' | 'ACTIVE FOCUS' | 'PLANNED' | 'FUTURE';
  isActive?: boolean;
  summary: string;
  deliverables: string[];
}

export interface StarterIssue {
  id: string;
  title: string;
  difficulty: 'Good First Issue' | 'Intermediate' | 'Core System';
  url: string;
}

export interface ContributorRole {
  id: string;
  index: string;
  title: string;
  category: Exclude<RoleCategory, 'All'>;
  shortDesc: string;
  fullDesc: string;
  skills: string[];
  stack: string[];
  openIssuesCount: number;
  githubUrl: string;
  starterIssues: StarterIssue[];
}

/**
 * Discord invite is a placeholder—replace once the Discord server is live.
 * GitHub links point to https://github.com/yabumac/project-sa-nextgen.
 */
export const LINKS = {
  discord: 'https://discord.gg/project-sa-nextgen',
  githubOrg: 'https://github.com/yabumac',
  githubRepo: 'https://github.com/yabumac/project-sa-nextgen',
  contributing: 'https://github.com/yabumac/project-sa-nextgen#contributing',
  architectureDocs: 'https://github.com/yabumac/project-sa-nextgen/tree/main/docs',
  goodFirstIssues:
    'https://github.com/yabumac/project-sa-nextgen/issues?q=is%3Aopen+label%3A%22good+first+issue%22',
} as const;

export const HERO_META = [
  { label: 'RUNTIME', value: '64-Bit Native' },
  { label: 'ASSETS', value: 'BYO Legal Install' },
  { label: 'RENDERER', value: 'PBR / Dynamic Light' },
  { label: 'SLICE', value: 'Ganton Block 01' },
] as const;

export const VISION_PILLARS: VisionPillar[] = [
  {
    index: '01',
    id: 'unchanged-soul',
    title: 'Unchanged Soul',
    description:
      "Original voice acting, radio feel, and mission narrative loaded dynamically from the user's own legal copy.",
    tags: ['Runtime Audio Stream', 'Zero Hosted Assets', 'Script Fidelity'],
  },
  {
    index: '02',
    id: 'modern-engine-physics',
    title: 'Modern Engine & Physics',
    description:
      'Next-gen driving weight, suspension, shooting mechanics, damage deformation, and dynamic lighting.',
    tags: ['Suspension Model', 'Panel Deformation', 'Dynamic Shadows'],
  },
  {
    index: '03',
    id: 'rebuilt-world-cars',
    title: 'Rebuilt World & Cars',
    description:
      'Real-world-inspired high-poly vehicle replacements, PBR textures, and expanded garage/tuning options.',
    tags: ['4K PBR Materials', 'Rigged Interiors', 'Expanded Tuning'],
  },
];

export const CONCEPT_SHOTS: ConceptShot[] = [
  {
    id: 'ganton-dusk',
    index: '01',
    title: 'Ganton Cul-de-Sac Dusk',
    location: 'Phase 02 Vertical Slice',
    lighting: 'Blue-Hour / Sodium Vapor',
    caption:
      'Rain-damp asphalt reflections, weathered stucco, overhead power lines, and a low-slung early-90s sedan framed under warm practical street lighting.',
    focus: 'Environment PBR & Bounce Lighting Target',
    image: conceptCuldesac,
    alt: 'Concept render of a rain-damp palm-lined residential cul-de-sac at dusk with a dark 1990s sedan under amber streetlights',
  },
  {
    id: 'tuning-bay',
    index: '02',
    title: 'Back-Alley Tuning Bay',
    location: 'Garage & Customization Suite',
    lighting: 'Sunset Shafts / Tungsten Work Lamp',
    caption:
      'Articulated hood geometry, raw engine-bay hardware, oil-stained concrete roughness, and modular wheel stacks driving the expanded garage vision.',
    focus: 'Car Rigging & Tuning Direction',
    image: conceptGarage,
    alt: 'Concept render of a dimly lit concrete tuning garage at sunset with an unbadged 1990s coupe beside a hydraulic lift',
  },
  {
    id: 'night-freeway',
    index: '03',
    title: 'Interchange Rain Run',
    location: 'Open-World Expansion',
    lighting: 'Wet Night / Headlight Volumetrics',
    caption:
      'High-speed weight transfer through elevated concrete bends, crisp rain specular breakup, and atmospheric distance fog over coastal towers.',
    focus: 'Motion, Weather & Highway Scale',
    image: conceptFreeway,
    alt: 'Concept render of a dark 1990s sedan curving along a wet elevated concrete freeway interchange at night',
  },
  {
    id: 'canyon-drift',
    index: '04',
    title: 'Outskirts Canyon Drift',
    location: 'Rural & Desert Border',
    lighting: 'Harsh Golden Afternoon',
    caption:
      'Loose gravel slip angles, sunlit dust plumes, weathered roadside steel, and dry California chaparral horizons beyond the city grid.',
    focus: 'Surface Physics & Particle Dust',
    image: conceptCanyon,
    alt: 'Concept render of a weathered 1990s coupe sliding around a dusty California canyon highway bend kicking up golden gravel dust',
  },
];

export const PIPELINE_CALLOUTS: PipelineCallout[] = [
  {
    index: '01',
    label: 'GEOMETRY',
    value: 'Wireframe → High-Poly Rig',
    detail:
      'Clean quad-flow bodywork with articulated doors, hood, trunk, calipers, and interior dashboards built for damage deformation.',
  },
  {
    index: '02',
    label: 'SURFACES',
    value: 'Physically Based Shading',
    detail:
      'Calibrated albedo, roughness, clearcoat, and wet-asphalt reflection maps replacing flat 2004 vertex lighting.',
  },
  {
    index: '03',
    label: 'BOUNDARY',
    value: 'Zero Bundled Assets',
    detail:
      'Original voice acting, radio feel, and mission tables resolve locally from your legal copy—never committed to Git.',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    index: '01',
    phase: 'PHASE 01',
    title: 'Foundation & Asset Loader',
    subtitle: 'Read legal SA install',
    status: 'FOUNDATION',
    summary:
      "Establish the clean-room 64-bit runtime skeleton and read-only loader that indexes dialogue, radio streams, and mission metadata directly from a player's legally owned copy.",
    deliverables: [
      'Local install path validator & read-only archive scanner',
      'Audio bank & radio stream runtime indexing',
      'Cross-platform CMake build & automated CI checks',
      'Asset boundary tests ensuring zero copyrighted commits',
    ],
  },
  {
    index: '02',
    phase: 'PHASE 02',
    title: 'Ganton / Grove Street Vertical Slice',
    subtitle: '1 playable block, 3–5 remade cars, modern physics',
    status: 'ACTIVE FOCUS',
    isActive: true,
    summary:
      'Prove the entire feel on one iconic block before expanding the map. Lock down suspension weight, twilight PBR lighting, spatial audio, and core shooting mechanics at 60+ FPS.',
    deliverables: [
      'Fully rebuilt cul-de-sac block with wet-asphalt PBR pass',
      '3–5 real-world-inspired rigged vehicles with tuning hooks',
      'Rigid-body suspension, drift weight transfer & panel deformation',
      'Spatial engine acoustics, tire slip & weapon foley vertical pass',
    ],
  },
  {
    index: '03',
    phase: 'PHASE 03',
    title: 'Open-World Expansion & Mission Scripting',
    subtitle: 'Streaming world & narrative engine',
    status: 'PLANNED',
    summary:
      'Scale sector streaming across Los Santos and surrounding regions while wiring a faithful clean-room mission state machine paired with original voice playback.',
    deliverables: [
      'Async world-chunk streaming & LOD hierarchy pipeline',
      'Mission script interpreter referencing local legal data',
      'Traffic navigation, pedestrian behavior & police AI pass',
      'Full dynamic time-of-day weather & fog atmosphere cycle',
    ],
  },
  {
    index: '04',
    phase: 'PHASE 04',
    title: 'Community Modding & Full Car Tuning Suite',
    subtitle: 'Open schemas & deep garage tooling',
    status: 'FUTURE',
    summary:
      'Empower the community with documented manifest formats, non-destructive plugin hooks, and a deep garage suite covering stance, gearing, aero, liveries, and exhaust acoustics.',
    deliverables: [
      'Declarative JSON/TOML mod packs for vehicles & props',
      'Garage UI with dyno curves, ride height & camber tuning',
      'Modular engine swap & custom exhaust foley mapping',
      'Public SDK docs, Blender export plugin & shader hooks',
    ],
  },
];

export const ROLE_CATEGORIES: RoleCategory[] = [
  'All',
  'Engineering',
  '3D & World',
  'Audio',
  'AI & Tooling',
  'QA & Lore',
];

export const OPEN_ROLES: ContributorRole[] = [
  {
    id: 'engine-gameplay-devs',
    index: '01',
    title: 'Engine & Gameplay Devs',
    category: 'Engineering',
    shortDesc:
      'Architect the 64-bit runtime, suspension dynamics, damage deformation, ballistics, and read-only asset loader.',
    fullDesc:
      "Work at the heart of the engine: building deterministic vehicle physics, camera weight, shooting responsiveness, dynamic lighting integration, and clean-room decoders that read directly from a user's legal San Andreas installation.",
    skills: ['C++', 'C#', 'Python', 'Physics'],
    stack: ['C++20', 'Vulkan / DX12', 'Jolt / Bullet Physics', 'CMake'],
    openIssuesCount: 14,
    githubUrl: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aengineering`,
    starterIssues: [
      {
        id: '#104',
        title: 'Add anti-roll bar stiffness parameter to vehicle chassis config',
        difficulty: 'Good First Issue',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aengineering`,
      },
      {
        id: '#118',
        title: 'Write unit fixtures for read-only install directory detection',
        difficulty: 'Good First Issue',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aengineering`,
      },
      {
        id: '#127',
        title: 'Prototype velocity-based bumper & door deformation solver',
        difficulty: 'Core System',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aengineering`,
      },
    ],
  },
  {
    id: '3d-vehicle-env-artists',
    index: '02',
    title: '3D Vehicle & Environment Artists',
    category: '3D & World',
    shortDesc:
      'Model real-world-inspired 1990s vehicles, Ganton architecture, props, and calibrated PBR surface libraries.',
    fullDesc:
      'Rebuild the streets of Los Santos with authentic 1990s proportions, crisp topology, working door/hood rigs, clean UVs, and balanced roughness/metallic maps tuned for overcast, noon, and amber twilight lighting.',
    skills: ['Blender', 'PBR', 'Rigging'],
    stack: ['Blender 4.x', 'Substance Painter', 'glTF 2.0', 'LOD Tooling'],
    openIssuesCount: 9,
    githubUrl: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3A3d-art`,
    starterIssues: [
      {
        id: '#201',
        title: 'Build LOD0–LOD2 wheel & steelie rim set for Phase 02 sedan',
        difficulty: 'Good First Issue',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3A3d-art`,
      },
      {
        id: '#209',
        title: 'Author cracked asphalt & concrete curb PBR material pack',
        difficulty: 'Intermediate',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3A3d-art`,
      },
      {
        id: '#214',
        title: 'Rig suspension wishbones and steering column for vertical slice coupe',
        difficulty: 'Intermediate',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3A3d-art`,
      },
    ],
  },
  {
    id: 'audio-foley-designers',
    index: '03',
    title: 'Audio & Foley Designers',
    category: 'Audio',
    shortDesc:
      'Craft layered engine notes, tire screech beds, street ambience, and punchy spatialized weapon foley.',
    fullDesc:
      'Complement the untouched original voice lines and radio flow with modern acoustics: RPM-reactive exhaust harmonics, cabin muffled interior mixes, asphalt-versus-gravel tire foley, and crisp directional gunshot tails.',
    skills: ['Engine sounds', 'Spatial audio', 'Weapon foley'],
    stack: ['FMOD / OpenAL', 'Reaper', 'HRTF Spatialization', 'DSP Curves'],
    openIssuesCount: 6,
    githubUrl: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aaudio`,
    starterIssues: [
      {
        id: '#302',
        title: 'Layer idle-to-redline exhaust loops for 90s V8 street cruiser',
        difficulty: 'Good First Issue',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aaudio`,
      },
      {
        id: '#307',
        title: 'Record/synthesize asphalt tire scrub and gravel skid stems',
        difficulty: 'Intermediate',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aaudio`,
      },
      {
        id: '#311',
        title: 'Tune street-alley reverb impulse responses for cul-de-sac block',
        difficulty: 'Intermediate',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aaudio`,
      },
    ],
  },
  {
    id: 'ai-pipeline-tooling',
    index: '04',
    title: 'AI Pipeline & Tooling',
    category: 'AI & Tooling',
    shortDesc:
      'Build repeatable local automation scripts, material conversion pipelines, and non-destructive texture reconstruction workflows.',
    fullDesc:
      'Keep contributor velocity high with clean Python/CLI pipelines that convert authored source assets into runtime PBR packs, generate consistent LODs, validate metadata schemas, and run local texture reconstruction checks without distributing proprietary game files.',
    skills: ['Automation scripts', 'Texture reconstruction'],
    stack: ['Python 3.12', 'PyTorch / ONNX', 'Blender CLI', 'GitHub Actions'],
    openIssuesCount: 7,
    githubUrl: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aai-tooling`,
    starterIssues: [
      {
        id: '#405',
        title: 'Automate roughness/normal map sanity check in PR CI pipeline',
        difficulty: 'Good First Issue',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aai-tooling`,
      },
      {
        id: '#412',
        title: 'Create batch glTF validator verifying scale, pivots & naming tags',
        difficulty: 'Intermediate',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aai-tooling`,
      },
      {
        id: '#419',
        title: 'Benchmark local tileable masonry reconstruction script (no hosted data)',
        difficulty: 'Core System',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aai-tooling`,
      },
    ],
  },
  {
    id: 'qa-lore-keepers',
    index: '05',
    title: 'QA & Lore Keepers',
    category: 'QA & Lore',
    shortDesc:
      'Guard mission timing, street-level atmosphere, handling authenticity, and reproducible bug reporting across builds.',
    fullDesc:
      'Ensure the remake still feels unmistakably like San Andreas. Document subtle mission triggers, radio timing cues, era-accurate 1992 California details, vehicle handling comparisons, and crisp regression reports for every vertical slice commit.',
    skills: ['Mission accuracy', 'Handling feel', 'Bug testing'],
    stack: ['GitHub Issues', 'Regression Checklists', 'Telemetry Clips', 'Docs'],
    openIssuesCount: 11,
    githubUrl: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aqa-lore`,
    starterIssues: [
      {
        id: '#501',
        title: 'Document Ganton cul-de-sac prop placement & curb sightline checklist',
        difficulty: 'Good First Issue',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aqa-lore`,
      },
      {
        id: '#508',
        title: 'Build handling feel comparison matrix (braking distance & body roll)',
        difficulty: 'Good First Issue',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aqa-lore`,
      },
      {
        id: '#515',
        title: 'Audit Phase 01 install loader against Steam & retail directory layouts',
        difficulty: 'Intermediate',
        url: `${LINKS.githubRepo}/issues?q=is%3Aopen+label%3Aqa-lore`,
      },
    ],
  },
];

export const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Pick a Starter Issue',
    description: 'Filter roles above and claim an open task tagged Good First Issue on GitHub.',
  },
  {
    step: '02',
    title: 'Sync on Discord',
    description: 'Post your stack in the matching discipline channel to align with leads.',
  },
  {
    step: '03',
    title: 'Open a Draft PR',
    description: 'Keep commits clean-room and asset-free; CI verifies schemas and builds.',
  },
] as const;
