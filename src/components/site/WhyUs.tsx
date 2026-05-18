import { Award, Compass, Gem, Clock, Sparkles } from "lucide-react";

const items = [
  { icon: Award, title: "Experienced Team", desc: "A decade of architects, designers and craftsmen under one roof." },
  { icon: Compass, title: "Modern Approach", desc: "Contemporary aesthetics grounded in timeless design principles." },
  { icon: Gem, title: "Affordable Luxury", desc: "Premium materials and finishes, transparently priced." },
  { icon: Clock, title: "On-Time Delivery", desc: "Disciplined project management — handovers on the promised date." },
  { icon: Sparkles, title: "Customized Solutions", desc: "Every space designed around your lifestyle, never templated." },
];

export function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-foreground text-background">
      <div className="container-luxe grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <span className="eyebrow"><span className="h-px w-10 bg-gold" />Why Choose Us</span>
          <h2 className="mt-5 text-4xl md:text-5xl leading-tight text-background">
            Reasons clients return — and refer us.
          </h2>
          <p className="mt-6 text-background/70 leading-relaxed">
            We blend the discipline of architecture with the soul of styling. The result: spaces
            that feel as good as they look, delivered with calm professionalism.
          </p>
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-white/10">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-foreground p-8">
              <Icon className="h-7 w-7 text-gold" strokeWidth={1.25} />
              <h3 className="mt-6 text-xl text-background">{title}</h3>
              <p className="mt-3 text-sm text-background/65 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
