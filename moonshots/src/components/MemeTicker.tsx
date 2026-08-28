import { useEffect, useState } from "react";
import { Activity, Orbit, Waves } from "lucide-react";
import type { HudMetric } from "../data/mockData";

interface Props {
  metrics: HudMetric[];
  memes: string[];
}

const ICONS = [Orbit, Waves, Activity] as const;

function useCountUp(target: number, durationMs = 1100) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);

  return value;
}

function MetricCell({
  metric,
  index,
}: {
  metric: HudMetric;
  index: number;
}) {
  const n = useCountUp(metric.value);
  const Icon = ICONS[index % ICONS.length];

  return (
    <div className="relative min-w-0 flex-1 overflow-hidden rounded-lg border border-panel-edge/80 bg-void/60 px-4 py-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          {metric.label}
        </p>
        <Icon className="h-3.5 w-3.5 shrink-0 text-neon/80" aria-hidden />
      </div>
      <p
        className="font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl"
        aria-label={`${metric.label}: ${metric.value}`}
      >
        <span aria-hidden="true">{n}</span>
      </p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cyber">
        {metric.unit} · {metric.basis}
      </p>
    </div>
  );
}

export default function MemeTicker({ metrics, memes }: Props) {
  const doubled = [...memes, ...memes];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {metrics.map((metric, index) => (
          <MetricCell key={metric.id} metric={metric} index={index} />
        ))}
      </div>

      <div
        className="relative overflow-hidden rounded-md border border-panel-edge/70 bg-void/40"
        aria-label="Meme ticker"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-hud to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-hud to-transparent" />
        <div className="ticker-track flex w-max gap-8 py-2 pr-8">
          {doubled.map((line, i) => (
            <span
              key={`${line}-${i}`}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon/80 whitespace-nowrap"
            >
              <span className="mr-2 text-amber">◆</span>
              {line}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
