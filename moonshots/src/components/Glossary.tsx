import { useMemo, useState } from "react";
import { BookOpen, Search, Sparkles, Cpu, Landmark } from "lucide-react";
import type { GlossaryCategory, GlossaryTerm } from "../data/mockData";

interface Props {
  terms: GlossaryTerm[];
}

const FILTERS: Array<{ id: "All" | GlossaryCategory; label: string }> = [
  { id: "All", label: "All" },
  { id: "Memes", label: "Memes" },
  { id: "Technical Terms", label: "Technical Terms" },
  { id: "Economic Models", label: "Economic Models" },
];

const categoryIcon = {
  Memes: Sparkles,
  "Technical Terms": Cpu,
  "Economic Models": Landmark,
} as const;

const categoryStyle: Record<GlossaryCategory, string> = {
  Memes: "border-amber/30 bg-amber/10 text-amber",
  "Technical Terms": "border-neon/30 bg-neon/10 text-neon",
  "Economic Models": "border-cyber/30 bg-cyber/10 text-cyber",
};

export default function Glossary({ terms }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("All");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((term) => {
      const inCat = filter === "All" || term.category === filter;
      if (!inCat) return false;
      if (!q) return true;
      return (
        term.term.toLowerCase().includes(q) ||
        term.definition.toLowerCase().includes(q) ||
        term.firstHeard.toLowerCase().includes(q)
      );
    });
  }, [terms, query, filter]);

  return (
    <section id="glossary" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8 max-w-3xl">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.28em] text-neon/80">
          Mental models
        </p>
        <h2 className="font-display text-2xl font-semibold tracking-wide text-ink sm:text-3xl">
          Interactive glossary
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mute sm:text-base">
          The show speaks in a private dialect. These are the working
          definitions this tracker uses — meme, mechanism, or money model —
          so a riff stays a riff and a term stays checkable.
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search glossary</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms, definitions, first-heard…"
            className="w-full rounded-lg border border-panel-edge bg-void/70 py-2.5 pl-10 pr-3 font-body text-sm text-ink outline-none transition-colors duration-300 placeholder:text-mute/70 focus:border-neon/60 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.12)]"
          />
        </label>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {FILTERS.map((item) => {
            const on = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={on}
                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                  on
                    ? "border-neon/50 bg-neon/15 text-neon"
                    : "border-panel-edge bg-panel text-mute hover:border-cyber/40 hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-panel-edge bg-panel/50 px-4 py-10 text-center text-sm text-mute">
          No terms match that scan. Try another filter or clear the search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visible.map((term) => {
            const Icon = categoryIcon[term.category];
            return (
              <article
                key={term.id}
                className="group rounded-xl border border-panel-edge bg-panel/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber/40 hover:shadow-[0_0_28px_rgba(251,191,36,0.1)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-cyber" aria-hidden />
                    <h3 className="font-display text-lg font-semibold tracking-wide text-ink">
                      {term.term}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${categoryStyle[term.category]}`}
                  >
                    <Icon className="h-3 w-3" aria-hidden />
                    {term.category}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-mute">
                  {term.definition}
                </p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-neon/70">
                  First heard · {term.firstHeard}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
