"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight, Bike, CalendarClock, CheckCircle2, ClipboardCheck,
  Container, FileCheck2, Leaf, MapPin, MessageCircle, Package, PackageCheck, Phone, Plane,
  Route, ShieldCheck, Ship, Star, Timer, TrainFront, Truck, Warehouse,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrackingBox from "@/components/TrackingBox";
import QuoteModal from "@/components/QuoteModal";
import { COVERAGE, FLEET, NEWS, PHOTO, TESTIMONIALS } from "@/lib/data";

const QUICK_ACTIONS = [
  { icon: Truck, title: "Ship Now", text: "Book a pickup in under two minutes.", action: "quote" },
  { icon: FileCheck2, title: "Get a Quote", text: "Instant GH₵ estimate for any route.", action: "quote" },
  { icon: PackageCheck, title: "Track", text: "Live checkpoints on every shipment.", action: "track" },
  { icon: CalendarClock, title: "Schedule a Pickup", text: "Pick a day — we come to you.", action: "quote" },
] as const;

const SERVICES = [
  { icon: Truck, name: "Road Freight", text: "Accra → Kumasi in a day. Full-truck and shared loads, next possible business day.", meta: "From GH₵ 25 · Next day" },
  { icon: Plane, name: "Air Freight", text: "Kotoka (ACC) to the world in 2–5 days. Express documents and urgent cargo.", meta: "From GH₵ 120 · 2–5 days" },
  { icon: Ship, name: "Ocean / Sea Freight", text: "FCL & LCL through Tema port, cleared in-house. 18–32 days from China and Europe.", meta: "From GH₵ 940 · 18–32 days" },
  { icon: TrainFront, name: "Rail Freight", text: "Tema–Accra rail linehaul for heavy, regular loads — the low-carbon way to move bulk.", meta: "From GH₵ 45 · Scheduled" },
  { icon: Warehouse, name: "Warehousing & Storage", text: "12,000 m² across Accra and Tema. Pick, pack and dispatch under one roof.", meta: "From GH₵ 18 / pallet / day" },
  { icon: Bike, name: "Last-Mile / Courier Delivery", text: "Same-day in Accra, next-day nationwide. Proof of delivery on every drop.", meta: "From GH₵ 25 · Same-day" },
];

const STEPS = [
  { icon: FileCheck2, title: "1. Request a quote", text: "Tell us from, to, weight and service — get an instant GH₵ price." },
  { icon: Package, title: "2. Book", text: "Add sender and receiver, pick a pickup date, get your label." },
  { icon: Route, title: "3. Track", text: "Follow every checkpoint by SMS, email or right here on the site." },
  { icon: CheckCircle2, title: "4. Delivered", text: "Signed proof of delivery, and the receiver gets an SMS the moment it lands." },
];

const STATS = [
  { value: "98.2%", label: "On-time delivery" },
  { value: "1.2m+", label: "Parcels delivered" },
  { value: "9 yrs", label: "Moving Ghana" },
  { value: "16", label: "Cities & towns served" },
];

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-accent-text">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-[17px] leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}

