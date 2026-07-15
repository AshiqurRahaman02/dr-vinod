import { Fragment, useEffect, useRef, useState, type ComponentType } from "react";
import {
  Phone,
  MessageCircle,
  Calendar,
  MapPin,
  Clock,
  ChevronDown,
  Stethoscope,
  Activity,
  HeartPulse,
  ShieldCheck,
  Award,
  Users,
  Sparkles,
  Wind,
  Microscope,
  Syringe,
  Star,
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Instagram,
  Facebook,
} from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import {
  doctorContent as C,
  whatsappUrl,
  type GradientTitle as GradientTitleType,
  type IconName,
  type RichText as RichTextType,
} from "@/lib/doctor-content";

/* ---------------- Shared helpers ---------------- */

const iconMap: Record<IconName, ComponentType<{ className?: string }>> = {
  Award,
  Star,
  HeartPulse,
  Wind,
  Microscope,
  Activity,
  Syringe,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
  Linkedin,
  Instagram,
  Facebook,
};

function RichText({ spans }: { spans: RichTextType }) {
  return (
    <>
      {spans.map((s, i) =>
        s.strong ? (
          <strong key={i} className="text-foreground">
            {s.text}
          </strong>
        ) : (
          <Fragment key={i}>{s.text}</Fragment>
        ),
      )}
    </>
  );
}

function GradientHeading({ title, className }: { title: GradientTitleType; className?: string }) {
  return (
    <h2 className={className}>
      {title.lead}
      {title.highlight && <span className="gradient-text">{title.highlight}</span>}
      {title.tail}
    </h2>
  );
}

