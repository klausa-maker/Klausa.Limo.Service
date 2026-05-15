import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  Award,
  UserCheck,
  Clock,
  ShieldCheck,
  Plane,
  Briefcase,
  Sparkles,
  MapPin,
  Route as RouteIcon,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  Check,
  Users,
  Hotel,
  Package,
  Landmark,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import heroBmw from "@/assets/hero-bmw.jpg";
import fleetBmw from "@/assets/fleet-bmw.jpg";
import fleetAudi from "@/assets/fleet-audi.jpg";
import fleetMercedes from "@/assets/fleet-mercedes.jpg";
import fleetSkoda from "@/assets/fleet-skoda.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import galleryBmwWhite from "@/assets/gallery-bmw-white.jpg";
import gallerySkoda from "@/assets/gallery-skoda.jpg";
import { useT, useLanguage, format, splitTitle } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Klausa Limo Service. Premium Chauffeur in Belgrade" },
      {
        name: "description",
        content:
          "A discreet, 24-hour chauffeur service in Belgrade. For arrivals that matter, business that doesn't wait, and evenings worth remembering.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
});

const navHrefs = [
  { key: "services", href: "#services" },
  { key: "fleet", href: "#fleet" },
  { key: "gallery", href: "#gallery" },
  { key: "contact", href: "#contact" },
] as const;

/** Render a title template "Some [accent] words." with a gold italic accent. */
function AccentH2({ template, className }: { template: string; className: string }) {
  const { pre, accent, suf } = splitTitle(template);
  return (
    <h2 className={className} style={{ fontWeight: 500 }}>
      {pre}
      {accent && <span className="text-gold italic">{accent}</span>}
      {suf}
    </h2>
  );
}

function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = navHrefs.map((l) => ({
    label: t.nav[l.key as keyof typeof t.nav] as string,
    href: l.href,
  }));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <a href="#top" className="flex items-baseline gap-2.5">
          <span
            className="text-3xl sm:text-4xl md:text-[2.75rem] text-gold italic leading-none"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 400 }}
          >
            Klausa
          </span>
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-foreground/80 font-medium">
            Limo Service
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <LanguageSwitcher />
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-gold/50 text-gold text-sm font-medium px-4 py-2 rounded-md hover:bg-gold/10 transition-colors"
          >
            {t.nav.bookNow}
            <span className="w-1 h-1 rounded-full bg-gold" />
          </a>
          <span className="px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] font-semibold border border-gold/40 text-gold/80 rounded">
            {t.nav.demo}
          </span>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <span className="px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] font-semibold border border-gold/40 text-gold/80 rounded">
            {t.nav.demo}
          </span>
          <button
            className="text-foreground p-2"
            onClick={() => setOpen(!open)}
            aria-label={t.nav.toggleMenu}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
          <div className="px-4 py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-foreground/90 hover:text-gold py-2 border-b border-border"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 border border-gold/50 text-gold font-medium px-5 py-3 rounded-md mt-2"
            >
              {t.nav.bookNow}
              <span className="w-1 h-1 rounded-full bg-gold" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const t = useT();
  const title = splitTitle(t.hero.title);
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src={heroBmw}
        alt={t.hero.heroAlt}
        width={1920}
        height={1280}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-background/40" />

      <div
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-4 text-foreground/50 text-[10px] tracking-[0.35em] uppercase"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg) translateY(50%)" }}
      >
        <span className="h-12 w-px bg-foreground/30" />
        <span>{t.hero.sideLeft}</span>
      </div>

      <div className="absolute right-6 top-32 z-10 hidden lg:block text-right text-foreground/50 text-[10px] tracking-[0.35em] uppercase leading-relaxed">
        <div>44°51'N · 20°24'E</div>
        <div className="mt-3">{t.hero.chauffeurNo}</div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center px-5 py-2 rounded-full border border-gold/40 mb-10 text-gold text-[10px] sm:text-xs tracking-[0.3em] uppercase">
          <span>{t.hero.pill}</span>
        </div>

        <h1
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.0] text-foreground"
          style={{ fontWeight: 500 }}
        >
          {title.pre}
          {title.accent && <span className="text-gold italic">{title.accent}</span>}
          {title.suf}
        </h1>

        <p className="mt-10 text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 bg-gradient-gold text-gold-foreground font-medium px-8 py-4 rounded-md gold-shadow hover:opacity-90 transition"
          >
            {t.hero.reserveCta}
            <ArrowRight size={18} />
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center border border-foreground/40 text-foreground font-medium px-8 py-4 rounded-md hover:bg-foreground/10 hover:border-foreground/80 transition"
          >
            {t.hero.ourServices}
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-foreground/40 text-[10px] tracking-[0.4em] uppercase">
          {t.hero.scroll}
        </span>
        <span className="h-12 w-px bg-foreground/30" />
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-6">
      <span className="h-px w-10 sm:w-14 bg-gold/40" />
      <span className="text-gold text-[10px] sm:text-xs uppercase tracking-[0.35em] font-medium whitespace-nowrap">
        {children}
      </span>
      <span className="h-px w-10 sm:w-14 bg-gold/40" />
    </div>
  );
}

