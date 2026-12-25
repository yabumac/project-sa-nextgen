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
    <section id="remake" className="relative border-t border-[#ffd29e]/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a33]">
                02 // Not a Reshade — Full Model Rebuild
              </p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.01em] text-[#fff6ea] sm:text-6xl lg:text-7xl">
                Every Polygon Rebuilt.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#d9c3ac] sm:text-base">
              Anyone can slap bloom on a 2004 mesh. Click markers 01–04 below to inspect real
              structural geometry upgrades planned for Ganton Block 01.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60} className="mt-10">
          <div className="ls-panel overflow-hidden rounded-2xl">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col lg:col-span-8 lg:border-r lg:border-[#ffd29e]/12">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ffd29e]/12 bg-[#160f0c]/90 px-4 py-3 sm:px-6">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ffc45a]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Lookdev Target Frame — Real Model Rebuild
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b3987d]">
                    Click Markers 01–04
                  </span>
                </div>
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={conceptCuldesac}
                    alt="Full model rebuild vision frame showing rebuilt 1990s cul-de-sac houses, palm fronds, power lines, wet cracked asphalt, and high-poly sedan"
                    className="h-full w-full object-cover object-center saturate-[1.08]"
                  />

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
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff6ea] ${
                          selected
                            ? 'border-[#fff6ea] bg-[#ff8a2b] text-[#140c07] shadow-[0_0_24px_rgba(255,138,43,0.65)] scale-110'
                            : 'border-[#ffc45a]/80 bg-[#160f0c]/88 text-[#fff6ea] backdrop-blur-sm'
                        }`}
                      >
                        {spot.num}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {HOTSPOTS.map((spot) => {
                      const selected = spot.id === activeId;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => setActiveId(spot.id)}
                          className={`rounded-lg py-2 font-mono text-xs font-bold transition-colors ${
                            selected
                              ? 'bg-[#ff8a2b] text-[#150d09]'
                              : 'border border-[#ffd29e]/15 bg-[#150e0b] text-[#c9b49c] hover:border-[#ff8a2b]/50 hover:text-[#fff6ea]'
                          }`}
                        >
                          {spot.num}
                        </button>
                      );
                    })}
                  </div>

                  <h3 className="mt-6 font-display text-3xl uppercase leading-[0.98] text-[#fff6ea]">
                    {active.title}
                  </h3>

                  <div className="mt-6 space-y-3.5">
                    <div className="rounded-xl border border-[#ffd29e]/12 bg-[#150e0b]/85 p-4">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a38a74]">
                        2004 Legacy Asset
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#cbb69f]">
                        {active.legacy}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#42c272]/35 bg-[#14251a]/80 p-4">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6ce096]">
                        NextGen Rebuilt Model
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#eaf9ef]">
                        {active.nextgen}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ls-btn-primary mt-7 inline-flex h-11 items-center justify-between rounded-lg px-5 text-xs font-bold uppercase tracking-[0.1em]"
                >
                  <span>Help Build Ganton Assets</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100} className="mt-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REBUILD_DELTAS.map((row) => (
              <div key={row.metric} className="ls-panel rounded-xl p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a38a74]">
                  {row.metric}
                </p>
                <p className="mt-2 font-mono text-[11px] text-[#8f7964] line-through">
                  {row.legacy}
                </p>
                <p className="mt-1 font-condensed text-2xl font-extrabold uppercase tracking-[0.02em] text-[#ffc45a]">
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
