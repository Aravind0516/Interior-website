import aboutImg from "@/assets/about.jpg";

const stats = [
  { value: "250+", label: "Projects Delivered" },
  { value: "10+", label: "Years of Craft" },
  { value: "98%", label: "Client Retention" },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container-luxe grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative">
          <img
            src={aboutImg}
            alt="Interior designer sketching floor plans with fabric swatches"
            width={1280}
            height={1280}
            loading="lazy"
            className="w-full h-[520px] object-cover"
          />
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-gold text-gold-foreground px-8 py-6">
            <div className="font-display text-4xl">10+</div>
            <div className="text-[10px] uppercase tracking-[0.3em] mt-1">Years of Mastery</div>
          </div>
        </div>

        <div>
          <span className="eyebrow"><span className="h-px w-10 bg-gold" />About PVP Pro</span>
          <h2 className="mt-5 text-4xl md:text-5xl leading-tight">
            A studio devoted to the quiet luxury of well-designed space.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            We are a multidisciplinary interior design studio shaping homes, workplaces and
            commercial environments that balance creativity with everyday functionality. Every
            project is approached as a singular collaboration — tailored, considered, and built to
            outlast trends.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            From the first sketch to the final styling, our team focuses on craftsmanship, honest
            materials, and the small details that turn a space into a story.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl md:text-4xl text-foreground">{s.value}</div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