function Dotline() {
  return (
    <div className="flex items-center justify-center gap-2 my-6">
      <span className="h-px w-12 bg-gold/40" />
      <span className="w-1 h-1 rounded-full bg-gold" />
      <span className="h-px w-12 bg-gold/40" />
    </div>
  );
}

const whyUsIcons = [Award, UserCheck, Clock, ShieldCheck];

function WhyUs() {
  const t = useT();
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <Eyebrow>{t.whyUs.eyebrow}</Eyebrow>
        <AccentH2
          template={t.whyUs.title}
          className="font-display text-4xl sm:text-5xl md:text-6xl text-center text-foreground"
        />
        <Dotline />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 bg-card/40 border border-border/60 rounded-xl p-4 sm:p-6">
          {t.whyUs.items.map((item, i) => {
            const Icon = whyUsIcons[i];
            return (
              <div
                key={item.title}
                className="relative bg-card border border-border/60 rounded-lg p-7 hover:border-gold/40 transition-colors duration-300"
              >
                <Icon className="text-gold mb-6" size={28} strokeWidth={1.5} />
                <h3 className="font-display text-xl mb-3 text-foreground" style={{ fontWeight: 500 }}>
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const servicesIcons = [Plane, Briefcase, Sparkles, MapPin, RouteIcon];

function Services() {
  const t = useT();
  const title = splitTitle(t.services.title);
  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-10 bg-gold/40" />
            <span className="text-gold text-[10px] sm:text-xs uppercase tracking-[0.35em] font-medium">
              {t.services.eyebrow}
            </span>
            <span className="h-px w-10 bg-gold/40" />
          </div>
          <h2
            className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.05] text-foreground"
            style={{ fontWeight: 500 }}
          >
            {title.pre}
            {title.accent && <span className="text-gold italic">{title.accent}</span>}
            {title.suf}
          </h2>
          <div className="flex items-center gap-2 mt-8 mb-8">
            <span className="h-px w-16 bg-gold/40" />
            <span className="w-1 h-1 rounded-full bg-gold" />
          </div>
          <p className="text-base text-muted-foreground leading-relaxed max-w-md">
            {t.services.lede}
          </p>
        </div>

        <ul className="border-t border-border/60">
          {t.services.items.map((s, i) => {
            const Icon = servicesIcons[i];
            return (
              <li
                key={s.title}
                className="grid grid-cols-[auto_1fr] items-start gap-4 sm:gap-6 py-8 border-b border-border/60 hover:bg-card/30 transition-colors px-3 -mx-3 rounded-sm"
              >
                <Icon className="text-gold mt-1" size={28} strokeWidth={1.5} />
                <div>
                  <h3
                    className="font-display text-2xl sm:text-3xl text-foreground mb-2"
                    style={{ fontWeight: 500 }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                    {s.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const fleetImages = [fleetBmw, fleetAudi, fleetMercedes, fleetSkoda];
const fleetPax = [3, 3, 7, 3];

function Fleet() {
  const t = useT();
  const [flagship, ...rest] = t.fleet.items;
  return (
    <section id="fleet" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <Eyebrow>{t.fleet.eyebrow}</Eyebrow>
        <AccentH2
          template={t.fleet.title}
          className="font-display text-4xl sm:text-5xl md:text-6xl text-center text-foreground"
        />
        <Dotline />
        <p className="text-center text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-14">
          {t.fleet.subtitle}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:items-start">
          {/* Flagship hero card */}
          <div className="overflow-hidden rounded-lg border border-border/60 bg-card group flex flex-col">
            <div className="relative overflow-hidden bg-secondary">
              <img
                src={fleetImages[0]}
                alt={flagship.name}
                loading="lazy"
                className="w-full aspect-[16/12] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-5 left-6 text-[10px] tracking-[0.3em] uppercase text-gold/90">
                {t.fleet.flagshipTag}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-2" style={{ fontWeight: 500 }}>
                {flagship.name}
              </h3>
              <p className="text-sm text-muted-foreground max-w-md leading-relaxed mb-4">{flagship.desc}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground border-t border-border/60 pt-4">
                <Users size={12} className="text-gold" />
                {format(t.fleet.upTo, { n: fleetPax[0] })}
              </div>
            </div>
          </div>

          {/* Side stack */}
          <div className="grid grid-rows-3 gap-5">
            {rest.map((v, i) => {
              const realIndex = i + 1;
              return (
                <div
                  key={v.name}
                  className="relative grid grid-cols-[40%_1fr] gap-0 overflow-hidden rounded-lg border border-border/60 bg-card group"
                >
                  <div className="overflow-hidden bg-secondary">
                    <img
                      src={fleetImages[realIndex]}
                      alt={v.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 flex flex-col justify-center">
                    <h3 className="font-display text-xl text-foreground mb-2" style={{ fontWeight: 500 }}>
                      {v.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{v.desc}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users size={12} className="text-gold" />
                      {format(t.fleet.upTo, { n: fleetPax[realIndex] })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Rates() {
  const t = useT();
  return (
    <section id="rates" className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <Eyebrow>{t.rates.eyebrow}</Eyebrow>
        <AccentH2
          template={t.rates.title}
          className="font-display text-4xl sm:text-5xl md:text-6xl text-center text-foreground"
        />
        <Dotline />
        <p className="text-center text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-14">
          {t.rates.subtitle}
        </p>

        <ul className="border-t border-b border-border/60">
          {t.rates.items.map((r) => (
            <li
              key={r.name}
              className="grid grid-cols-[1fr_auto] items-baseline gap-4 sm:gap-6 py-7 sm:py-8 border-b border-border/60 last:border-b-0 hover:bg-card/30 transition-colors px-3 -mx-3 rounded-sm"
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span
                  className="font-display text-xl sm:text-2xl lg:text-3xl italic text-foreground"
                  style={{ fontWeight: 500 }}
                >
                  {r.name}
                </span>
                {"sub" in r && r.sub && (
                  <span className="font-display text-base sm:text-lg italic text-muted-foreground">
                    {r.sub}
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1 text-gold whitespace-nowrap font-display">
                <span className="text-2xl sm:text-3xl lg:text-4xl" style={{ fontWeight: 500 }}>
                  {r.price}
                </span>
                {"unit" in r && r.unit && <span className="text-sm sm:text-base">{r.unit}</span>}
              </div>
            </li>
          ))}
        </ul>

        <p className="text-center text-xs sm:text-sm italic text-muted-foreground/70 mt-10 max-w-3xl mx-auto">
          {t.rates.disclaimer}
        </p>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border border-gold/50 text-gold font-medium px-7 py-3.5 rounded-md hover:bg-gold/10 transition-colors"
          >
            {t.rates.cta}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

const gallery = [galleryBmwWhite, gallery1, gallery3, gallerySkoda];

function Gallery() {
  const t = useT();
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <Eyebrow>{t.gallery.eyebrow}</Eyebrow>
        <AccentH2
          template={t.gallery.title}
          className="font-display text-4xl sm:text-5xl md:text-6xl text-center text-foreground"
        />
        <Dotline />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-12">
          {gallery.map((src, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-lg group ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <img
                src={src}
                alt={`${t.gallery.altPrefix} ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-background/0 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const industryIcons = [Hotel, Plane, Package, Landmark];

function TrustedBy() {
  const t = useT();
  return (
    <section className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <Eyebrow>{t.trustedBy.eyebrow}</Eyebrow>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-14 mt-20">
          {t.trustedBy.items.map((label, i) => {
            const Icon = industryIcons[i];
            return (
              <div
                key={label}
                className="flex flex-col items-center justify-center text-center gap-7 py-14 px-4 hover:bg-card/30 rounded-lg transition-colors"
              >
                <Icon className="text-gold" size={64} strokeWidth={1.3} />
                <span
                  className="font-display text-xl sm:text-2xl lg:text-[1.625rem] text-foreground/90 italic leading-tight"
                  style={{ fontWeight: 500 }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const t = useT();
  const { language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>
      <div className="max-w-5xl mx-auto px-6 relative">
        <Eyebrow>{t.quote.eyebrow}</Eyebrow>
        <AccentH2
          template={t.quote.title}
          className="font-display text-4xl sm:text-5xl md:text-6xl text-center text-foreground"
        />
        <Dotline />
        <p className="text-center text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-14">
          {t.quote.subtitle}
        </p>

        {submitted ? (
          <div className="bg-card/60 border border-gold/40 rounded-lg p-12 text-center card-shadow max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/15 border border-gold/40 mb-5">
              <Check className="text-gold" size={32} />
            </div>
            <h3 className="font-display text-2xl mb-2" style={{ fontWeight: 500 }}>
              {t.quote.receivedTitle}
            </h3>
            <p className="text-muted-foreground">{t.quote.receivedBody}</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 text-gold text-sm hover:underline"
            >
              {t.quote.sendAnother}
            </button>
          </div>
        ) : (
          <form
            key={language}
            onSubmit={handleSubmit}
            className="bg-card/40 border border-border/60 rounded-xl p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7"
          >
            <Field label={t.quote.fields.name} name="name" type="text" required />
            <Field label={t.quote.fields.email} name="email" type="email" required />
            <Field label={t.quote.fields.phone} name="phone" type="tel" required />
            <SelectField
              label={t.quote.fields.pax}
              name="pax"
              options={["1", "2", "3", "4", "5", "6", "7"]}
              required
            />
            <Field label={t.quote.fields.from} name="from" type="text" required />
            <Field label={t.quote.fields.to} name="to" type="text" required />
            <div className="sm:col-span-2">
              <Field
                label={t.quote.fields.date}
                name="date"
                type="text"
                inputMode="numeric"
                placeholder={t.quote.datePlaceholder}
                required
              />
            </div>
            <div className="sm:col-span-2 flex flex-col sm:flex-row items-center gap-6 mt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 bg-gradient-gold text-gold-foreground font-medium px-8 py-4 rounded-md gold-shadow hover:opacity-90 transition flex-1 sm:flex-initial sm:min-w-[280px]"
              >
                {t.quote.send}
                <ArrowRight size={18} />
              </button>
              <span className="text-xs sm:text-sm tracking-[0.15em] uppercase text-muted-foreground/80">
                {t.quote.orCall}{" "}
                <a href="tel:+381111234567" className="text-foreground hover:text-gold transition">
                  +381 11 123 4567
                </a>
              </span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function Field(
  props: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string },
) {
  const { label, name, ...rest } = props;
  return (
    <label className="block">
      <span className="block text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
        {label}
      </span>
      <input
        id={name}
        name={name}
        {...rest}
        className="w-full bg-transparent border-0 border-b border-border/80 rounded-none px-0 py-2 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold transition"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
        {label}
      </span>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue="1"
        className="w-full bg-transparent border-0 border-b border-border/80 rounded-none px-0 py-2 text-foreground focus:outline-none focus:border-gold transition appearance-none cursor-pointer"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a8985b' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 4px center",
          paddingRight: "20px",
        }}
      >
        {options.map((o) => (
          <option key={o} value={o} style={{ background: "var(--background)" }}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="bg-background border-t border-border/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-baseline gap-2.5 mb-5">
            <span
              className="text-3xl sm:text-4xl text-gold italic leading-none"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 400 }}
            >
              Klausa
            </span>
            <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/80 font-medium">
              Limo Service
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">{t.footer.tagline}</p>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-5">
            {t.footer.contact}
          </h4>
          <ul className="space-y-3 text-sm text-foreground/85">
            <li className="flex items-center gap-3">
              <Phone size={14} className="text-gold" />
              <a href="tel:+381111234567" className="hover:text-gold transition">
                +381 11 123 4567
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={14} className="text-gold" />
              <a href="mailto:klausa.limo@gmail.com" className="hover:text-gold transition">
                klausa.limo@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={14} className="text-gold" />
              {t.footer.location}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-5">
            {t.footer.follow}
          </h4>
          <div className="flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-md border border-border/80 flex items-center justify-center hover:border-gold hover:text-gold transition"
                aria-label={t.footer.socialAria}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <div>{t.footer.copyright}</div>
        <div>Belgrade · 44°51'N · 20°24'E</div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <WhyUs />
      <Services />
      <Fleet />
      <Rates />
      <Gallery />
      <TrustedBy />
      <QuoteForm />
      <Footer />
    </div>
  );
}
