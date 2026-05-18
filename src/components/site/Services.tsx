import { Home, ChefHat, Briefcase, Building2, Lightbulb, Armchair } from "lucide-react";

const services = [
  { icon: Home, title: "Home Interior Design", desc: "Bespoke residential interiors tailored to the way you live." },
  { icon: ChefHat, title: "Modular Kitchen Design", desc: "Functional, beautifully detailed kitchens with premium finishes." },
  { icon: Briefcase, title: "Office Interior Solutions", desc: "Workspaces that elevate brand, culture and productivity." },
  { icon: Building2, title: "Commercial Space Design", desc: "Retail, hospitality and showrooms that command attention." },
  { icon: Lightbulb, title: "False Ceiling & Lighting", desc: "Architectural ceilings and lighting plans that sculpt space." },
  { icon: Armchair, title: "Custom Furniture Design", desc: "Made-to-measure furniture crafted by trusted artisans." },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <span className="eyebrow"><span className="h-px w-10 bg-gold" />What We Do</span>
          <h2 className="mt-5 text-4xl md:text-5xl leading-tight">
            A full spectrum of interior design services.
          </h2>
          <p className="mt-5 text-muted-foreground">
            From a single room refresh to turnkey commercial fit-outs, we deliver design with the
            same care and craft at every scale.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group bg-background p-10 transition-colors duration-500 hover:bg-foreground hover:text-background"
            >
              <Icon className="h-8 w-8 text-gold" strokeWidth={1.25} />
              <h3 className="mt-8 text-2xl">{title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground group-hover:text-background/70">
                {desc}
              </p>
              <div className="mt-8 text-[11px] uppercase tracking-[0.3em] text-gold">
                Learn more →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
