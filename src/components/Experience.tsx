import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="border-t border-[#E4E4E7] bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#09090B] md:text-4xl">
            02. Experience & Training
          </h2>
          <p className="text-base leading-relaxed text-[#52525B]">
            Hands-on internships delivering Java MVC backend services, reusable React interfaces, API test coverage, and security validation within Agile workflows.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
          {EXPERIENCES.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4 space-y-1.5">
                <p className="font-mono text-xs font-medium text-[#52525B] tabular-nums">
                  {item.period}
                </p>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#09090B]">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-[#2563EB]">{item.company}</p>
                <p className="pt-2 text-xs text-[#71717A]">{item.focus}</p>
              </div>

              <div className="md:col-span-8 space-y-5">
                <ul className="space-y-3 text-[15px] leading-relaxed text-[#3F3F46]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A1A1AA]"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-mono text-xs text-[#52525B]">
                  {item.technologies.join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
