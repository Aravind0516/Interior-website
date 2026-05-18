const steps = [
  { n: "01", title: "Consultation", desc: "We listen — to your needs, your taste, your everyday rhythms." },
  { n: "02", title: "Planning", desc: "Site study, space planning and a transparent scope of work." },
  { n: "03", title: "Design", desc: "Mood boards, 3D visualisations and material palettes for sign-off." },
  { n: "04", title: "Execution", desc: "On-site supervision, quality control and a seamless handover." },
];

export function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-secondary">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <span className="eyebrow"><span className="h-px w-10 bg-gold" />Our Process</span>
          <h2 className="mt-5 text-4xl md:text-5xl leading-tight">
            A clear, four-step path from idea to handover.
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <div className="font-display text-gold text-6xl">{s.n}</div>
              <h3 className="mt-4 text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-[-1.25rem] h-px w-10 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
