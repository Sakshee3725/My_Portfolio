import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CREDENTIALS, EDUCATION } from '../data/portfolioData';

type CredentialFilter = 'all' | 'Certification' | 'Achievement';

const CREDENTIAL_TABS: { id: CredentialFilter; label: string }[] = [
  { id: 'all', label: 'All (7)' },
  { id: 'Certification', label: 'Certifications' },
  { id: 'Achievement', label: 'Achievements' },
];

export function CredentialsAndEducation() {
  const [filter, setFilter] = useState<CredentialFilter>('all');

  const items =
    filter === 'all' ? CREDENTIALS : CREDENTIALS.filter((item) => item.kind === filter);

  return (
    <section id="credentials" className="border-t border-[#E4E4E7] bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#09090B] md:text-4xl">
              04. Honors & Certifications
            </h2>
            <p className="text-base leading-relaxed text-[#52525B]">
              Verified cloud, Java, and SQL credentials alongside national hackathon and academic distinctions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter honors and certifications"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#F4F4F5] p-1"
          >
            {CREDENTIAL_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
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

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.index}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 transition-colors duration-200 hover:border-[#09090B] hover:bg-white"
            >
              <div>
                <p className="text-xs text-[#71717A] tabular-nums">
                  {item.index} <span aria-hidden="true" className="mx-1">·</span> {item.kind}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-[#09090B] group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#52525B]">{item.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">{item.description}</p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B] group-hover:text-[#2563EB] transition-colors">
                {item.linkLabel}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>

        {/* Education Ledger */}
        <div className="mt-20 pt-16 border-t border-[#E4E4E7]">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#09090B] md:text-4xl">
              05. Education
            </h2>
            <p className="text-base leading-relaxed text-[#52525B]">
              Consistent academic performance across engineering and secondary studies.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E4E4E7] text-xs font-medium text-[#71717A]">
                  <th className="py-3.5 pr-6 font-medium">Program</th>
                  <th className="py-3.5 px-6 font-medium">Institution</th>
                  <th className="py-3.5 pl-6 text-right font-medium">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7]">
                {EDUCATION.map((edu) => (
                  <tr key={edu.degree} className="align-top">
                    <td className="py-5 pr-6">
                      <p className="text-sm font-semibold text-[#09090B]">{edu.degree}</p>
                      <p className="mt-1 text-xs text-[#71717A]">{edu.note}</p>
                    </td>
                    <td className="py-5 px-6 text-sm text-[#52525B]">{edu.institution}</td>
                    <td className="py-5 pl-6 text-right font-mono text-sm font-medium text-[#09090B] tabular-nums whitespace-nowrap">
                      {edu.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
