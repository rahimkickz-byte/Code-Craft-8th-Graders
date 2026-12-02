import { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { PAMPHLET_PAGES } from '../data/pamphletData';
import { MasteryCheckCard } from './MasteryCheckCard';

interface MasteryDashboardViewProps {
  answers: Record<number, number>;
  onAnswer: (pageNumber: number, optionIndex: number) => void;
  onResetAll: () => void;
  onJumpToPage: (pageNumber: number) => void;
}

export function MasteryDashboardView({
  answers,
  onAnswer,
  onResetAll,
  onJumpToPage
}: MasteryDashboardViewProps) {
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  const masteredCount = PAMPHLET_PAGES.filter(
    (page) => answers[page.pageNumber] === page.masteryCheck.correctIndex
  ).length;

  const attemptedCount = Object.keys(answers).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-slate-500">
              8th-Grade Checkpoint Review · 10 Questions
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
              Mastery Checks &amp; Answer Key
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Test your understanding across all 10 pamphlet pages or reveal the teacher answer key.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowAnswerKey((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              {showAnswerKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showAnswerKey ? 'Hide Answer Key' : 'Show Answer Key'}</span>
            </button>
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="text-xs text-slate-500">Pages Mastered</div>
            <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {masteredCount} / 10
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="text-xs text-slate-500">Checks Attempted</div>
            <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {attemptedCount} / 10
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="text-xs text-slate-500">Completion Status</div>
            <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
              {masteredCount === 10 ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">All 10 Pages Mastered</span>
                </>
              ) : (
                <span>{10 - masteredCount} remaining</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {showAnswerKey && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-3">
            Complete Mastery Check Answer Key
          </h2>
          <div className="divide-y divide-slate-200">
            {PAMPHLET_PAGES.map((page) => (
              <div key={page.pageNumber} className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-2">
                <div className="font-mono text-xs font-semibold text-sky-700 w-24 shrink-0 tabular-nums">
                  Page {page.pageNumber}
                </div>
                <div className="text-sm text-slate-800 flex-1">
                  <span className="font-semibold text-slate-900">
                    {String.fromCharCode(65 + page.masteryCheck.correctIndex)}.{' '}
                    {page.masteryCheck.options[page.masteryCheck.correctIndex]}
                  </span>
                  <span className="block text-xs text-slate-600 mt-0.5">
                    {page.masteryCheck.explanation}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-5">
        {PAMPHLET_PAGES.map((page) => (
          <div key={page.pageNumber} className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-slate-600">
                {page.title}
              </span>
              <button
                type="button"
                onClick={() => onJumpToPage(page.pageNumber)}
                className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-900"
              >
                <span>Open Page {page.pageNumber}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
            <MasteryCheckCard
              pageNumber={page.pageNumber}
              check={page.masteryCheck}
              selectedOption={answers[page.pageNumber]}
              onAnswer={onAnswer}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
