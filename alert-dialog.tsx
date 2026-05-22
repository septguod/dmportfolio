const skills = [
  "Visual clean e premium",
  "Especialista em proteção veicular",
  "Criativos focados em conversão",
];

export function SkillsSection() {
  return (
    <section className="px-4 py-8 sm:px-5 sm:py-10 md:px-12 lg:px-20">
      <div className="grid gap-3 sm:gap-5 md:grid-cols-3">
        {skills.map((item) => (
          <div
            key={item}
            className="rounded-[1.25rem] border border-border bg-card p-4 text-center shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <p className="font-[family-name:var(--font-syne)] text-lg font-extrabold tracking-[-0.04em] text-primary sm:text-2xl">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
