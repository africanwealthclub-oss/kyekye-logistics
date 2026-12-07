"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Boxes, CheckCircle2, Clock3, Inbox, LogOut, PackageSearch,
  Search, TrendingUp, Truck, Wallet,
} from "lucide-react";
import Logo from "@/components/Logo";
import QuoteModal from "@/components/QuoteModal";
import {
  DEMO_EMAIL, DEMO_PASSWORD, ghs, loadBookings, SHIPMENTS, WEEKLY_SHIPMENTS,
  type Shipment,
} from "@/lib/data";

type Row = {
  number: string;
  route: string;
  service: string;
  stage: string;
  price: number;
  source: "sample" | "booked";
};

function toRow(s: Shipment): Row {
  return { number: s.number, route: `${s.origin} → ${s.destination}`, service: s.service, stage: s.stage, price: s.priceGhs, source: "sample" };
}

const STAGE_STYLE: Record<string, string> = {
  "Delivered": "bg-success-soft text-success",
  "Out for delivery": "bg-warning-soft text-warning",
  "In transit": "bg-info-soft text-navy",
  "Picked up": "bg-mist text-muted",
  "Booked": "bg-mist text-muted",
};

const SKIP_LINK = "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy";

export default function AdminPage() {
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [authed, setAuthed] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [bookings, setBookings] = useState<Row[]>([]);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    if (authed) {
      setBookings(loadBookings().map((b) => ({
        number: b.number, route: `${b.from} → ${b.to}`, service: b.service,
        stage: "Booked", price: b.price, source: "booked" as const,
      })));
    }
  }, [authed, quoteOpen]);

  const rows = useMemo(() => {
    const all: Row[] = [...bookings, ...SHIPMENTS.map(toRow)];
    return all.filter((r) => {
      if (filter !== "All" && r.stage !== filter) return false;
      if (query && !r.number.toLowerCase().includes(query.toLowerCase()) && !r.route.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [bookings, filter, query]);

  const maxDay = Math.max(...WEEKLY_SHIPMENTS.map((d) => d.n));
  const kpis = [
    { icon: Boxes, label: "Shipments today", value: "1,284", delta: "+8.1% vs yesterday" },
    { icon: CheckCircle2, label: "On-time delivery", value: "98.2%", delta: "Target 97% — beating it" },
    { icon: Truck, label: "In transit now", value: "342", delta: "18 on the Accra–Kumasi lane" },
    { icon: Wallet, label: "Revenue this week", value: "GH₵ 486,200", delta: "+12.4% vs last week" },
  ];

  if (!authed) {
    return (
      <div className="min-h-screen bg-mist">
        {/* Skip link on the login-gate view (follow-up from the last round,
            closed in this rebuild — the gate previously had no skip link). */}
        <a href="#main" className={SKIP_LINK}>Skip to sign in</a>
        <main id="main" className="flex min-h-screen items-center justify-center px-4 py-10">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-lg">
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:underline">
              <ArrowLeft size={16} aria-hidden /> Back to site
            </Link>
            <div className="mt-5"><Logo dark /></div>
            <h1 className="mt-4 font-display text-2xl font-extrabold text-navy">Staff sign in — Admin demo</h1>
            <p className="mt-1.5 text-[15px] text-muted">Operations dashboard for Kyekye staff. Sample demo — use the demo login below.</p>
            <div className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm">
              <p><strong>Demo login:</strong> {DEMO_EMAIL}</p>
              <p><strong>Password:</strong> {DEMO_PASSWORD}</p>
            </div>
            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) { setAuthed(true); setLoginError(""); }
                else setLoginError("That login doesn't match the demo account. Use the demo login shown above.");
              }}
            >
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-sm font-bold text-ink">Email</label>
                <input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[10px] border border-line bg-mist px-4 py-3 text-[15px] focus:border-navy focus:bg-white focus:outline-none" />
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-sm font-bold text-ink">Password</label>
                <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-[10px] border border-line bg-mist px-4 py-3 text-[15px] focus:border-navy focus:bg-white focus:outline-none" />
              </div>
              {loginError && <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-sm font-semibold text-danger">{loginError}</p>}
              <button type="submit" className="w-full rounded-[10px] bg-navy px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-navy-soft">Sign in to dashboard</button>
            </form>
            <p className="mt-4 text-center text-[13px] text-muted">SAMPLE DEMO — fictional company, sample data only.</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mist">
      <a href="#main" className={SKIP_LINK}>Skip to main content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" aria-label="Kyekye Logistics — home"><Logo dark /></Link>
          <p className="hidden text-sm font-semibold text-muted sm:block">Operations dashboard <span className="rounded-full bg-warning-soft px-2 py-0.5 text-xs font-bold text-warning">SAMPLE DEMO</span></p>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setQuoteOpen(true)} className="rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white">New booking</button>
            <button type="button" onClick={() => setAuthed(false)} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3.5 py-2.5 text-sm font-bold text-ink hover:border-navy">
              <LogOut size={16} aria-hidden /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-navy">Good morning, Operations</h1>
        <p className="mt-1 text-[15px] text-muted">Mon 7 Dec 2026 · 1,284 shipments moving today across 5 depots.</p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <article key={k.label} className="rounded-2xl bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-navy"><k.icon size={20} aria-hidden /></span>
              <p className="mt-3 text-sm font-semibold text-muted">{k.label}</p>
              <p className="tnum font-display text-3xl font-extrabold text-navy">{k.value}</p>
              <p className="mt-1 flex items-center gap-1 text-[13px] font-semibold text-success"><TrendingUp size={14} aria-hidden /> {k.delta}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <section className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2" aria-labelledby="chart-title">
            <h2 id="chart-title" className="font-display text-lg font-bold text-navy">Shipments this week — Friday is the peak day</h2>
            <p className="text-sm text-muted">Parcels handled per day · 6,704 total · sample figures</p>
            <div className="mt-5 flex h-44 items-end gap-3" role="img" aria-label="Bar chart of shipments per day: Monday 1180, Tuesday 1240, Wednesday 1310, Thursday 1284, Friday 1420, Saturday 860, Sunday 410.">
              {WEEKLY_SHIPMENTS.map((d) => (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                  <span className="tnum text-xs font-bold text-navy">{d.n.toLocaleString()}</span>
                  <div className="w-full rounded-t-lg bg-navy transition hover:bg-accent" style={{ height: `${(d.n / maxDay) * 120}px` }} />
                  <span className="text-xs font-semibold text-muted">{d.day}</span>
                </div>
              ))}
            </div>
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer font-bold text-navy hover:underline">View as table</summary>
              <table className="mt-3 w-full text-left">
                <thead><tr className="border-b border-line text-muted"><th scope="col" className="py-1.5 pr-4">Day</th><th scope="col" className="py-1.5 text-right">Shipments</th></tr></thead>
                <tbody>
                  {WEEKLY_SHIPMENTS.map((d) => (
                    <tr key={d.day} className="border-b border-line/60 last:border-0"><td className="py-1.5 pr-4">{d.day}</td><td className="tnum py-1.5 text-right font-semibold">{d.n.toLocaleString()}</td></tr>
                  ))}
                </tbody>
              </table>
            </details>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-3" aria-labelledby="alerts-title">
            <h2 id="alerts-title" className="font-display text-lg font-bold text-navy">Needs attention</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li className="flex gap-3 rounded-xl bg-warning-soft/60 px-4 py-3"><Clock3 size={19} className="mt-0.5 shrink-0 text-warning" aria-hidden /><span><strong>2 shipments</strong> held at Tema customs — ICUMS docs requested. Clear by 2 pm to keep the Takoradi linehaul.</span></li>
              <li className="flex gap-3 rounded-xl bg-mist px-4 py-3"><Inbox size={19} className="mt-0.5 shrink-0 text-navy" aria-hidden /><span><strong>14 pickups</strong> scheduled for tomorrow in Accra — 3 vans still unassigned.</span></li>
              <li className="flex gap-3 rounded-xl bg-mist px-4 py-3"><PackageSearch size={19} className="mt-0.5 shrink-0 text-navy" aria-hidden /><span><strong>KYK-GH-784512</strong> is out for delivery in Kumasi — receiver SMS confirmed.</span></li>
            </ul>
          </section>
        </div>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm" aria-labelledby="table-title">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="table-title" className="font-display text-lg font-bold text-navy">Shipments</h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const header = "Tracking,Route,Service,Status,Price (GHS)";
                  const lines = rows.map((r) => [r.number, `"${r.route}"`, r.service, r.stage, r.price].join(","));
                  const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(blob);
                  a.download = "kyekye-shipments.csv";
                  a.click();
                  URL.revokeObjectURL(a.href);
                }}
                className="rounded-lg border border-line px-3.5 py-2.5 text-sm font-bold text-ink hover:border-navy"
              >
                Export CSV
              </button>
              <label htmlFor="admin-search" className="sr-only">Search shipments</label>
              <div className="relative">
                <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
                <input id="admin-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search number or route" className="w-64 rounded-lg border border-line bg-mist py-2.5 pl-9 pr-3 text-sm focus:border-navy focus:bg-white focus:outline-none" />
              </div>
              <label htmlFor="admin-filter" className="sr-only">Filter by status</label>
              <select id="admin-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-line bg-mist px-3 py-2.5 text-sm font-semibold focus:border-navy focus:outline-none">
                {["All", "Picked up", "In transit", "Out for delivery", "Delivered", "Booked"].map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-line text-[13px] uppercase tracking-wide text-muted">
                  <th scope="col" className="pb-3 pr-4 font-bold">Tracking</th>
                  <th scope="col" className="pb-3 pr-4 font-bold">Route</th>
                  <th scope="col" className="pb-3 pr-4 font-bold">Service</th>
                  <th scope="col" className="pb-3 pr-4 font-bold">Status</th>
                  <th scope="col" className="pb-3 text-right font-bold">Price</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.number} className="border-b border-line/70 last:border-0">
                    <td className="py-3.5 pr-4 font-bold text-navy">{r.number}{r.source === "booked" && <span className="ml-2 rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-bold text-accent-text">NEW BOOKING</span>}</td>
                    <td className="py-3.5 pr-4">{r.route}</td>
                    <td className="py-3.5 pr-4 text-muted">{r.service}</td>
                    <td className="py-3.5 pr-4"><span className={`rounded-full px-2.5 py-1 text-[13px] font-bold ${STAGE_STYLE[r.stage] ?? "bg-mist text-muted"}`}>{r.stage}</span></td>
                    <td className="tnum py-3.5 text-right font-semibold">{ghs(r.price)}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr><td colSpan={5} className="py-8 text-center text-muted">No shipments match that search.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[13px] text-muted">Showing {rows.length} shipment(s). Bookings made in the demo quote flow appear here instantly (stored in this browser only).</p>
        </section>
      </main>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
