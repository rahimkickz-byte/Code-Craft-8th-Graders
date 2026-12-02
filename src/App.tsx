/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Printer
} from 'lucide-react';
import { CodeBlockWithDefinition } from './components/CodeBlockWithDefinition';
import { FullBookletPrintView } from './components/FullBookletPrintView';
import { GlossaryView } from './components/GlossaryView';
import { PageSandbox } from './components/InteractiveSandboxes';
import { MasteryCheckCard } from './components/MasteryCheckCard';
import { MasteryDashboardView } from './components/MasteryDashboardView';
import { GLOSSARY_ITEMS, PAMPHLET_PAGES } from './data/pamphletData';

type AppView = 'pamphlet' | 'glossary' | 'mastery' | 'booklet';

const STORAGE_KEY = 'codecraft_8th_mastery_answers_v1';
const COVER_IMAGE_URL = '/src/assets/images/pamphlet_cover_illustration_1795828743415.jpg';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('pamphlet');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [coverImageFailed, setCoverImageFailed] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<number, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers]);

  const handleAnswer = (pageNumber: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [pageNumber]: optionIndex }));
  };

  const handleResetAll = () => {
    setAnswers({});
  };

  const handleJumpToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    setActiveView('pamphlet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrintPamphlet = () => {
    setActiveView('booklet');
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const activePageData =
    PAMPHLET_PAGES.find((p) => p.pageNumber === currentPage) ?? PAMPHLET_PAGES[0];

  const masteredCount = PAMPHLET_PAGES.filter(
    (p) => answers[p.pageNumber] === p.masteryCheck.correctIndex
  ).length;

  const missedEssentials = GLOSSARY_ITEMS.filter(
    (item) => item.category === 'Missed Essentials'
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: 3-Zone Contract */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleJumpToPage(1)}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            CodeCraft 8th
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {[
              { id: 'pamphlet', label: 'Pamphlet' },
              { id: 'glossary', label: 'Glossary' },
              { id: 'mastery', label: 'Mastery Checks' },
              { id: 'booklet', label: 'Full Booklet' }
            ].map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id as AppView)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    isActive
                      ? 'border-sky-600 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrintPamphlet}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <Printer className="h-4 w-4" />
              <span>Print 10-Page PDF</span>
            </button>
          </div>
        </div>

        {/* Mobile secondary view strip */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium">
          {[
            { id: 'pamphlet', label: 'Pamphlet' },
            { id: 'glossary', label: 'Glossary' },
            { id: 'mastery', label: 'Mastery Checks' },
            { id: 'booklet', label: 'Full Booklet' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveView(item.id as AppView)}
              className={`whitespace-nowrap shrink-0 py-1 ${
                activeView === item.id
                  ? 'text-sky-700 font-semibold underline underline-offset-4'
                  : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        {activeView === 'glossary' && (
          <GlossaryView onJumpToPage={handleJumpToPage} />
        )}

        {activeView === 'mastery' && (
          <MasteryDashboardView
            answers={answers}
            onAnswer={handleAnswer}
            onResetAll={handleResetAll}
            onJumpToPage={handleJumpToPage}
          />
        )}

        {activeView === 'booklet' && <FullBookletPrintView />}

        {activeView === 'pamphlet' && (
          <div className="flex flex-col lg:flex-row items-start gap-8">
            {/* Left Sidebar: 10-Page Pamphlet Index */}
            <aside className="no-print w-full lg:w-72 shrink-0 lg:sticky lg:top-24 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-semibold text-slate-900">
                    10-Page Pamphlet
                  </span>
                  <span className="font-mono tabular-nums">
                    {masteredCount}/10 Mastered
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 transition-transform duration-200 origin-left"
                    style={{ width: `${(masteredCount / 10) * 100}%` }}
                  />
                </div>

                {/* Mobile dropdown selector */}
                <div className="mt-4 lg:hidden">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Jump to Page
                  </label>
                  <select
                    value={currentPage}
                    onChange={(e) => handleJumpToPage(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900"
                  >
                    {PAMPHLET_PAGES.map((page) => (
                      <option key={page.pageNumber} value={page.pageNumber}>
                        Page {page.pageNumber}: {page.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Desktop 10-page vertical index */}
                <nav
                  aria-label="Pamphlet Pages"
                  className="hidden lg:block mt-4 space-y-1"
                >
                  {PAMPHLET_PAGES.map((page) => {
                    const isCurrent = page.pageNumber === currentPage;
                    const isMastered =
                      answers[page.pageNumber] === page.masteryCheck.correctIndex;
                    return (
                      <button
                        key={page.pageNumber}
                        type="button"
                        onClick={() => handleJumpToPage(page.pageNumber)}
                        className={`w-full text-left flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                          isCurrent
                            ? 'bg-sky-50 text-sky-950 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs w-5 shrink-0 tabular-nums ${
                            isCurrent ? 'text-sky-700 font-semibold' : 'text-slate-400'
                          }`}
                        >
                          {String(page.pageNumber).padStart(2, '0')}
                        </span>
                        <span className="flex-1 truncate">{page.shortTitle}</span>
                        {isMastered && (
                          <CheckCircle2
                            aria-label="Mastered"
                            className="h-4 w-4 text-emerald-600 shrink-0"
                          />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Right Main Stage: Active Pamphlet Page */}
            <article className="flex-1 min-w-0 w-full space-y-6">
              {/* Page Header Sheet */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-sky-700 tabular-nums">
                    Page {String(activePageData.pageNumber).padStart(2, '0')} of 10
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePageData.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePageData.readTime} read</span>
                  <span aria-hidden="true">·</span>
                  <span>8th Grade Python Edition</span>
                </div>

                {activePageData.pageNumber === 1 && (
                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
                    {!coverImageFailed ? (
                      <img
                        src={COVER_IMAGE_URL}
                        alt="Geometric flowchart and coding building blocks cover illustration"
                        referrerPolicy="no-referrer"
                        onError={() => setCoverImageFailed(true)}
                        className="w-full h-52 sm:h-64 object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-48 bg-slate-100 text-slate-600 p-6 text-center">
                        <BookOpen className="h-8 w-8 text-sky-600 mb-2" />
                        <span className="text-sm font-semibold text-slate-900">
                          The Official Beginner&apos;s Guide to Coding
                        </span>
                        <span className="text-xs text-slate-500 mt-1">
                          10-Page Interactive Classroom Pamphlet
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <h1 className="mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  {activePageData.title}
                </h1>
                <p className="mt-2 text-base text-slate-600 leading-relaxed max-w-2xl">
                  {activePageData.subtitle}
                </p>

                {/* Core Concept Definition */}
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="text-xs font-semibold text-sky-800">
                    Core Definition · {activePageData.coreDefinition.term}
                  </div>
                  <p className="mt-1.5 text-base leading-relaxed text-slate-900 font-medium">
                    {activePageData.coreDefinition.definition}
                  </p>
                  {activePageData.coreDefinition.analogy && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-800">Real-Life Analogy: </span>
                      {activePageData.coreDefinition.analogy}
                    </p>
                  )}
                </div>
              </div>

              {/* Teaching Sections + Explicit Code Definitions */}
              {activePageData.sections.map((section) => (
                <section
                  key={section.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
                >
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {section.heading}
                    </h2>
                    {section.intro && (
                      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-600">
                        {section.intro}
                      </p>
                    )}
                  </div>

                  <dl className="grid grid-cols-1 gap-3">
                    {section.definitions.map((def) => (
                      <div
                        key={def.term}
                        className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3"
                      >
                        <dt className="text-sm font-semibold text-slate-900">
                          {def.term}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                          {def.definition}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {section.steps && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <div className="text-xs font-semibold text-slate-700 mb-2">
                        Example Real-Life Algorithm: Unlocking Your Phone
                      </div>
                      <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-800">
                        {section.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-4 py-2.5 text-xs font-semibold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-2.5 ${
                                    cIdx === 0
                                      ? 'font-semibold text-slate-900'
                                      : cell.includes('=') || cell.startsWith('"')
                                      ? 'font-mono text-xs text-slate-900'
                                      : 'text-slate-700'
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

                  {section.codeExamples && (
                    <div className="space-y-4">
                      {section.codeExamples.map((example) => (
                        <CodeBlockWithDefinition key={example.id} example={example} />
                      ))}
                    </div>
                  )}
                </section>
              ))}

              {/* Page 10 "What Else Did You Miss?" Bonus Glossary */}
              {activePageData.pageNumber === 10 && (
                <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      What Else Did You Miss? (6 Essential Terms)
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Six extra foundational concepts every 8th-grade coder should know as you level up.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {missedEssentials.map((item) => (
                      <div
                        key={item.term}
                        className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2"
                      >
                        <h3 className="text-sm font-semibold text-slate-900">
                          {item.term}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-700">
                          {item.definition}
                        </p>
                        {item.codeExample && (
                          <div className="rounded border border-slate-200 bg-white overflow-hidden">
                            <pre className="bg-slate-900 px-3 py-2 font-mono text-xs text-slate-100 overflow-x-auto">
                              {item.codeExample}
                            </pre>
                            {item.codeDefinition && (
                              <p className="px-3 py-2 text-xs text-slate-700">
                                <span className="font-semibold text-slate-900">
                                  Definition of this code:{' '}
                                </span>
                                {item.codeDefinition}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Interactive Sandbox tailored to current page */}
              <PageSandbox pageNumber={activePageData.pageNumber} />

              {/* Mastery Check Quiz */}
              <MasteryCheckCard
                pageNumber={activePageData.pageNumber}
                check={activePageData.masteryCheck}
                selectedOption={answers[activePageData.pageNumber]}
                onAnswer={handleAnswer}
              />

              {/* Previous / Next Page Navigation */}
              <div className="no-print flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => handleJumpToPage(currentPage - 1)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous Page</span>
                </button>

                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {currentPage} / 10
                </span>

                {currentPage < 10 ? (
                  <button
                    type="button"
                    onClick={() => handleJumpToPage(currentPage + 1)}
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 transition-colors"
                  >
                    <span>Next Page</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveView('mastery')}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 transition-colors"
                  >
                    <span>Review All Mastery Checks</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </article>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>CodeCraft 8th · 10-Page Beginner Coding Pamphlet</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveView('glossary')}
              className="hover:text-slate-900 transition-colors"
            >
              Glossary &amp; Bonus Terms
            </button>
            <button
              type="button"
              onClick={() => setActiveView('booklet')}
              className="hover:text-slate-900 transition-colors"
            >
              10-Page Print Layout
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
