import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container-luxe grid lg:grid-cols-2 gap-16">
        <div>
          <span className="eyebrow"><span className="h-px w-10 bg-gold" />Get in Touch</span>
          <h2 className="mt-5 text-4xl md:text-5xl leading-tight">
            Begin your project with a complimentary consultation.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Share a few details about your space and goals. Our design team will respond within one
            business day to schedule a private consultation.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <Phone className="h-5 w-5 text-gold mt-1" strokeWidth={1.5} />
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Phone</div>
                <a href="tel:+919652266551" className="block text-foreground hover:text-gold">+91 96522 66551</a>
                <a href="tel:+917777920677" className="block text-foreground hover:text-gold">+91 77779 20677</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="h-5 w-5 text-gold mt-1" strokeWidth={1.5} />
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Email</div>
                <a href="mailto:studio@pvcpro.com" className="text-foreground hover:text-gold">studio@pvcpro.com</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="h-5 w-5 text-gold mt-1" strokeWidth={1.5} />
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Studio</div>
                <p className="text-foreground">
                  #5-6-32, Goshamahal Road, Darus Salam,<br />Aghapura, Nampally, Hyderabad - 500001
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 aspect-[16/8] w-full overflow-hidden border border-border">
            <iframe
              title="PVP Pro Studio location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=78.458%2C17.388%2C78.478%2C17.400&layer=mapnik&marker=17.394%2C78.468"
              className="w-full h-full grayscale"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={onSubmit} className="bg-secondary p-8 md:p-12 space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Full Name" name="name" type="text" required />
            <Field label="Phone" name="phone" type="tel" required />
          </div>
          <Field label="Email" name="email" type="email" required />
          <div>
            <label className="block text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
              Project Type
            </label>
            <select
              name="type"
              className="w-full bg-transparent border-b border-foreground/30 py-3 text-foreground focus:outline-none focus:border-gold"
              defaultValue=""
              required
            >
              <option value="" disabled>Select a service</option>
              <option>Home Interior</option>
              <option>Modular Kitchen</option>
              <option>Office Interior</option>
              <option>Commercial Space</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
              Tell us about your project
            </label>
            <textarea
              name="message"
              rows={4}
              required
              className="w-full bg-transparent border-b border-foreground/30 py-3 text-foreground focus:outline-none focus:border-gold resize-none"
            />
          </div>
          <button type="submit" className="btn-gold w-full sm:w-auto">
            {sent ? "Thank You — We'll Be In Touch" : "Send Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b border-foreground/30 py-3 text-foreground focus:outline-none focus:border-gold"
      />
    </div>
  );
}
