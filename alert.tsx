"use client";

import { Counter } from "./counter";

const stats = [
  { num: 35, suffix: "+", label: "Criativos produzidos" },
  { num: 6, suffix: "+", label: "Campanhas visuais" },
  { num: 1, suffix: "", label: "Nicho automotivo" },
];

export function StatsSection() {
  return (
    <section className="px-4 py-10 sm:px-5 sm:py-14 md:px-12 lg:px-20">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
        {stats.map(({ num, suffix, label }) => (
          <div key={label} className="rounded-[1.5rem] border border-border bg-card p-5 shadow-sm sm:rounded-[2rem] sm:p-7">
            <p className="font-[family-name:var(--font-syne)] text-4xl font-extrabold text-primary sm:text-5xl md:text-6xl">
              <Counter end={num} suffix={suffix} />
            </p>
            <p className="mt-1.5 text-sm font-medium text-muted-foreground sm:mt-2 sm:text-base">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
