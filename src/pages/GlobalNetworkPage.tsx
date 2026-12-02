import React, { useState } from 'react';
import { NETWORK_HUBS, RoutePath } from '../data/nilData';
import { ScrollReveal } from '../components/ScrollReveal';

interface GlobalNetworkPageProps {
  onNavigate: (path: RoutePath, hash?: string, query?: string) => void;
}

export const GlobalNetworkPage: React.FC<GlobalNetworkPageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState('dhaka');
  const activeHub = NETWORK_HUBS.find((h) => h.id === selectedId) || NETWORK_HUBS[4];

  return (
    <main>
      <section className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-5">
            <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 self-start">
              Global Network
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-[3.5rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
              Dual-Hemisphere Sourcing Across Europe &amp; Asia.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Pair nearshore European agility in Porto, Milan, and Istanbul with scaled vertical manufacturing across Dhaka and Ho Chi Minh City.
            </p>
            <div className="bg-surface border border-outline-variant p-6 flex flex-col gap-3 mt-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                  {activeHub.region}
                </span>
                <span className="font-body text-body-sm text-on-surface tabular-nums">
                  {activeHub.lead}
                </span>
              </div>
              <h2 className="font-display text-headline-md text-on-surface">{activeHub.title}</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {activeHub.desc}
              </p>
              <div className="pt-3 border-t border-outline-variant flex flex-col gap-2 text-body-sm">
                <div>
                  <span className="font-medium text-on-surface">Core Specialties: </span>
                  <span className="text-on-surface-variant">
                    {activeHub.specialties.join(' · ')}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-on-surface">Compliance: </span>
                  <span className="text-on-surface-variant">
                    {activeHub.certifications.join(' · ')}
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-7">
            <div className="bg-surface-container-low border border-outline-variant p-6 lg:p-8">
              <svg
                viewBox="0 0 800 420"
                className="w-full h-auto"
                role="img"
                aria-label="Global Network Hub Selector Map"
              >
                <rect width="800" height="420" fill="#fdfdfc" />
                <g stroke="rgba(26,26,26,0.12)" strokeWidth="1" fill="#f0f0ed">
                  <path d="M270,85 L340,70 L420,75 L465,115 L440,165 L350,175 L285,155 Z" />
                  <path d="M445,120 L585,105 L690,145 L710,235 L645,290 L550,275 L485,225 Z" />
                  <path d="M325,185 L430,195 L465,275 L415,355 L340,335 L310,245 Z" />
                </g>
                <g
                  stroke="#5c6258"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                  fill="none"
                  opacity="0.7"
                >
                  <path d="M325,118 Q430,90 565,210" />
                  <path d="M370,132 Q475,145 642,235" />
                  <path d="M295,135 Q360,120 425,152" />
                </g>
                {NETWORK_HUBS.map((hub) => {
                  const selected = hub.id === selectedId;
                  return (
                    <g
                      key={hub.id}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${hub.title}`}
                      onClick={() => setSelectedId(hub.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(hub.id);
                        }
                      }}
                    >
                      <circle
                        cx={hub.cx}
                        cy={hub.cy}
                        r={selected ? 17 : 14}
                        fill="#5c6258"
                        className="map-pulse"
                      />
                      <circle
                        cx={hub.cx}
                        cy={hub.cy}
                        r={selected ? 8 : 6}
                        fill={selected ? '#1a1a1a' : '#5c6258'}
                        stroke="#fdfdfc"
                        strokeWidth={selected ? 2 : 0}
                      />
                      <text
                        x={hub.cx + (hub.labelXOffset || 0)}
                        y={hub.labelY}
                        textAnchor="middle"
                        fontFamily="Manrope, sans-serif"
                        fontSize={selected ? 12 : 11}
                        fontWeight={selected ? 600 : 400}
                        fill="#1a1a1a"
                      >
                        {hub.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="mb-10">
            <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
              Hub Directory
            </div>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface">
              Six Strategic Sourcing &amp; Liaison Offices
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NETWORK_HUBS.map((hub) => {
              const selected = hub.id === selectedId;
              return (
                <article
                  key={hub.id}
                  onClick={() => setSelectedId(hub.id)}
                  className={`bg-surface border p-7 flex flex-col justify-between gap-5 cursor-pointer transition-colors ${
                    selected ? 'border-on-surface' : 'border-outline-variant hover:border-on-surface'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                        {hub.region}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {hub.lead}
                      </span>
                    </div>
                    <h3 className="font-display text-headline-sm text-on-surface">{hub.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {hub.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {hub.specialties[0]}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(
                          '/contact',
                          undefined,
                          `hub=${encodeURIComponent(hub.title)}`
                        );
                      }}
                      className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface border-b border-on-surface cursor-pointer"
                    >
                      Source Here
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
