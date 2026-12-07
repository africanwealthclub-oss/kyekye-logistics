"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, LogOut, Package, Plus } from "lucide-react";
import Logo from "@/components/Logo";
import TrackingBox, { TrackingResult } from "@/components/TrackingBox";
import QuoteModal from "@/components/QuoteModal";
import { DEMO_EMAIL, DEMO_PASSWORD, ghs, loadBookings, lookupTracking, SHIPMENTS, type Booking } from "@/lib/data";

const SKIP_LINK = "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy";

export default function CustomerPage() {
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [authed, setAuthed] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [notify, setNotify] = useState(true);

  useEffect(() => { if (authed) setBookings(loadBookings()); }, [authed, quoteOpen]);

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
            <h1 className="mt-4 font-display text-2xl font-extrabold text-navy">Customer sign in</h1>
            <p className="mt-1.5 text-[15px] text-muted">Track your parcels, see your bookings and book a new pickup. Sample demo — use the demo login below.</p>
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
                <label htmlFor="cust-email" className="mb-1.5 block text-sm font-bold text-ink">Email</label>
                <input id="cust-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[10px] border border-line bg-mist px-4 py-3 text-[15px] focus:border-navy focus:bg-white focus:outline-none" />
              </div>
              <div>
                <label htmlFor="cust-password" className="mb-1.5 block text-sm font-bold text-ink">Password</label>
                <input id="cust-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-[10px] border border-line bg-mist px-4 py-3 text-[15px] focus:border-navy focus:bg-white focus:outline-none" />
              </div>
              {loginError && <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-sm font-semibold text-danger">{loginError}</p>}
              <button type="submit" className="w-full rounded-[10px] bg-navy px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-navy-soft">Sign in</button>
            </form>
            <p className="mt-4 text-center text-[13px] text-muted">SAMPLE DEMO — fictional company, sample data only.</p>
          </div>
        </main>
      </div>
    );
  }

  const sample = SHIPMENTS[0];
  return (
    <div className="min-h-screen bg-mist">
      <a href="#main" className={SKIP_LINK}>Skip to main content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" aria-label="Kyekye Logistics — home"><Logo dark /></Link>
          <p className="hidden text-sm font-semibold text-muted sm:block">My shipments <span className="rounded-full bg-warning-soft px-2 py-0.5 text-xs font-bold text-warning">SAMPLE DEMO</span></p>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setQuoteOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white">
              <Plus size={16} aria-hidden /> Book a shipment
            </button>
            <button type="button" onClick={() => setAuthed(false)} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3.5 py-2.5 text-sm font-bold text-ink hover:border-navy">
              <LogOut size={16} aria-hidden /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-navy">Welcome back, Adwoa</h1>
        <p className="mt-1 text-[15px] text-muted">Demo customer account · {DEMO_EMAIL}</p>

        <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
          <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} className="h-5 w-5 accent-navy" />
          <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
            <Bell size={17} className="text-navy" aria-hidden /> SMS &amp; email notifications on every checkpoint
          </span>
        </label>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm" aria-labelledby="active-title">
          <h2 id="active-title" className="font-display text-lg font-bold text-navy">Your active shipment</h2>
          <TrackingResult shipment={sample} />
        </section>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm" aria-labelledby="bookings-title">
          <h2 id="bookings-title" className="font-display text-lg font-bold text-navy">Your bookings</h2>
          {bookings.length === 0 ? (
            <p className="mt-3 flex items-start gap-2 text-[15px] text-muted">
              <Package size={18} className="mt-0.5 shrink-0" aria-hidden />
              No bookings yet in this browser. Book a shipment with the quote flow and it will appear here — and in the admin dashboard.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {bookings.map((b) => (
                <li key={b.number} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4">
                  <div>
                    <p className="font-bold text-navy">{b.number}</p>
                    <p className="text-sm text-muted">{b.from} → {b.to} · {b.service} · {b.kg} kg · Pickup {b.pickupDate}</p>
                    <p className="text-sm text-muted">{b.sender} → {b.receiver}</p>
                  </div>
                  <p className="font-display text-lg font-extrabold text-navy">{ghs(b.price)}</p>
                </li>
              ))}
            </ul>
          )}
          <button type="button" onClick={() => setQuoteOpen(true)} className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-accent px-6 py-3 text-[15px] font-bold text-white transition hover:bg-accent-deep">
            <Plus size={18} aria-hidden /> Book another shipment
          </button>
        </section>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm" aria-labelledby="track-any-title">
          <h2 id="track-any-title" className="font-display text-lg font-bold text-navy">Track any shipment</h2>
          <div className="mt-4"><TrackingBox /></div>
          <p className="mt-3 text-sm text-muted">
            Sample numbers you can try: {SHIPMENTS.map((s) => s.number).join(" · ")}. The first one is out for delivery in Kumasi.
          </p>
        </section>
      </main>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
