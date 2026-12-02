import { useState } from 'react';
import { AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';
import type { MasteryCheck } from '../data/pamphletData';

interface MasteryCheckCardProps {
  pageNumber: number;
  check: MasteryCheck;
  selectedOption: number | undefined;
  onAnswer: (pageNumber: number, optionIndex: number) => void;
}

export function MasteryCheckCard({
  pageNumber,
  check,
  selectedOption,
  onAnswer
}: MasteryCheckCardProps) {
  const [showHint, setShowHint] = useState(false);

  const hasAnswered = selectedOption !== undefined;
  const isCorrect = hasAnswered && selectedOption === check.correctIndex;

  return (
    <section
      aria-label={`Mastery Check for Page ${pageNumber}`}
      className="rounded-xl border border-slate-200 bg-white p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="text-slate-900 font-semibold">Mastery Check {pageNumber}</span>
          <span aria-hidden="true">·</span>
          <span>Quick Concept Verification</span>
        </div>

        <button
          type="button"
          onClick={() => setShowHint((prev) => !prev)}
          className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          <HelpCircle className="h-3.5 w-3.5 text-sky-600" />
          <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
        </button>
      </div>

      <h3 className="text-base font-semibold text-slate-900 leading-snug">
        {check.question}
      </h3>

      {showHint && (
        <div className="no-print mt-3 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-sm text-amber-950">
          <span className="font-semibold">Hint: </span>
          {check.hint}
        </div>
      )}

      <div className="mt-4 space-y-2.5">
        {check.options.map((option, idx) => {
          const isChosen = selectedOption === idx;
          const isRightChoice = idx === check.correctIndex;

          let buttonClasses =
            'border-slate-200 bg-slate-50/60 text-slate-800 hover:bg-slate-100 hover:border-slate-300';

          if (hasAnswered) {
            if (isChosen && isRightChoice) {
              buttonClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950';
            } else if (isChosen && !isRightChoice) {
              buttonClasses = 'border-red-400 bg-red-50 text-red-950';
            } else if (isRightChoice && !isCorrect) {
              buttonClasses = 'border-slate-300 bg-white text-slate-800';
            } else {
              buttonClasses = 'border-slate-200 bg-white text-slate-500';
            }
          }

          return (
            <button
              key={option}
              type="button"
              onClick={() => onAnswer(pageNumber, idx)}
              className={`w-full text-left flex items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${buttonClasses}`}
            >
              <span className="font-mono text-xs font-semibold mt-0.5 shrink-0 tabular-nums">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span className="flex-1 leading-relaxed">{option}</span>
              {hasAnswered && isChosen && isRightChoice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Correct</span>
                </span>
              )}
              {hasAnswered && isChosen && !isRightChoice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                  <AlertCircle className="h-4 w-4" />
                  <span>Try Again</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div
          className={`mt-4 rounded-lg border px-4 py-3 text-sm leading-relaxed ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
              : 'border-red-200 bg-red-50/70 text-red-950'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold mb-1">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>Mastered!</span>
              </>
            ) : (
              <>
                <AlertCircle className="h-4 w-4 text-red-700 shrink-0" />
                <span>Not Quite — Try Another Option</span>
              </>
            )}
          </div>
          {isCorrect && <p>{check.explanation}</p>}
        </div>
      )}
    </section>
  );
}
