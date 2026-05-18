import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[color:var(--charcoal)] text-foreground pt-20 pb-8 border-t border-border">
      <div className="container-luxe grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-3xl text-gold">PVC Pro</span>
            <span className="text-[10px] uppercase tracking-[0.32em] text-foreground/70 mt-1">Interiors & Exteriors</span>
          </div>
          <p className="mt-5 text-foreground/65 text-sm leading-relaxed">
            A premium interior & exterior design studio crafting timeless residential and commercial spaces.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Linkedin, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="h-10 w-10 border border-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-gold-foreground transition-colors"
              >
                <Icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Navigate"
          links={[
            ["#about", "About"],
            ["#services", "Services"],
            ["#projects", "Projects"],
            ["#process", "Process"],
            ["#contact", "Contact"],
          ]}
        />
        <FooterCol
          title="Services"
          links={[
            ["#services", "Home Interiors"],
            ["#services", "Modular Kitchens"],
            ["#services", "Office Spaces"],
            ["#services", "Commercial Design"],
            ["#services", "Custom Furniture"],
          ]}
        />
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-gold">Studio</h4>
          <p className="mt-5 text-sm text-foreground/65 leading-relaxed">
            #5-6-32, Goshamahal Road,<br />
            Darus Salam, Aghapura,<br />
            Nampally, Hyderabad - 500001
          </p>
          <p className="mt-4 text-sm text-foreground/65">
            studio@pvcpro.com<br />+91 96522 66551<br />+91 77779 20677
          </p>
        </div>
      </div>

      <div className="container-luxe mt-16 pt-8 border-t border-foreground/10 flex flex-col md:flex-row gap-3 justify-between text-xs text-foreground/50">
        <span>© {new Date().getFullYear()} PVC Pro Interiors & Exteriors. All rights reserved.</span>
        <span>Crafted with intention.</span>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-[11px] uppercase tracking-[0.3em] text-gold">{title}</h4>
      <ul className="mt-5 space-y-3">
        {links.map(([href, label]) => (
          <li key={label}>
            <a href={href} className="text-sm text-foreground/70 hover:text-gold transition-colors">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