function SectionEyebrow({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary ${
        center ? "" : ""
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      {children}
    </div>
  );
}

/* ---------------- Header ---------------- */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/70 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl gradient-primary text-primary-foreground shadow-soft">
            <Stethoscope className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <div className="font-display text-[1.05rem] font-semibold text-foreground">
              {C.header.brandName}
            </div>
            <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {C.header.brandSubtitle}
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {C.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button
            onClick={() => (window.location.href = "#book")}
            className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:shadow-elevated hover:-translate-y-0.5"
          >
            <Calendar className="h-4 w-4" /> Book Appointment
          </button>
        </div>

        <button
          aria-label="Open menu"
          className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {C.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                {n.label}
              </a>
            ))}
            <button
              onClick={() => (window.location.href = "#book")}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <Calendar className="h-4 w-4" /> Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage: `url(${C.hero.heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_oklch(0.85_0.09_215/0.5),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_oklch(0.9_0.07_170/0.35),_transparent_60%)]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-32">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/70 px-4 py-1.5 text-xs font-medium text-primary shadow-soft backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            {C.hero.badge}
          </div>

          <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.2rem]">
            {C.hero.headline.lead}
            <br />
            <span className="gradient-text">{C.hero.headline.highlight}</span>
            <br />
            {C.hero.headline.tail}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            <RichText spans={C.hero.paragraph} />
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => (window.location.href = "#book")}
              className="group inline-flex items-center gap-2 rounded-full gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5"
            >
              <Calendar className="h-4 w-4" />
              {C.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-soft transition hover:-translate-y-0.5 hover:border-primary/30"
            >
              <MessageCircle className="h-4 w-4 text-support" />
              {C.hero.ctaSecondary}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {C.hero.badges.map((b) => {
              const Icon = iconMap[b.icon];
              return (
                <div
                  key={b.label}
                  className="flex items-center gap-2.5 rounded-2xl border border-border/70 bg-card/70 px-4 py-3 text-sm text-foreground shadow-soft backdrop-blur"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="font-medium">{b.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] gradient-accent opacity-40 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-elevated">
            <img
              src={C.hero.portrait.image}
              alt={C.hero.portrait.alt}
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-background/80 p-4 backdrop-blur-xl shadow-soft">
              <div className="font-display text-lg font-semibold text-foreground">
                {C.hero.portrait.name}
              </div>
              <div className="text-xs text-muted-foreground">{C.hero.portrait.credentials}</div>
            </div>
          </div>

          <div className="animate-float absolute -left-4 top-10 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-elevated sm:flex sm:items-center sm:gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-support/20 text-support-foreground">
              <Star className="h-4 w-4 fill-current text-support" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{C.hero.floatBadgePrimary.title}</div>
              <div className="text-[11px] text-muted-foreground">
                {C.hero.floatBadgePrimary.subtitle}
              </div>
            </div>
          </div>

          <div
            className="animate-float absolute -right-3 bottom-24 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-elevated sm:flex sm:items-center sm:gap-2.5"
            style={{ animationDelay: "1.5s" }}
          >
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <Stethoscope className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{C.hero.floatBadgeSecondary.title}</div>
              <div className="text-[11px] text-muted-foreground">
                {C.hero.floatBadgeSecondary.subtitle}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */
function useCountUp(target: number, active: boolean, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return n;
}

export function TrustStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:grid-cols-4 lg:gap-6">
          {C.stats.map((s) => (
            <StatCard key={s.label} {...s} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  value,
  suffix,
  label,
  active,
  divide,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
  divide?: number;
}) {
  const n = useCountUp(value, active);
  const display = divide ? (n / divide).toFixed(1) : n;
  return (
    <div className="text-center lg:text-left">
      <div className="font-display text-4xl font-semibold text-primary sm:text-5xl">
        {display}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="mt-2 text-sm font-medium text-muted-foreground">{label}</div>
    </div>
  );
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1 lg:sticky lg:top-28">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] gradient-accent opacity-30 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-border shadow-elevated">
            <img
              src={C.about.image}
              alt={C.about.imageAlt}
              width={1280}
              height={960}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden max-w-[260px] rounded-2xl border border-border bg-card p-4 shadow-elevated sm:block">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {C.about.badgeLabel}
            </div>
            <div className="mt-1 font-display text-base font-semibold text-foreground">
              {C.about.badgeName}
            </div>
            <div className="text-xs text-muted-foreground">{C.about.badgeMeta}</div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionEyebrow>{C.about.eyebrow}</SectionEyebrow>
          <GradientHeading
            title={C.about.title}
            className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          />
          <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">
            <RichText spans={C.about.paragraph} />
          </p>{" "}
          {/* Education timeline */}
          <div className="mt-10">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8292a1]">
              EDUCATION &amp; FELLOWSHIPS
            </div>
            <ol className="relative mt-6 space-y-6 border-l border-slate-200 pl-6">
              {C.about.education.map((e) => (
                <li key={e.title} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-300 bg-white" />
                  <div className="text-base font-bold text-[#0a2540]">{e.title}</div>
                  <div className="mt-1 text-sm text-[#4a5568]">{e.sub}</div>
                </li>
              ))}
            </ol>
          </div>
          {/* Previously associated */}
          <div className="mt-12">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8292a1]">
              PREVIOUSLY ASSOCIATED WITH
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {C.about.previous.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-[#4a5568] shadow-sm"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-primary/15 bg-primary-soft/50 p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {C.about.specialInterestLabel}
            </div>
            <div className="mt-2 text-sm leading-relaxed text-foreground">
              {C.about.specialInterestText}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
export function Services() {
  return (
    <section id="services" className="relative gradient-soft py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow center>{C.services.eyebrow}</SectionEyebrow>
          <GradientHeading
            title={C.services.title}
            className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          />
          <p className="mt-4 text-muted-foreground">{C.services.subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {C.services.items.map((s) => {
            const Icon = iconMap[s.icon];
            return (
              <div
                key={s.title}
                className="group rounded-2xl border border-border bg-card p-6 shadow-soft hover-lift"
              >
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl gradient-primary text-primary-foreground shadow-soft transition group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Clinic Section ---------------- */
export function ClinicSection() {
  return (
    <section id="clinic" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow center>{C.clinic.eyebrow}</SectionEyebrow>
          <GradientHeading
            title={C.clinic.title}
            className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          />
          <p className="mt-4 text-muted-foreground">{C.clinic.subtitle}</p>
        </div>

        {/* Featured clinic card */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-card shadow-elevated">
            <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-support/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-support-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-support" /> {C.clinic.ownClinicBadge}
            </div>
            <div className="p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-primary text-primary-foreground shadow-soft">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-foreground">
                    {C.clinic.cardName}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {C.clinic.cardTagline}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-support/25 bg-support/10 px-4 py-3">
                <div className="flex items-center gap-1 text-support">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <div className="text-sm font-semibold text-foreground">
                  {C.clinic.rating} ·{" "}
                  <span className="text-muted-foreground font-medium">{C.clinic.reviewsText}</span>
                </div>
                <a
                  href={C.contact.googleListing}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  View on Google <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="text-sm text-foreground">
                    <div className="font-semibold">Address</div>
                    <div className="text-muted-foreground">
                      {C.clinic.addressLines.map((line, i) => (
                        <Fragment key={i}>
                          {i > 0 && <br />}
                          {line}
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="text-sm text-foreground">
                    <div className="font-semibold">Clinic Phone</div>
                    <a
                      href={`tel:${C.contact.phoneTel}`}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {C.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="w-full text-sm text-foreground">
                    <div className="font-semibold">OPD Hours</div>
                    <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-muted-foreground sm:grid-cols-2">
                      {C.clinic.hours.map(([d, h]) => (
                        <div
                          key={d}
                          className="flex items-center justify-between border-b border-dashed border-border py-1 last:border-0"
                        >
                          <span>{d}</span>
                          <span className="font-medium text-foreground">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => (window.location.href = "#book")}
                  className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
                >
                  <Calendar className="h-4 w-4" /> {C.clinic.bookButtonLabel}
                </button>
                <a
                  href={`tel:${C.contact.phoneTel}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground"
                >
                  <Phone className="h-4 w-4 text-primary" /> Call Clinic
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-border shadow-elevated">
            <iframe
              src={C.clinic.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: "0" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        {/* Secondary — hospital */}
        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {C.clinic.hospitalLabel}
                </div>
                <div className="font-display text-xl font-semibold text-foreground">
                  {C.clinic.hospitalName}
                </div>
                <div className="text-sm text-muted-foreground">{C.clinic.hospitalAddress}</div>
              </div>
            </div>
            <a
              href={C.contact.hospitalProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-primary hover:border-primary/30"
            >
              {C.clinic.hospitalProfileLabel} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Choose ---------------- */
export function WhyChoose() {
  return (
    <section className="relative gradient-soft py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionEyebrow>{C.whyChoose.eyebrow}</SectionEyebrow>
            <GradientHeading
              title={C.whyChoose.title}
              className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
            />
            <p className="mt-5 text-muted-foreground">{C.whyChoose.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {C.whyChoose.items.map((w) => {
              const Icon = iconMap[w.icon];
              return (
                <div
                  key={w.title}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft hover-lift"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/25 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-foreground">{w.title}</div>
                    <div className="text-xs leading-relaxed text-muted-foreground">{w.desc}</div>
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

/* ---------------- Journey ---------------- */
export function Journey() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow center>{C.journey.eyebrow}</SectionEyebrow>
          <GradientHeading
            title={C.journey.title}
            className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {C.journey.steps.map((s, i) => (
            <div
              key={s.n}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-soft hover-lift"
            >
              <div className="font-display text-3xl font-semibold text-primary/25">{s.n}</div>
              <div className="mt-3 font-display text-lg font-semibold text-foreground">
                {s.title}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.desc}</div>
              {i < C.journey.steps.length - 1 && (
                <div className="pointer-events-none absolute right-4 top-6 hidden text-primary/20 lg:block">
                  <ArrowRight className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>{C.testimonials.eyebrow}</SectionEyebrow>
            <GradientHeading
              title={C.testimonials.title}
              className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
            />
            <p className="mt-3 text-sm text-muted-foreground">{C.testimonials.subtitle}</p>
          </div>
          <a
            href={C.contact.googleListing}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary hover:border-primary/30"
          >
            {C.testimonials.viewAllLabel} <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {C.testimonials.reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft hover-lift"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-support">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    r.source === "Google"
                      ? "bg-primary/10 text-primary"
                      : "bg-support/15 text-support-foreground"
                  }`}
                >
                  {r.source}
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-foreground">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-sm text-primary-foreground font-semibold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{r.name}</div>
                  <div className="text-xs text-muted-foreground">Verified patient</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */
export function Gallery() {
  return (
    <section className="relative gradient-soft py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow center>{C.gallery.eyebrow}</SectionEyebrow>

          <GradientHeading
            title={C.gallery.title}
            className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          />
        </div>

        <div
          className="
            mt-12
            grid
            grid-cols-2
            gap-3
            lg:grid-cols-4
            lg:auto-rows-[300px]
          "
        >
          {C.gallery.items.map((it, i) => (
            <div
              key={i}
              className={`
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-border
                shadow-soft
                ${it.cls}
              `}
            >
              {it.type === "video" ? (
                <video
                  src={it.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              ) : (
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                <div className="text-xs font-medium text-primary-foreground">{it.alt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <SectionEyebrow center>{C.faq.eyebrow}</SectionEyebrow>
          <GradientHeading
            title={C.faq.title}
            className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          />
        </div>

        <div className="mt-12 space-y-3">
          {C.faq.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-foreground sm:text-lg">
                    {f.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Booking Section ---------------- */
export function BookingSection() {
  return (
    <section id="book" className="relative gradient-soft py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="flex flex-col">
            <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#0a1e36] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
              {C.bookingSection.badge}
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
              {C.bookingSection.titleLines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </h2>
            <div className="mt-4 h-[3px] w-12 rounded-full bg-blue-500" />
            <p className="mt-6 max-w-md text-muted-foreground">
              <RichText spans={C.bookingSection.paragraph} />
            </p>

            <div className="mt-auto">
              <div className="mt-10 rounded-3xl bg-[#0a1e36] p-6 text-white shadow-elevated sm:p-7">
                <div className="text-sm font-bold">{C.bookingSection.supportTitle}</div>
                <p className="mt-2 text-sm text-slate-200">{C.bookingSection.supportText}</p>
                <a
                  href={`tel:${C.contact.phoneTel}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0a1e36] hover:bg-slate-100 transition shadow-sm"
                >
                  <Phone className="h-4 w-4 text-[#0a1e36]" />{" "}
                  {C.bookingSection.supportButtonPrefix}
                  {C.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
          {/* Right column — form */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-elevated sm:p-8">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.9fr_1fr]">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0a1e36] text-white shadow-soft">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div className="font-display text-xl font-bold text-[#0a1e36]">
              {C.footer.brandName}
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            {C.footer.description}
          </p>
          {C.footer.socialLinks.length > 0 && (
            <div className="mt-6 flex gap-3">
              {C.footer.socialLinks.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            QUICK LINKS
          </div>
          <ul className="mt-5 space-y-3 text-[0.95rem] text-foreground">
            {C.footer.quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={C.contact.hospitalProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                {C.footer.hospitalProfileLabel} <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </div>

        {/* Clinic Hours */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            CLINIC HOURS
          </div>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{C.footer.hoursWeekdayLabel}</span>
              <span className="font-bold text-[#0a1e36]">{C.footer.hoursWeekdayValue}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{C.footer.hoursSundayLabel}</span>
              <span className="font-bold text-[#0a1e36]">{C.footer.hoursSundayValue}</span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-blue-50/50 p-5 border border-blue-100/30">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
              {C.footer.emergencyLabel}
            </div>
            <a
              href={`tel:${C.contact.emergencyDisplay}`}
              className="mt-2 block font-display text-2xl font-bold text-[#0a1e36] tracking-wide hover:text-blue-600 transition"
            >
              {C.contact.emergencyDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:px-8">
          <div>
            © {new Date().getFullYear()} {C.footer.brandName}. All rights reserved.
          </div>
          {C.footer.registration && <div>{C.footer.registration}</div>}
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Floating Buttons ---------------- */
export function FloatingActions() {
  const [showTip, setShowTip] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShowTip(true), 800);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        {/* Phone button on mobile */}
        <a
          href={`tel:${C.contact.phoneTel}`}
          aria-label="Call clinic"
          className="grid h-12 w-12 place-items-center rounded-full bg-[#0a1e36] text-[#ffffff] shadow-elevated sm:hidden"
        >
          <Phone className="h-5 w-5" />
        </a>

        {/* WhatsApp + Speech bubble layout row */}
        <div className="flex items-center gap-3">
          {/* Speech-bubble caption */}
          <div
            className={`relative rounded-full bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0a1e36] shadow-elevated border border-slate-100 transition-all duration-500 whitespace-nowrap ${
              showTip ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            }`}
          >
            <span className="mr-2 inline-flex h-2 w-2 rounded-full bg-[#09d261] align-middle animate-pulse" />
            {C.floating.supportLabel}
            <span
              aria-hidden
              className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 bg-white border-r border-t border-slate-100"
            />
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="animate-pulse-ring grid h-14 w-14 place-items-center rounded-full text-white shadow-elevated transition hover:scale-105"
            style={{ backgroundColor: "#09d261" }}
          >
            <MessageCircle className="h-6 w-6" />
          </a>
        </div>
      </div>
    </div>
  );
}
