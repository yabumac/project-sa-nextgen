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
    <div className="ls-panel overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ffd29e]/12 bg-[#160f0c]/90 px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <Compass className="h-4 w-4 text-[#ff9a33]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#fff6ea]">
            Interactive Sector Map — We Are Here
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#b3987d]">
          Select a district to inspect status
        </span>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="relative bg-[#140e0b] p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-[#ffd29e]/12">
          <svg
            viewBox="0 0 640 400"
            className="w-full h-auto rounded-xl border border-[#ffd29e]/15 bg-[#211612]"
            role="img"
            aria-label="Original schematic map showing Project SA: NextGen build sectors, highlighting Ganton Block 01 as the active location"
          >
            {/* Coastal Pacific water */}
            <path d="M0 0 H74 V338 H640 V400 H0 Z" fill="#173847" />
            <path d="M62 0 H74 V338 H640 V346 H62 Z" fill="#2c6f85" opacity="0.45" />

            {/* Subtle radar grid */}
            <g stroke="rgba(255,210,158,0.08)" strokeWidth="1">
              <line x1="74" y1="100" x2="640" y2="100" />
              <line x1="74" y1="200" x2="640" y2="200" />
              <line x1="74" y1="300" x2="640" y2="300" />
              <line x1="200" y1="0" x2="200" y2="338" />
              <line x1="340" y1="0" x2="340" y2="338" />
              <line x1="480" y1="0" x2="480" y2="338" />
            </g>

            {/* Highways */}
            <g stroke="rgba(255,180,90,0.28)" strokeWidth="3.5" fill="none">
              <path d="M78 242 H592" />
              <path d="M270 64 V334" />
              <path d="M410 64 V334" />
              <path d="M208 152 Q360 120 592 224" />
            </g>

            {MAP_SECTORS.map((sector) => {
              const isSelected = sector.id === selectedId;
              const fill = sector.isCurrent
                ? isSelected
                  ? '#ff8a2b'
                  : '#c96822'
                : isSelected
                  ? '#34995a'
                  : sector.status === 'NEXT UP'
                    ? '#432820'
                    : '#2b1d17';

              const stroke = isSelected
                ? '#fff6ea'
                : sector.isCurrent
                  ? '#ffc45a'
                  : 'rgba(255,210,158,0.28)';

              const inkDark = sector.isCurrent && isSelected;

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
                    rx="6"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelected ? '2.5' : '1.25'}
                  />
                  <text
                    x={sector.x + 10}
                    y={sector.y + 19}
                    fill={inkDark ? '#1a0f08' : '#ffc45a'}
                    opacity={inkDark ? 0.85 : 0.92}
                    fontFamily="'JetBrains Mono', monospace"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {sector.code} · {sector.percent}%
                  </text>
                  <text
                    x={sector.x + 10}
                    y={sector.y + 39}
                    fill={inkDark ? '#140c07' : '#fff6ea'}
                    fontFamily="'Barlow Condensed', sans-serif"
                    fontSize="14.5"
                    fontWeight="800"
                    letterSpacing="0.4"
                  >
                    {(SHORT_LABELS[sector.id] ?? [sector.name.toUpperCase()]).map((line, i) => (
                      <tspan key={line} x={sector.x + 10} dy={i === 0 ? 0 : 15}>
                        {line}
                      </tspan>
                    ))}
                  </text>

                  {sector.isCurrent && (
                    <g transform={`translate(${sector.x + 10}, ${sector.y + sector.h - 24})`}>
                      <rect width="84" height="16" rx="3" fill="#140c07" />
                      <text
                        x="42"
                        y="11"
                        textAnchor="middle"
                        fill="#ffc45a"
                        fontFamily="'JetBrains Mono', monospace"
                        fontSize="9"
                        fontWeight="700"
                      >
                        WE ARE HERE
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            <text
              x="28"
              y="220"
              fill="#a8d8e6"
              opacity="0.7"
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
              fill="#a8d8e6"
              opacity="0.75"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="10"
              letterSpacing="3"
            >
              SOUTH BASIN BAY
            </text>
          </svg>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#c9b49c]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#ff8a2b]" />
              We Are Here
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#432820] ring-1 ring-[#ffd29e]/30" />
              Next Up
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#2b1d17] ring-1 ring-[#ffd29e]/25" />
              Planned
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#34995a]" />
              Selected
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#ff8a2b]/18 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#ffc45a] ring-1 ring-[#ff8a2b]/45">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {active.status}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#b3987d]">
                {active.code} // {active.phase}
              </span>
            </div>

            <h3 className="mt-5 font-display text-4xl uppercase leading-[0.95] text-[#fff6ea]">
              {active.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#d9c3ac]">{active.summary}</p>

            <div className="mt-6">
              <div className="flex items-baseline justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span className="text-[#c9b49c]">Sector Completion</span>
                <span className="text-[#ffc45a]">{active.percent}%</span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-sm bg-[#120c09]">
                <div
                  className={
                    active.isCurrent
                      ? 'progress-stripe-fill h-full rounded-sm'
                      : 'progress-green-fill h-full rounded-sm'
                  }
                  style={{ width: `${active.percent}%` }}
                />
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-[#ffd29e]/12 pt-5 text-xs">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a38a74]">
                  Current Focus
                </dt>
                <dd className="mt-1 font-medium text-[#fff6ea]">{active.focus}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a38a74]">
                  Contributors Needed
                </dt>
                <dd className="mt-1 font-semibold text-[#ff9a33]">{active.leadNeed}</dd>
              </div>
            </dl>
          </div>

          <a
            href={active.issueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ls-btn-primary mt-7 inline-flex h-11 items-center justify-between rounded-lg px-5 text-xs font-bold uppercase tracking-[0.1em]"
          >
            <span>Help Build This Sector</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
