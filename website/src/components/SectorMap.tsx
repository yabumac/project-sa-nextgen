import { useState } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { MAP_SECTORS } from '../data/site';

const SHORT_LABELS: Record<string, string[]> = {
  ganton: ['GANTON / GROVE', 'BLOCK 01'],
  downtown: ['CENTRAL', 'DOWNTOWN'],
  'coastal-pier': ['WEST COASTAL', 'PIER'],
  'east-docks': ['EAST', 'DOCKS'],
  'canyon-hills': ['NORTH CANYON HILLS'],
  'desert-border': ['DESERT HIGHWAY', 'BORDER'],
};

export function SectorMap() {
  const [selectedId, setSelectedId] = useState('ganton');
  const active = MAP_SECTORS.find((s) => s.id === selectedId) ?? MAP_SECTORS[0];

  return (
    <div className="border-2 border-[#1b1109] bg-[#fff9ef] shadow-[6px_6px_0_#1b1109]">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1b1109] bg-[#1b1109] px-5 py-3.5 text-[#fbf3e4] sm:px-7">
        <div className="flex items-center gap-2.5">
          <Compass className="h-4 w-4 text-[#ffbe4d]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
            Clean-Room Sector Tracker // We Are Here
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#e0cfb7]">
          Click any sector to inspect build status
        </span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Stylized original California basin schematic SVG (zero copyrighted map images) */}
        <div className="relative bg-[#d9c4a0] p-4 sm:p-6 lg:col-span-7 lg:border-r-2 lg:border-[#1b1109]">
          <svg
            viewBox="0 0 640 400"
            className="w-full h-auto border border-[#1b1109]/30 bg-[#e7d4b3]"
            role="img"
            aria-label="Original schematic map showing Project SA: NextGen build sectors, highlighting Ganton Block 01 as the active location"
          >
            {/* Coastal Pacific water west & south */}
            <path d="M0 0 H74 V338 H640 V400 H0 Z" fill="#3a7b89" />
            <path d="M62 0 H74 V338 H640 V346 H62 Z" fill="#5da0ad" opacity="0.55" />
            {/* Subtle topo grid */}
            <g stroke="rgba(27,17,9,0.12)" strokeWidth="1">
              <line x1="74" y1="100" x2="640" y2="100" />
              <line x1="74" y1="200" x2="640" y2="200" />
              <line x1="74" y1="300" x2="640" y2="300" />
              <line x1="200" y1="0" x2="200" y2="338" />
              <line x1="340" y1="0" x2="340" y2="338" />
              <line x1="480" y1="0" x2="480" y2="338" />
            </g>

            {/* Highway arteries */}
            <g stroke="#2a1d13" strokeWidth="4" fill="none" opacity="0.35">
              <path d="M78 242 H592" />
              <path d="M270 64 V334" />
              <path d="M410 64 V334" />
              <path d="M208 152 Q360 120 592 224" />
            </g>

            {/* Clickable Sector Blocks */}
            {MAP_SECTORS.map((sector) => {
              const isSelected = sector.id === selectedId;
              const fill = sector.isCurrent
                ? isSelected
                  ? '#f58a1f'
                  : '#f29e41'
                : isSelected
                  ? '#2c7a47'
                  : sector.status === 'NEXT UP'
                    ? '#e2b57e'
                    : '#f1e4cb';

              const textColor =
                sector.isCurrent || isSelected ? '#1b1109' : '#3a291c';
              const lightText = isSelected && !sector.isCurrent;

              return (
                <g
                  key={sector.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${sector.name} (${sector.status}, ${sector.percent}% complete)`}
                  onClick={() => setSelectedId(sector.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(sector.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={sector.x}
                    y={sector.y}
                    width={sector.w}
                    height={sector.h}
                    fill={fill}
                    stroke="#1b1109"
                    strokeWidth={isSelected ? '3' : '1.5'}
                  />
                  {/* Sector code */}
                  <text
                    x={sector.x + 10}
                    y={sector.y + 20}
                    fill={lightText ? '#ffdf9e' : '#1b1109'}
                    opacity={lightText ? 0.95 : 0.72}
                    fontFamily="'JetBrains Mono', monospace"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {sector.code} · {sector.percent}%
                  </text>
                  {/* Sector title wrapped cleanly inside each box */}
                  <text
                    x={sector.x + 10}
                    y={sector.y + 39}
                    fill={lightText ? '#fbf3e4' : textColor}
                    fontFamily="'Barlow Condensed', sans-serif"
                    fontSize="14.5"
                    fontWeight="800"
                    letterSpacing="0.3"
                  >
                    {(SHORT_LABELS[sector.id] ?? [sector.name.toUpperCase()]).map((line, i) => (
                      <tspan key={line} x={sector.x + 10} dy={i === 0 ? 0 : 15}>
                        {line}
                      </tspan>
                    ))}
                  </text>

                  {/* Sharp WE ARE HERE flag on active block */}
                  {sector.isCurrent && (
                    <g transform={`translate(${sector.x + 10}, ${sector.y + sector.h - 26})`}>
                      <rect width="88" height="18" fill="#1b1109" />
                      <text
                        x="44"
                        y="12.5"
                        textAnchor="middle"
                        fill="#ffbe4d"
                        fontFamily="'JetBrains Mono', monospace"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        WE ARE HERE
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Ocean label */}
            <text
              x="28"
              y="220"
              fill="#e4f3f6"
              opacity="0.72"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="10"
              letterSpacing="3"
              transform="rotate(-90 28 220)"
            >
              PACIFIC COAST
            </text>
            <text
              x="345"
              y="374"
              fill="#e4f3f6"
              opacity="0.78"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="10"
              letterSpacing="3"
            >
              SOUTH BASIN BAY
            </text>
          </svg>

          {/* Compact Legend */}
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3a291c]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 border border-[#1b1109] bg-[#f58a1f]" />
              We Are Here
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 border border-[#1b1109] bg-[#e2b57e]" />
              Next Up
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 border border-[#1b1109] bg-[#f1e4cb]" />
              Planned
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 border border-[#1b1109] bg-[#2c7a47]" />
              Selected
            </span>
          </div>
        </div>

        {/* Selected Sector Inspector */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 border border-[#1b1109] bg-[#f58a1f] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1b1109]">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {active.status}
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6b5340]">
                {active.code} // {active.phase}
              </span>
            </div>

            <h3 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#1b1109]">
              {active.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#4f3b2b]">{active.summary}</p>

            {/* Sector progress bar */}
            <div className="mt-6">
              <div className="flex items-baseline justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span className="text-[#4f3b2b]">Sector Completion</span>
                <span className="text-[#c94a14]">{active.percent}%</span>
              </div>
              <div className="mt-2 h-4 w-full border-2 border-[#1b1109] bg-[#e6d5b8]">
                <div
                  className={
                    active.isCurrent ? 'progress-stripe-fill h-full' : 'progress-green-fill h-full'
                  }
                  style={{ width: `${active.percent}%` }}
                />
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-[#1b1109]/15 pt-5 text-xs">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a5f49]">
                  Current Focus
                </dt>
                <dd className="mt-1 font-medium text-[#1b1109]">{active.focus}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a5f49]">
                  Contributors Needed
                </dt>
                <dd className="mt-1 font-semibold text-[#c94a14]">{active.leadNeed}</dd>
              </div>
            </dl>
          </div>

          <a
            href={active.issueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-11 items-center justify-between bg-[#1b1109] px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fbf3e4] transition-colors hover:bg-[#d94e14]"
          >
            <span>Help Build This Sector</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
