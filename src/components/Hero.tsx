import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { HeroArchitecturePanel } from './ArchitectureVisuals';

interface HeroProps {
  onOpenResume: () => void;
}

const MARQUEE_ITEMS = [
  'Java & Spring Boot',
  'REST API Design',
  'Apache Kafka',
  'Gemini API & LangChain4j',
  'Flyway Migrations',
  'PostgreSQL & MySQL',
  'React.js',
  'JWT & RBAC Security',
];

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="top" className="w-full pt-8 pb-4 md:pt-12">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-4">
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#52525B]">
                {PROFILE.role} <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA]">·</span> {PROFILE.location}
              </p>

              <h1
                className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[#09090B]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.1vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {PROFILE.headline}
              </h1>

              <p className="max-w-[58ch] text-base leading-[1.7] text-[#52525B]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="space-y-6">
              {/* Single dominant CTA + quiet utility action */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1D4ED8] transition-colors duration-200"
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-5 py-2.5 text-sm font-medium text-[#09090B] whitespace-nowrap shrink-0 hover:border-[#09090B] transition-colors duration-200 cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#52525B]" aria-hidden="true" />
                  Open Resume
                </button>
              </div>

              {/* Clean unboxed profile links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#52525B]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#09090B] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-[#D4D4D8]">/</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#09090B] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-[#D4D4D8]">/</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[#09090B] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroArchitecturePanel />
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Split */}
        <div className="mt-12 grid grid-cols-2 gap-y-8 border-y border-[#E4E4E7] py-8 md:mt-16 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-[#E4E4E7]">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.value}
              className={`${idx === 0 ? 'lg:pr-8' : 'lg:px-8'} ${
                idx % 2 === 1 ? 'pl-6 border-l border-[#E4E4E7] lg:border-l-0' : 'pr-6 lg:pr-8'
              }`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold tracking-tight text-[#09090B] tabular-nums md:text-3xl">
                  {metric.value}
                </span>
                <span className="text-xs font-medium text-[#2563EB]">{metric.unit}</span>
              </div>
              <p className="mt-1.5 text-sm leading-snug text-[#52525B]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="marquee-container mt-6 w-full overflow-hidden border-b border-[#E4E4E7] bg-white py-3.5"
      >
        <div className="marquee-track flex items-center gap-8 text-xs font-medium tracking-wide text-[#71717A]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#D4D4D8]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
