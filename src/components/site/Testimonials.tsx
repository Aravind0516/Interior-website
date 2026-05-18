const testimonials = [
  {
    quote:
      "PVP Pro reimagined our apartment with a calm sophistication we didn't know we needed. The detailing is faultless.",
    name: "Aanya Mehta",
    role: "Homeowner, Mumbai",
  },
  {
    quote:
      "From concept to handover, the team was disciplined, communicative and creative. Our office now feels world-class.",
    name: "Rohan Iyer",
    role: "Founder, Northwind Studios",
  },
  {
    quote:
      "Every choice — from the lighting to the joinery — feels considered. A genuinely premium design experience.",
    name: "Saanvi Kapoor",
    role: "Villa Owner, Pune",
  },
  {
    quote:
      "Our retail flagship traffic increased measurably after the redesign. The space tells the brand story beautifully.",
    name: "Karthik Rao",
    role: "Director, Atelier Maison",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <span className="eyebrow"><span className="h-px w-10 bg-gold" />Client Voices</span>
          <h2 className="mt-5 text-4xl md:text-5xl leading-tight">
            Trusted by homeowners and brands alike.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-secondary p-10 border-l-2 border-gold"
            >
              <div className="font-display text-gold text-5xl leading-none">“</div>
              <blockquote className="mt-2 font-display text-2xl leading-snug text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-foreground/10 flex items-center justify-center font-display text-foreground">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