export default function HomePage() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTrack = () => document.getElementById("tracking")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main id="main">
        {/* 3. HERO */}
        <section className="relative overflow-hidden bg-navy" aria-labelledby="hero-title">
          <div className="absolute inset-0" aria-hidden>
            <Image src={PHOTO(2199293, 2000)} alt="" fill priority className="object-cover opacity-45" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
            <div className="max-w-3xl">
              <p className="animate-fade-up d1 text-[13px] font-bold uppercase tracking-[0.16em] text-accent">
                Accra · Kumasi · Takoradi · Tema Port · Tamale
              </p>
              <h1 id="hero-title" className="hero-title animate-fade-up d2 mt-4 font-display font-extrabold text-white">
                Ghana moves<br />on Kyekye.
              </h1>
              <p className="animate-fade-up d3 mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                Road, air and ocean freight, warehousing and last-mile delivery —
                tracked at every checkpoint, from Tema port to Tamale.
              </p>
              <div className="animate-fade-up d4 mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => setQuoteOpen(true)} className="inline-flex items-center gap-2 rounded-[10px] bg-accent px-6 py-3.5 text-[15px] font-bold text-white shadow-lg transition hover:bg-accent-deep">
                  Get a Quote <ArrowRight size={18} aria-hidden />
                </button>
                <button type="button" onClick={goTrack} className="inline-flex items-center gap-2 rounded-[10px] border-2 border-white/40 px-6 py-3.5 text-[15px] font-bold text-white transition hover:border-white hover:bg-white/10">
                  Track a Shipment
                </button>
              </div>
            </div>

            {/* Tracking box in the hero */}
            <div className="mt-10 max-w-3xl rounded-2xl bg-white p-5 shadow-2xl animate-fade-up d5 sm:p-6">
              <TrackingBox />
            </div>
          </div>
        </section>

        {/* 4. QUICK ACTIONS */}
        <section className="mx-auto -mt-0 max-w-7xl px-4 py-12 sm:px-6" aria-label="Quick actions">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ACTIONS.map((a) => (
              <button
                key={a.title}
                type="button"
                onClick={() => (a.action === "quote" ? setQuoteOpen(true) : goTrack())}
                className="reveal group rounded-2xl border border-line bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-navy hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white transition group-hover:bg-accent">
                  <a.icon size={22} aria-hidden />
                </span>
                <span className="mt-3 block font-display text-lg font-bold text-navy">{a.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{a.text}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent-text">
                  {a.action === "quote" ? "Start now" : "Track now"} <ArrowRight size={15} aria-hidden className="transition group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 5. SERVICES */}
        <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6" aria-labelledby="services-title">
          <SectionHead eyebrow="What we move" title="Six ways to move your cargo" sub="One partner for the whole journey — quoted in GH₵, tracked at every step." />
          <div className="reveal relative mt-10 overflow-hidden rounded-2xl">
            <Image src={PHOTO(1427107, 1200)} alt="Aerial view of stacked shipping containers at a container terminal" width={1200} height={800} className="h-56 w-full object-cover" />
            <p className="absolute bottom-3 left-3 rounded-full bg-navy/90 px-3.5 py-1.5 text-[13px] font-bold text-white">Tema Port — our ocean gateway</p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <article key={s.name} className="reveal group rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-navy transition group-hover:bg-navy group-hover:text-white">
                  <s.icon size={24} aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">{s.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                <p className="mt-4 border-t border-line pt-3 text-sm font-bold text-accent-text">{s.meta}</p>
              </article>
            ))}
          </div>
          <p className="reveal mt-6 text-center text-[15px] text-muted">
            Also on every lane: <strong className="text-ink">Supply Chain &amp; Logistics Management</strong> and{" "}
            <strong className="text-ink">Customs Clearance</strong> (GRA / ICUMS, handled in-house at Tema and KIA) — ask our team when you get your quote.
          </p>
        </section>

        {/* 6. HOW IT WORKS / QUOTE FLOW */}
        <section id="shipping" className="mt-10 scroll-mt-24 bg-mist py-16" aria-labelledby="how-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead eyebrow="How it works" title="From quote to delivered in four steps" />
            <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <li key={s.title} className="reveal rounded-2xl bg-white p-6 shadow-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-deep">
                    <s.icon size={22} aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-center sm:flex-row sm:text-left">
              <p className="text-lg font-semibold text-white">
                Know your price before you book. <span className="text-white/70">Instant GH₵ estimate, no account needed.</span>
              </p>
              <button type="button" onClick={() => setQuoteOpen(true)} className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-accent px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-accent-deep">
                Get an instant quote <ArrowRight size={18} aria-hidden />
              </button>
            </div>
          </div>
        </section>

        {/* 7. COVERAGE */}
        <section id="coverage" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6" aria-labelledby="coverage-title">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="reveal lg:col-span-2">
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-accent-text">Coverage &amp; network</p>
              <h2 id="coverage-title" className="mt-2 font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl">Every region, one network</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">
                Five depots, daily linehaul on the Accra–Kumasi lane, and port-side
                clearance at Tema. If it&apos;s on the map below, we deliver there —
                and we tell you the day before it arrives.
              </p>
              <div className="relative mt-6 overflow-hidden rounded-2xl">
                <Image src={PHOTO(236705, 1200)} alt="Empty industrial warehouse hall at a Kyekye depot" width={1200} height={800} className="h-56 w-full object-cover" />
                <p className="absolute bottom-3 left-3 rounded-full bg-navy/90 px-3.5 py-1.5 text-[13px] font-bold text-white">Accra Hub, Dzorwulu — 12,000 m² under one roof</p>
              </div>
            </div>
            <ul className="space-y-3 lg:col-span-3">
              {COVERAGE.map((c) => (
                <li key={c.city} className="reveal flex items-start justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="mt-1 shrink-0 text-accent" aria-hidden />
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy">{c.city}</h3>
                      <p className="mt-0.5 text-[15px] text-muted">{c.detail}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-success-soft px-3 py-1 text-[13px] font-bold text-success">{c.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tracking portal anchor section */}
        <section id="tracking" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6" aria-labelledby="tracking-title">
          <div className="reveal rounded-3xl border border-line bg-mist p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white"><Timer size={22} aria-hidden /></span>
              <div>
                <h2 id="tracking-title" className="font-display text-2xl font-extrabold text-navy">Tracking portal</h2>
                <p className="text-[15px] text-muted">Live checkpoints, estimated delivery and proof of delivery — plus SMS &amp; email notifications.</p>
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <TrackingBox />
            </div>
          </div>
        </section>

        {/* 8. FLEET */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6" aria-labelledby="fleet-title">
          <SectionHead eyebrow="Our fleet" title="Trucks, vans and port muscle" sub="120+ vehicles and 12,000 m² of warehouse space, all under one tracking system." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FLEET.map((f) => (
              <figure key={f.name} className="reveal overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <Image src={PHOTO(f.photo, 1200)} alt={f.alt} width={1200} height={800} className="h-44 w-full object-cover" loading="lazy" />
                <figcaption className="p-4">
                  <h3 className="font-display text-base font-bold text-navy">{f.name}</h3>
                  <p className="mt-1 text-sm text-muted">{f.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 9. STATS */}
        <section className="bg-navy py-14" aria-label="Kyekye in numbers">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 text-center sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="reveal">
                <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">{s.value}</p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-white/70">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-7xl px-4 text-center text-[13px] text-white/50 sm:px-6">
            Sample figures shown for this demo — illustrative only, not audited results.
          </p>
        </section>

        {/* 10. TESTIMONIALS */}
        <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6" aria-labelledby="testimonials-title">
          <SectionHead eyebrow="Why businesses choose Kyekye" title="Trusted on the lanes that matter" sub="From cocoa traders in Kumasi to importers at Tema port — sample clients, sample words." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="reveal flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
                <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={17} fill="currentColor" aria-hidden />)}
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-5 border-t border-line pt-4">
                  <p className="font-bold text-navy">{t.name}</p>
                  <p className="text-sm text-muted">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border-t border-line pt-8 text-sm font-bold tracking-wide text-muted">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-success" aria-hidden /> Fully insured cargo</span>
            <span className="inline-flex items-center gap-2"><Container size={17} className="text-navy" aria-hidden /> GRA / ICUMS cleared in-house</span>
            <span className="inline-flex items-center gap-2"><PackageCheck size={17} className="text-accent" aria-hidden /> Proof of delivery on every drop</span>
          </div>
        </section>

        {/* Business solutions band */}
        <section id="business" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6" aria-labelledby="business-title">
          <div className="reveal grid overflow-hidden rounded-3xl bg-navy lg:grid-cols-2">
            <div className="p-8 sm:p-10">
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-accent">Business solutions</p>
              <h2 id="business-title" className="mt-2 font-display text-3xl font-extrabold leading-tight text-white">Ship every week? Open a business account.</h2>
              <ul className="mt-5 space-y-3 text-[15px] text-white/85">
                <li className="flex gap-2.5"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-accent" aria-hidden /> Monthly consolidated billing in GH₵ — no per-parcel payments</li>
                <li className="flex gap-2.5"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-accent" aria-hidden /> A named account manager and priority pickup slots</li>
                <li className="flex gap-2.5"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-accent" aria-hidden /> API + dashboard access: book, track and reconcile in your own system</li>
                <li className="flex gap-2.5"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-accent" aria-hidden /> Warehousing and fulfilment for e-commerce sellers</li>
              </ul>
              <a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-[10px] bg-accent px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-accent-deep">
                Talk to our business team <ArrowRight size={18} aria-hidden />
              </a>
            </div>
            <div className="relative grid min-h-64 grid-rows-2">
              <div className="relative">
                <Image src={PHOTO(4481259, 1200)} alt="Warehouse team checking stock on a pallet between storage racks" fill className="object-cover" loading="lazy" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="relative">
                <Image src={PHOTO(1797428, 1200)} alt="Warehouse aisle with two workers moving stock on a trolley" fill className="object-cover" loading="lazy" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>

        {/* 11. NEWS + SUSTAINABILITY */}
        <section id="news" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6" aria-labelledby="news-title">
          <SectionHead eyebrow="News & service updates" title="What's moving at Kyekye" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {NEWS.map((n) => (
              <article key={n.title} className="reveal rounded-2xl border border-line bg-white p-6 shadow-sm">
                <p className="flex items-center gap-2 text-[13px] font-bold"><span className="rounded-full bg-accent/10 px-2.5 py-1 text-accent-text">{n.tag}</span><span className="text-muted">{n.date}</span></p>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy">{n.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{n.body}</p>
              </article>
            ))}
          </div>
          <div className="reveal mt-6 flex flex-col items-start gap-4 rounded-2xl border border-success/25 bg-success-soft p-6 sm:flex-row sm:items-center">
            <Leaf size={28} className="shrink-0 text-success" aria-hidden />
            <p className="text-[15px] leading-relaxed text-ink">
              <strong>Sustainability:</strong> solar now powers 60% of our Tema warehouse, and our 2027 fleet plan
              puts 12 electric vans on Accra city routes first — cutting diesel miles where they matter most.
            </p>
          </div>
        </section>

        {/* 12. CTA BANNER */}
        <section className="relative overflow-hidden" aria-labelledby="cta-title">
          <Image src={PHOTO(3057960, 2000)} alt="" fill className="object-cover" loading="lazy" sizes="100vw" />
          <div className="absolute inset-0 bg-navy/80" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
            <h2 id="cta-title" className="reveal font-display text-3xl font-extrabold text-white sm:text-4xl">Ready to ship? Get a quote now.</h2>
            <p className="reveal mx-auto mt-3 max-w-xl text-lg text-white/85">
              Instant GH₵ estimate, pickup tomorrow, tracked all the way. Or call us — a human answers.
            </p>
            <div className="reveal mt-7 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={() => setQuoteOpen(true)} className="inline-flex items-center gap-2 rounded-[10px] bg-accent px-7 py-3.5 text-[15px] font-bold text-white transition hover:bg-accent-deep">
                Get a Quote <ArrowRight size={18} aria-hidden />
              </button>
              <a href="tel:+233302748100" className="inline-flex items-center gap-2 rounded-[10px] border-2 border-white/50 px-7 py-3.5 text-[15px] font-bold text-white transition hover:border-white">
                <Phone size={18} aria-hidden /> +233 30 274 8100
              </a>
              <a href="https://wa.me/233302748100?text=Hello%20Kyekye%20Logistics%2C%20I%20need%20a%20quote%20for%20a%20shipment." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-[10px] bg-whatsapp px-7 py-3.5 text-[15px] font-bold text-white transition hover:brightness-95">
                <MessageCircle size={18} aria-hidden /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {/* WhatsApp is a primary conversion channel in Ghana — sticky chat button. */}
      <a
        href="https://wa.me/233302748100?text=Hello%20Kyekye%20Logistics%2C%20I%20need%20a%20quote%20for%20a%20shipment."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Kyekye Logistics on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl transition hover:scale-105 hover:brightness-95 focus-visible:outline-3"
      >
        <MessageCircle size={28} aria-hidden />
      </a>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
