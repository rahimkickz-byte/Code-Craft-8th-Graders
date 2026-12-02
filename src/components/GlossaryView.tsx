import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { GLOSSARY_ITEMS, type GlossaryItem } from '../data/pamphletData';

interface GlossaryViewProps {
  onJumpToPage: (pageNumber: number) => void;
}

const CATEGORIES: Array<'All' | GlossaryItem['category']> = [
  'All',
  'Core Concept',
  'Python Syntax',
  'Data & Logic',
  'Missed Essentials'
];

export function GlossaryView({ onJumpToPage }: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GlossaryItem['category']>('All');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-slate-500">
              Complete Code Dictionary · Pages 1–10 + Bonus Essentials
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
              Code Definitions &amp; What Else You Missed
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
              Every beginner term, Python keyword, and overlooked computer science essential explained in plain 8th-grade language.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-500 tabular-nums">
            Showing {filteredItems.length} of {GLOSSARY_ITEMS.length} terms
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms (e.g., Modulo, IDE, Scope, Loop)..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-900">No matching terms found</p>
          <p className="mt-1 text-xs text-slate-500">
            Try clearing your search or switching back to the All category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <article
              key={item.term}
              className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-1.5">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Page {item.pageRef}</span>
                </div>
                <h2 className="text-base font-semibold text-slate-900">{item.term}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {item.definition}
                </p>

                {item.codeExample && (
                  <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden">
                    <pre className="bg-slate-900 px-3 py-2 font-mono text-xs text-slate-100 overflow-x-auto">
                      {item.codeExample}
                    </pre>
                    {item.codeDefinition && (
                      <p className="px-3 py-2 text-xs text-slate-700">
                        <span className="font-semibold text-slate-900">Code definition: </span>
                        {item.codeDefinition}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onJumpToPage(item.pageRef)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 transition-colors"
                >
                  <span>Read Page {item.pageRef}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
