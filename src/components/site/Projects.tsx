import { useState } from "react";
import kitchen from "@/assets/project-kitchen.jpg";
import bedroom from "@/assets/project-bedroom.jpg";
import office from "@/assets/project-office.jpg";
import dining from "@/assets/project-dining.jpg";
import bath from "@/assets/project-bath.jpg";
import commercial from "@/assets/project-commercial.jpg";

const projects = [
  { img: kitchen, title: "Marble & Brass Kitchen", category: "Residential", location: "Bengaluru" },
  { img: bedroom, title: "Serene Master Suite", category: "Residential", location: "Mumbai" },
  { img: office, title: "Walnut Executive Office", category: "Commercial", location: "Hyderabad" },
  { img: dining, title: "Heritage Dining Room", category: "Residential", location: "Delhi" },
  { img: bath, title: "Spa-Inspired Bath", category: "Residential", location: "Pune" },
  { img: commercial, title: "Atelier Retail Flagship", category: "Commercial", location: "Chennai" },
];

const categories = ["All", "Residential", "Commercial"] as const;

export function Projects() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 md:py-32 bg-background">
      <div className="container-luxe">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-xl">
            <span className="eyebrow"><span className="h-px w-10 bg-gold" />Selected Work</span>
            <h2 className="mt-5 text-4xl md:text-5xl leading-tight">
              Projects defined by detail and material honesty.
            </h2>
          </div>

          <div className="flex gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 text-[11px] uppercase tracking-[0.22em] border transition-colors ${
                  active === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <a key={p.title} href="#contact" className="group block overflow-hidden bg-secondary">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  width={1280}
                  height={1280}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 inset-x-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold">{p.category}</div>
                  <div className="text-white font-display text-2xl mt-1">{p.title}</div>
                  <div className="text-white/70 text-xs mt-1">{p.location}</div>
                </div>
              </div>
              <div className="p-5 group-hover:hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gold">{p.category}</div>
                    <div className="font-display text-xl mt-1 text-foreground">{p.title}</div>
                  </div>
                  <span className="text-xs text-muted-foreground">{p.location}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
