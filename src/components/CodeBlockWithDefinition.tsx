import { useState } from 'react';
import { Check, Copy, Info } from 'lucide-react';
import type { CodeExample } from '../data/pamphletData';

interface CodeBlockWithDefinitionProps {
  example: CodeExample;
  compact?: boolean;
}

export function CodeBlockWithDefinition({ example, compact = false }: CodeBlockWithDefinitionProps) {
  const [selectedLine, setSelectedLine] = useState<number>(
    example.lineExplanations[0]?.lineNumber ?? 1
  );
  const [copied, setCopied] = useState(false);

  const lines = example.code.split('\n');
  const activeExplanation = example.lineExplanations.find(
    (item) => item.lineNumber === selectedLine
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Code Title & Explicit Code Definition */}
      <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <h4 className="text-sm font-semibold text-slate-900">{example.title}</h4>
          <button
            type="button"
            onClick={handleCopy}
            className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Code'}</span>
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {example.codeDefinition}
        </p>
      </div>

      {/* Code Lines with Interactive Line Inspector */}
      <div className="bg-slate-900 px-4 py-3.5 text-slate-100 overflow-x-auto">
        <div className="min-w-0 font-mono text-[13px] leading-6">
          {lines.map((lineText, idx) => {
            const lineNum = idx + 1;
            const hasExplanation = example.lineExplanations.some(
              (item) => item.lineNumber === lineNum
            );
            const isSelected = !compact && hasExplanation && selectedLine === lineNum;

            return (
              <button
                key={lineNum}
                type="button"
                disabled={compact || !hasExplanation}
                onClick={() => hasExplanation && setSelectedLine(lineNum)}
                className={`w-full text-left flex items-start gap-3 px-2 py-0.5 rounded transition-colors ${
                  compact
                    ? 'cursor-default'
                    : hasExplanation
                    ? isSelected
                      ? 'bg-sky-500/20 text-white'
                      : 'hover:bg-slate-800/80 cursor-pointer'
                    : 'cursor-default opacity-80'
                }`}
              >
                <span className="select-none w-5 shrink-0 text-right text-slate-500 tabular-nums text-xs leading-6">
                  {lineNum}
                </span>
                <span className="whitespace-pre text-slate-100">{lineText || ' '}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Line Explanation + How It Works + Sample Output */}
      <div className="divide-y divide-slate-200 bg-white">
        {!compact && activeExplanation && (
          <div className="no-print flex items-start gap-2.5 bg-sky-50/70 px-5 py-3 text-sm text-slate-800">
            <Info className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-mono text-xs font-semibold text-sky-800 mr-2 tabular-nums">
                Line {activeExplanation.lineNumber}:
              </span>
              <span>{activeExplanation.text}</span>
              <span className="block text-xs text-slate-500 mt-0.5">
                Click any code line above to inspect what that instruction tells the computer to do.
              </span>
            </div>
          </div>
        )}

        <div className="px-5 py-3.5 text-sm leading-relaxed text-slate-700">
          <span className="font-semibold text-slate-900">How it works: </span>
          {example.howItWorks}
        </div>

        {example.sampleOutput && (
          <div className="bg-slate-50 px-5 py-3">
            <div className="text-xs font-semibold text-slate-500 mb-1">
              Screen Output
            </div>
            <pre className="font-mono text-xs leading-5 text-slate-800 whitespace-pre-wrap">
              {example.sampleOutput}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
