import { useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

export function SentientSchemaSvg({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 640 240"
      className={`w-full h-auto ${compact ? 'max-h-[210px]' : 'max-h-[280px]'}`}
      role="img"
      aria-label="SentientSchema architecture flow from PostgreSQL DDL change through Apache Kafka and Gemini API via LangChain4j to Flyway migrations and React dashboard"
    >
      <rect x="0" y="0" width="640" height="240" fill="#FAFAFA" rx="10" />
      {/* Subtle architectural grid lines */}
      <g stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 5" opacity="0.7">
        <line x1="20" y1="60" x2="620" y2="60" />
        <line x1="20" y1="120" x2="620" y2="120" />
        <line x1="20" y1="180" x2="620" y2="180" />
      </g>

      {/* Connector arrows */}
      <g fill="none" strokeWidth="1.5">
        <path d="M 140 96 L 176 96" stroke="#71717A" />
        <polygon points="176,92 184,96 176,100" fill="#71717A" />

        <path d="M 304 96 L 340 96" stroke="#2563EB" />
        <polygon points="340,92 348,96 340,100" fill="#2563EB" />

        <path d="M 484 96 L 512 96 L 512 164 L 484 164" stroke="#2563EB" />
        <polygon points="484,160 476,164 484,168" fill="#2563EB" />

        <path d="M 340 164 L 304 164" stroke="#71717A" />
        <polygon points="304,160 296,164 304,168" fill="#71717A" />

        <path d="M 176 164 L 140 164" stroke="#71717A" />
        <polygon points="140,160 132,164 140,168" fill="#71717A" />
      </g>

      {/* Node 1: PostgreSQL DDL Event */}
      <g transform="translate(24, 62)">
        <rect width="116" height="68" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="12" y="25" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#71717A">SOURCE DB</text>
        <text x="12" y="44" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#09090B">PostgreSQL</text>
        <text x="12" y="58" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">DDL change event</text>
      </g>

      {/* Node 2: Apache Kafka */}
      <g transform="translate(184, 62)">
        <rect width="120" height="68" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="12" y="25" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#71717A">STREAM</text>
        <text x="12" y="44" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#09090B">Apache Kafka</text>
        <text x="12" y="58" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">Live drift topic</text>
      </g>

      {/* Node 3: Gemini + LangChain4j (accent focus) */}
      <g transform="translate(348, 56)">
        <rect width="136" height="80" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
        <text x="12" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#2563EB">DRIFT AGENT</text>
        <text x="12" y="44" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12.5" fontWeight="700" fill="#09090B">Gemini + LangChain4j</text>
        <text x="12" y="60" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">Analyze schema delta</text>
        <text x="12" y="71" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">&amp; author safe SQL fix</text>
      </g>

      {/* Node 4: Flyway Migrations */}
      <g transform="translate(340, 148)">
        <rect width="136" height="58" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="12" y="21" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#71717A">VERSIONING</text>
        <text x="12" y="38" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#09090B">Flyway + Rollback</text>
        <text x="12" y="50" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fill="#52525B">Consistent migration log</text>
      </g>

      {/* Node 5: Verified Schema */}
      <g transform="translate(176, 148)">
        <rect width="120" height="58" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="12" y="21" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#71717A">SQL OUTPUT</text>
        <text x="12" y="38" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#09090B">Schema History</text>
        <text x="12" y="50" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fill="#52525B">Applied &amp; auditable</text>
      </g>

      {/* Node 6: React Dashboard */}
      <g transform="translate(24, 148)">
        <rect width="108" height="58" rx="8" fill="#09090B" />
        <text x="12" y="21" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#A1A1AA">INTERFACE</text>
        <text x="12" y="38" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">React UI</text>
        <text x="12" y="50" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fill="#D4D4D8">Drifts &amp; status</text>
      </g>

      {/* Header strip label */}
      <text x="24" y="32" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#52525B">
        ALTER TABLE users ADD COLUMN role VARCHAR(32);  →  V14__add_role.sql
      </text>
    </svg>
  );
}

export function JobPortalSvg({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 640 220"
      className={`w-full h-auto ${compact ? 'max-h-[190px]' : 'max-h-[260px]'}`}
      role="img"
      aria-label="Job Portal API layered backend architecture with JWT security, Spring Boot REST controllers, and MySQL persistence via Hibernate"
    >
      <rect x="0" y="0" width="640" height="220" fill="#FAFAFA" rx="10" />

      <g fill="none" strokeWidth="1.5">
        <line x1="146" y1="110" x2="180" y2="110" stroke="#2563EB" />
        <polygon points="180,106 188,110 180,114" fill="#2563EB" />

        <line x1="308" y1="110" x2="342" y2="110" stroke="#71717A" />
        <polygon points="342,106 350,110 342,114" fill="#71717A" />

        <line x1="490" y1="110" x2="518" y2="110" stroke="#71717A" />
        <polygon points="518,106 526,110 518,114" fill="#71717A" />
      </g>

      <g transform="translate(24, 62)">
        <rect width="122" height="96" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="12" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#71717A">REQUESTS</text>
        <text x="12" y="44" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#09090B">REST Clients</text>
        <text x="12" y="62" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#52525B">POST /auth/login</text>
        <text x="12" y="76" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#52525B">GET /jobs?page=0</text>
        <text x="12" y="90" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#52525B">POST /resumes</text>
      </g>

      <g transform="translate(188, 62)">
        <rect width="120" height="96" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
        <text x="12" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#2563EB">SECURITY</text>
        <text x="12" y="46" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700" fill="#09090B">JWT Filter</text>
        <text x="12" y="64" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">Bearer token check</text>
        <text x="12" y="80" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">Role validation</text>
      </g>

      <g transform="translate(350, 34)">
        <rect width="140" height="152" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="12" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#71717A">SPRING BOOT</text>
        <text x="12" y="44" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#09090B">API Services</text>
        <line x1="12" y1="56" x2="128" y2="56" stroke="#E4E4E7" />
        <text x="12" y="76" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fill="#09090B">Job Management</text>
        <text x="12" y="96" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fill="#09090B">Company &amp; Title Search</text>
        <text x="12" y="116" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fill="#09090B">Application Tracking</text>
        <text x="12" y="136" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fill="#09090B">Resume Upload/Download</text>
      </g>

      <g transform="translate(526, 62)">
        <rect width="90" height="96" rx="8" fill="#09090B" />
        <text x="12" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#A1A1AA">ORM + DB</text>
        <text x="12" y="48" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">MySQL</text>
        <text x="12" y="66" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#D4D4D8">Hibernate</text>
        <text x="12" y="82" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#D4D4D8">JPA Entities</text>
      </g>
    </svg>
  );
}

export function ShopHubSvg({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 640 220"
      className={`w-full h-auto ${compact ? 'max-h-[190px]' : 'max-h-[260px]'}`}
      role="img"
      aria-label="ShopHub e-commerce architecture connecting storefront client to Spring Boot REST API, Spring Security JWT layer, and H2 database via Spring Data JPA"
    >
      <rect x="0" y="0" width="640" height="220" fill="#FAFAFA" rx="10" />

      <g fill="none" strokeWidth="1.5">
        <line x1="168" y1="110" x2="210" y2="110" stroke="#2563EB" />
        <polygon points="210,106 218,110 210,114" fill="#2563EB" />

        <line x1="406" y1="110" x2="446" y2="110" stroke="#71717A" />
        <polygon points="446,106 454,110 446,114" fill="#71717A" />
      </g>

      <g transform="translate(24, 52)">
        <rect width="144" height="116" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="12" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#71717A">STOREFRONT</text>
        <text x="12" y="45" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="600" fill="#09090B">ShopHub Web</text>
        <line x1="12" y1="58" x2="132" y2="58" stroke="#E4E4E7" />
        <text x="12" y="76" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">Catalog browsing</text>
        <text x="12" y="92" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">Authenticated cart</text>
        <text x="12" y="106" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#52525B">Order operations</text>
      </g>

      <g transform="translate(218, 42)">
        <rect width="188" height="136" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
        <text x="14" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#2563EB">MAVEN · SPRING BOOT</text>
        <text x="14" y="46" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12.5" fontWeight="700" fill="#09090B">Commerce REST Core</text>
        <rect x="14" y="60" width="160" height="28" rx="5" fill="#F4F4F5" />
        <text x="24" y="78" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="500" fill="#09090B">Spring Security + JWT Auth</text>
        <rect x="14" y="96" width="160" height="28" rx="5" fill="#F4F4F5" />
        <text x="24" y="114" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="500" fill="#09090B">Spring Data JPA Repositories</text>
      </g>

      <g transform="translate(454, 52)">
        <rect width="162" height="116" rx="8" fill="#09090B" />
        <text x="14" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#A1A1AA">DATABASE</text>
        <text x="14" y="48" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12.5" fontWeight="600" fill="#FFFFFF">H2 Database</text>
        <line x1="14" y1="62" x2="148" y2="62" stroke="#27272A" />
        <text x="14" y="82" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#D4D4D8">Structured store entities</text>
        <text x="14" y="98" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#D4D4D8">Relational JPA mappings</text>
      </g>
    </svg>
  );
}

export function ProjectDiagram({ id, compact = false }: { id: ProjectItem['id']; compact?: boolean }) {
  if (id === 'sentientschema') return <SentientSchemaSvg compact={compact} />;
  if (id === 'job-portal-api') return <JobPortalSvg compact={compact} />;
  return <ShopHubSvg compact={compact} />;
}

const SNAPSHOT_TABS: {
  id: 'schema' | 'backend' | 'mvc';
  label: string;
  caption: string;
  detail: string;
}[] = [
  {
    id: 'schema',
    label: 'Schema Drift',
    caption: 'SentientSchema · Apache Kafka, Gemini API, LangChain4j, Flyway',
    detail:
      'Streams live DDL events from PostgreSQL, detects column additions, deletions, or type changes, and drafts rollback-safe Flyway migrations.',
  },
  {
    id: 'backend',
    label: 'REST & JWT',
    caption: 'Job Portal API · Spring Boot, Spring Security, Hibernate, MySQL',
    detail:
      'Stateless JWT authentication guarding paginated job queries, application status workflows, and candidate resume upload and download routes.',
  },
  {
    id: 'mvc',
    label: 'Commerce Core',
    caption: 'ShopHub · Spring Boot, Spring Data JPA, H2 Database, Maven',
    detail:
      'Clean REST endpoints backing a live e-commerce deployment with reproducible Maven builds and role-aware access control.',
  },
];

export function HeroArchitecturePanel() {
  const [activeTab, setActiveTab] = useState<'schema' | 'backend' | 'mvc'>('schema');
  const current = SNAPSHOT_TABS.find((t) => t.id === activeTab) ?? SNAPSHOT_TABS[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F4F4F5]">
        <span className="text-xs font-medium text-[#52525B]">System Architecture Index</span>
        <div
          role="tablist"
          aria-label="Architecture preview switcher"
          className="inline-flex items-center gap-1 rounded-lg bg-[#F4F4F5] p-1"
        >
          {SNAPSHOT_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-white text-[#09090B] shadow-xs'
                    : 'text-[#52525B] hover:text-[#09090B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="my-5 flex-1 flex items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3">
        {activeTab === 'schema' && <SentientSchemaSvg compact />}
        {activeTab === 'backend' && <JobPortalSvg compact />}
        {activeTab === 'mvc' && <ShopHubSvg compact />}
      </div>

      <div className="pt-4 border-t border-[#F4F4F5] space-y-1.5">
        <p className="font-mono text-[11px] text-[#52525B]">{current.caption}</p>
        <p className="text-sm leading-relaxed text-[#52525B]">{current.detail}</p>
      </div>
    </div>
  );
}
