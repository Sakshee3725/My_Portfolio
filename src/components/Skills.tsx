import { SKILL_GROUPS } from '../data/portfolioData';

export function Skills() {
  return (
    <section id="skills" className="border-t border-[#E4E4E7] bg-[#FAFAFA] py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#09090B] md:text-4xl">
              03. Technical Capabilities
            </h2>
            <p className="text-base leading-relaxed text-[#52525B]">
              Grounded in core computer science fundamentals and applied across Java backend systems, relational databases, streaming pipelines, and modern React interfaces.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#E4E4E7] divide-y divide-[#E4E4E7]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.index}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                    {group.index}
                  </span>
                  <h3 className="text-sm font-semibold text-[#09090B]">{group.category}</h3>
                </div>
                <p className="sm:col-span-7 text-sm leading-relaxed text-[#52525B]">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
