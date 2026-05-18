import heroImg from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Luxury modern living room interior with marble coffee table and gold accents"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 container-luxe h-full flex flex-col justify-center">
        <span className="eyebrow !text-[color:var(--gold)] mb-6">
          <span className="h-px w-10 bg-[color:var(--gold)]" />
          PVC Pro — Interiors & Exteriors
        </span>
        <h1 className="font-display text-white text-5xl md:text-7xl lg:text-[88px] leading-[1.02] max-w-4xl">
          Transforming Spaces Into <em className="text-gold not-italic">Timeless</em> Experiences
        </h1>
        <p className="mt-8 max-w-xl text-white/85 text-base md:text-lg leading-relaxed">
          Premium interior design solutions for homes, offices and commercial spaces — crafted with
          intention, executed with precision.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#projects" className="btn-gold">View Projects</a>
          <a href="#contact" className="btn-outline-light">Book Consultation</a>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-10 container-luxe hidden md:flex justify-between text-white/70 text-xs uppercase tracking-[0.3em]">
        <span>Est. 2014</span>
        <span>Residential · Commercial · Hospitality</span>
      </div>
    </section>
  );
}
