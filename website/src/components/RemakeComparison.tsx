import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import conceptCuldesac from '../assets/concept-culdesac.jpg';
import { LINKS } from '../data/site';
import { Reveal } from './Reveal';

interface RebuildHotspot {
  id: string;
  num: string;
  title: string;
  legacy: string;
  nextgen: string;
  x: string;
  y: string;
}

const HOTSPOTS: RebuildHotspot[] = [
  {
    id: 'sedan',
    num: '01',
    title: 'Real-World-Inspired Vehicle Mesh',
    legacy: 'Low-poly boxy hull (~1.5k tris), flat painted glass, octagonal wheels, zero suspension travel.',
    nextgen:
      'High-poly quad-flow body, articulated doors/hood/trunk, multi-spoke rims, brake calipers, treaded rubber & real interior seats.',
    x: '72%',
    y: '58%',
  },
  {
    id: 'roof',
    num: '02',
    title: 'Architecture & Recessed Openings',
    legacy: 'Flat stucco boxes with flat texture-baked windows, painted porch posts, zero depth parallax.',
    nextgen:
      'Modeled roof eaves, corrugated shingles, recessed window frames with blinds, real porch geometry & bounce-lit stucco relief.',
    x: '87%',
    y: '41%',
  },
  {
    id: 'wires',
    num: '03',
    title: 'Fences, Poles & Overhead Utilities',
    legacy: 'Alpha-card billboard palms, sparse blocky poles, missing power cables and flat ground edges.',
    nextgen:
      'Instanced alpha-frond palms that sway in wind, geometric chain-link wire fences, sagged catenary utility lines & streetlamp rigs.',
    x: '24%',
    y: '27%',
  },
  {
    id: 'road',
    num: '04',
    title: 'Curbs, Puddles & PBR Surface Detail',
    legacy: 'Tiled 256px asphalt texture, sharp 90° flat curb edges, baked vertex shadows with no roughness breakup.',
    nextgen:
      '4K PBR cracked tarmac, beveled concrete curbs with gutter drainage, dynamic rainwater puddle reflections & tire-contact occlusion.',
    x: '42%',
    y: '80%',
  },
];

const REBUILD_DELTAS = [
  { metric: 'Vehicle Geometry', legacy: '~1,500–2,500 tris', nextgen: '60k–120k tris + LODs' },
  { metric: 'Surface Shaders', legacy: 'Diffuse + vertex color', nextgen: '4K PBR + clearcoat' },
  { metric: 'World Foliage', legacy: 'Cross-plane cards', nextgen: 'Rigged swaying palms' },
  { metric: 'Audio & Voices', legacy: 'Original 2004 banks', nextgen: 'Same voices + spatial foley' },
] as const;

export function RemakeComparison() {
  const [activeId, setActiveId] = useState('sedan');
  const active = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  return (
    <section
      id="remake"
      className="relative border-t border-[#ffbe4d]/20 bg-[#21150c] py-20 text-[#fbf3e4] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 border-b border-[#ffd8a8]/15 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#ffbe4d]">
                02 // Not a Reshade — A Full Model Rebuild
              </p>
              <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#fbf3e4] sm:text-6xl lg:text-7xl">
                Every polygon rebuilt. Same exact soul.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#e0cfb7] sm:text-base">
              Anyone can slap bloom on a 2004 mesh. Click the numbered markers on the target frame
              below to inspect every real structural model upgrade planned for Ganton Block 01.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60} className="mt-10">
          <div className="grid border-2 border-[#ffbe4d]/40 bg-[#160e08] lg:grid-cols-12">
            {/* Annotated Target Screenshot */}
            <div className="flex flex-col lg:col-span-8 lg:border-r lg:border-[#ffd8a8]/15">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ffd8a8]/15 bg-[#120b07] px-4 py-2.5 sm:px-5">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ffbe4d]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Lookdev Target Frame — Real Model Rebuild
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#c9b89f]">
                  Click Markers 01–04
                </span>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={conceptCuldesac}
                  alt="Full model rebuild vision frame showing rebuilt 1990s cul-de-sac houses, palm fronds, power lines, wet cracked asphalt, and high-poly sedan"
                  className="h-full w-full object-cover object-center saturate-[1.08]"
                />

                {/* Clickable Square Rebuild Hotspots (zero AI circles) */}
                {HOTSPOTS.map((spot) => {
                  const selected = spot.id === activeId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      aria-pressed={selected}
                      aria-label={`Inspect rebuild detail ${spot.num}: ${spot.title}`}
                      style={{ left: spot.x, top: spot.y }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center border-2 font-mono text-xs font-bold transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff8ec] ${
                        selected
                          ? 'border-[#1a110a] bg-[#ffbe4d] text-[#1a110a] shadow-[0_0_0_3px_rgba(255,190,77,0.45)] scale-110'
                          : 'border-[#ffbe4d] bg-[#160e08]/85 text-[#fbf3e4]'
                      }`}
                    >
                      {spot.num}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Hotspot Inspector Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                {/* Selector strip */}
                <div className="grid grid-cols-4 border border-[#ffd8a8]/20">
                  {HOTSPOTS.map((spot) => {
                    const selected = spot.id === activeId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveId(spot.id)}
                        className={`py-2.5 font-mono text-xs font-bold transition-colors border-r last:border-r-0 border-[#ffd8a8]/15 ${
                          selected
                            ? 'bg-[#f58a1f] text-[#1a110a]'
                            : 'bg-[#1a110a] text-[#c9b89f] hover:text-[#fbf3e4]'
                        }`}
                      >
                        {spot.num}
                      </button>
                    );
                  })}
                </div>

                <h3 className="mt-6 font-display text-3xl font-extrabold uppercase leading-[0.95] text-[#fbf3e4]">
                  {active.title}
                </h3>

                <div className="mt-6 space-y-4">
                  <div className="border-l-[3px] border-[#8c735c] bg-[#1c130c] p-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#b59f87]">
                      2004 Legacy Asset
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#cbbba2]">{active.legacy}</p>
                  </div>

                  <div className="border-l-[3px] border-[#46a868] bg-[#18241c] p-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7de0a0]">
                      NextGen Rebuilt Model
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#edf9f1]">
                      {active.nextgen}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex h-11 items-center justify-between bg-gradient-to-r from-[#e05a14] to-[#f58a1f] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1a110a] hover:brightness-110"
              >
                <span>Help Build Ganton Assets</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Honest 2004 vs NextGen Target Spec Bar */}
        <Reveal delayMs={100} className="mt-6">
          <div className="grid gap-px border border-[#ffd8a8]/15 bg-[#ffd8a8]/15 sm:grid-cols-2 lg:grid-cols-4">
            {REBUILD_DELTAS.map((row) => (
              <div key={row.metric} className="bg-[#180f09] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#b59f87]">
                  {row.metric}
                </p>
                <p className="mt-2 font-mono text-[11px] text-[#8f7a64] line-through">
                  {row.legacy}
                </p>
                <p className="mt-0.5 font-display text-2xl font-extrabold uppercase tracking-[0.02em] text-[#ffbe4d]">
                  {row.nextgen}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
