import { Printer } from 'lucide-react';
import { GLOSSARY_ITEMS, PAMPHLET_PAGES } from '../data/pamphletData';
import { CodeBlockWithDefinition } from './CodeBlockWithDefinition';

const COVER_IMAGE_URL = '/src/assets/images/pamphlet_cover_illustration_1795828743415.jpg';

export function FullBookletPrintView() {
  const missedEssentials = GLOSSARY_ITEMS.filter(
    (item) => item.category === 'Missed Essentials'
  );

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="no-print rounded-xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-slate-500">
            Classroom Handout Format · 10 Dedicated Pages
          </div>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Complete 10-Page Printable Pamphlet
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Formatted with automatic page breaks so every lesson fits neatly onto Pages 1–10 when printed or saved as a PDF.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save 10-Page PDF</span>
        </button>
      </div>

      <div className="space-y-8">
        {PAMPHLET_PAGES.map((page) => (
          <section
            key={page.pageNumber}
            className="pamphlet-print-page rounded-xl border border-slate-200 bg-white p-7 sm:p-9"
          >
            {/* Running Pamphlet Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3 mb-5 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">
                CodeCraft 8th · Beginner&apos;s Guide to Coding
              </span>
              <span className="font-mono tabular-nums">
                Page {page.pageNumber} of 10 · {page.topic}
              </span>
            </div>

            {page.pageNumber === 1 && (
              <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
                <img
                  src={COVER_IMAGE_URL}
                  alt="Geometric flowchart and coding building blocks cover illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover"
                />
              </div>
            )}

            <h2 className="text-2xl font-bold text-slate-900">{page.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{page.subtitle}</p>

            {/* Core Definition Box */}
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-sky-800">
                Core Definition: {page.coreDefinition.term}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">
                {page.coreDefinition.definition}
              </p>
              {page.coreDefinition.analogy && (
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">Analogy: </span>
                  {page.coreDefinition.analogy}
                </p>
              )}
            </div>

            {/* Page Sections */}
            <div className="mt-6 space-y-6">
              {page.sections.map((section) => (
                <div key={section.id} className="space-y-3">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {section.heading}
                  </h3>
                  {section.intro && (
                    <p className="text-sm leading-relaxed text-slate-700">{section.intro}</p>
                  )}

                  <dl className="space-y-2">
                    {section.definitions.map((def) => (
                      <div key={def.term} className="text-sm leading-relaxed text-slate-700">
                        <dt className="inline font-semibold text-slate-900">{def.term}: </dt>
                        <dd className="inline">{def.definition}</dd>
                      </div>
                    ))}
                  </dl>

                  {section.steps && (
                    <ol className="list-decimal list-inside space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
                      {section.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-3 py-2 font-semibold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {section.table.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className={`px-3 py-2 ${
                                    cellIdx === 2 ? 'font-mono text-slate-900' : 'text-slate-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.codeExamples?.map((ex) => (
                    <CodeBlockWithDefinition key={ex.id} example={ex} compact />
                  ))}
                </div>
              ))}

              {/* Page 10 Bonus Glossary + Answer Key */}
              {page.pageNumber === 10 && (
                <div className="space-y-5 pt-2 border-t border-slate-200">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      What Else Did You Miss? (Bonus Glossary)
                    </h3>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {missedEssentials.map((item) => (
                        <div
                          key={item.term}
                          className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700"
                        >
                          <div className="font-semibold text-slate-900">{item.term}</div>
                          <div className="mt-1">{item.definition}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <div className="text-xs font-semibold text-slate-900 mb-2">
                      Mastery Check Answer Key (Pages 1–10)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-700">
                      {PAMPHLET_PAGES.map((p) => (
                        <div key={p.pageNumber} className="tabular-nums">
                          <span className="font-mono font-semibold text-slate-900">
                            P.{p.pageNumber}:
                          </span>{' '}
                          {p.masteryCheck.options[p.masteryCheck.correctIndex]}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Print Page Footer Mastery Question */}
            <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-700">
              <span className="font-semibold text-slate-900">
                Mastery Check {page.pageNumber}:{' '}
              </span>
              {page.masteryCheck.question}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
