"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Copy, MapPin, Package, Truck, Wallet, X } from "lucide-react";
import { CITIES, ghs, normalizeGhanaMobile, quoteOptions, saveBooking, SERVICES, type QuoteOption, type ServiceId } from "@/lib/data";

const inputCls = "w-full rounded-[10px] border border-line bg-mist px-4 py-3 text-[15px] text-ink focus:border-navy focus:bg-white focus:outline-none";
const labelCls = "mb-1.5 block text-sm font-bold text-ink";

const PAY_METHODS = ["MTN MoMo", "Bank transfer", "Pay on pickup"] as const;

function genTracking(): string {
  const n = 784600 + Math.floor(Math.random() * 350);
  return `KYK-GH-${n}`;
}

function focusableIn(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
}

export default function QuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [from, setFrom] = useState("Accra");
  const [to, setTo] = useState("Kumasi");
  const [kg, setKg] = useState(12);
  const [service, setService] = useState<ServiceId>("road");
  const [options, setOptions] = useState<QuoteOption[]>([]);
  const [picked, setPicked] = useState<QuoteOption | null>(null);
  const [sender, setSender] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [receiver, setReceiver] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("2026-12-08");
  const [payMethod, setPayMethod] = useState<string>(PAY_METHODS[0]);
  const [momoNumber, setMomoNumber] = useState("");
  const [momoError, setMomoError] = useState("");
  const [tracking, setTracking] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  /* Focus trap + focus return (follow-up from the last round, closed here):
     remember the element that opened the dialog, trap Tab inside it, and
     give focus back to the opener when it closes. */
  const triggerRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (!dialog) return;
    document.body.style.overflow = "hidden";
    focusableIn(dialog)[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const els = focusableIn(dialog);
      if (els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus?.();
    };
  }, [open]);

  /* When the step changes, move focus to the step heading so screen-reader
     users hear the new step instead of staying on a vanished button. */
  const goStep = (n: number) => {
    setStep(n);
    setError("");
    requestAnimationFrame(() => titleRef.current?.focus());
  };

  if (!open) return null;

  const seePrices = () => {
    if (from === to) { setError("Origin and destination can't be the same city."); return; }
    if (!kg || kg <= 0) { setError("Enter a parcel weight above 0 kg."); return; }
    setError("");
    setOptions(quoteOptions(from, to, kg, service));
    goStep(2);
  };

  const book = () => {
    if (!sender.trim() || !receiver.trim()) { setError("Add both the sender and receiver names."); return; }
    if (!pickupDate) { setError("Pick a pickup date."); return; }
    /* K2: MTN MoMo needs a number before booking — demo only, nothing is
       actually charged. Validate it looks like a Ghana mobile number. */
    let momo: string | undefined;
    if (payMethod === "MTN MoMo") {
      momo = normalizeGhanaMobile(momoNumber) ?? undefined;
      if (!momo) {
        setMomoError("Enter a valid Ghana MTN MoMo number — 10 digits starting 02 or 05, e.g. 024 123 4567.");
        return;
      }
      setMomoError("");
    }
    setError("");
    const num = genTracking();
    setTracking(num);
    saveBooking({
      number: num, from, to,
      service: SERVICES.find((s) => s.id === service)?.name ?? "Road Freight",
      kg, price: picked?.price ?? 0, sender: sender.trim(), receiver: receiver.trim(),
      pickupDate, createdAt: new Date().toISOString(), momoNumber: momo,
    });
    goStep(4);
  };

  const reset = () => { setStep(1); setPicked(null); setTracking(""); setError(""); setCopied(false); setMomoNumber(""); setMomoError(""); };

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-4" role="presentation">
      <button aria-label="Close quote dialog" onClick={onClose} className="absolute inset-0 cursor-default bg-navy-deep/70 backdrop-blur-[2px] animate-fade-in" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        className="relative max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl animate-pop-in sm:rounded-3xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent-text">Get a quote — instant estimate</p>
            <h2 id="quote-title" ref={titleRef} tabIndex={-1} className="mt-1 font-display text-2xl font-extrabold text-navy focus:outline-none">
              {step === 4 ? "Shipment booked!" : step === 3 ? "Pickup & delivery details" : step === 2 ? "Choose your price" : "Where is it going?"}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-muted hover:bg-mist hover:text-ink">
            <X size={22} aria-hidden />
          </button>
        </div>

        {step < 4 && (
          <ol className="mt-4 flex gap-2 text-xs font-bold" aria-label="Quote progress">
            {["Route", "Price", "Details"].map((s, i) => (
              <li key={s} className={`flex-1 rounded-full px-3 py-1.5 text-center ${step === i + 1 ? "bg-navy text-white" : step > i + 1 ? "bg-success-soft text-success" : "bg-mist text-muted"}`}>
                {i + 1}. {s}
              </li>
            ))}
          </ol>
        )}

        {error && <p role="alert" className="mt-4 rounded-xl bg-danger-soft px-4 py-3 text-sm font-semibold text-danger">{error}</p>}

        {step === 1 && (
          <div className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="q-from" className={labelCls}><MapPin size={14} className="mr-1 inline" aria-hidden /> From</label>
                <select id="q-from" value={from} onChange={(e) => setFrom(e.target.value)} className={inputCls}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="q-to" className={labelCls}><MapPin size={14} className="mr-1 inline" aria-hidden /> To</label>
                <select id="q-to" value={to} onChange={(e) => setTo(e.target.value)} className={inputCls}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="q-kg" className={labelCls}><Package size={14} className="mr-1 inline" aria-hidden /> Parcel weight (kg)</label>
              <input id="q-kg" type="number" min={0.5} step={0.5} value={kg} onChange={(e) => setKg(Number(e.target.value))} className={inputCls} />
            </div>
            <fieldset>
              <legend className={labelCls}><Truck size={14} className="mr-1 inline" aria-hidden /> Service</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {SERVICES.map((s) => (
                  <label key={s.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3.5 transition ${service === s.id ? "border-navy bg-mist" : "border-line hover:border-navy/40"}`}>
                    <input type="radio" name="service" value={s.id} checked={service === s.id} onChange={() => setService(s.id)} className="mt-1 accent-navy" />
                    <span>
                      <span className="block text-[15px] font-bold text-ink">{s.name}</span>
                      <span className="block text-[13px] text-muted">{s.transit}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="button" onClick={seePrices} className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-navy px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-navy-soft">
              See prices in GH₵ <ArrowRight size={18} aria-hidden />
            </button>
            <p className="text-center text-[13px] text-muted">Instant estimate — no account needed. Prices are sample demo rates.</p>
          </div>
        )}

        {step === 2 && (
          <div className="mt-5 space-y-3">
            <p className="text-[15px] text-muted">
              {from} → {to} · {kg} kg · {SERVICES.find((s) => s.id === service)?.name}
            </p>
            {options.map((o) => (
              <button
                key={o.name}
                type="button"
                onClick={() => { setPicked(o); goStep(3); }}
                className="flex w-full items-center justify-between gap-4 rounded-2xl border-2 border-line p-4 text-left transition hover:border-navy hover:bg-mist"
              >
                <span>
                  <span className="block text-base font-bold text-ink">{o.name} <span className="ml-1 text-[13px] font-semibold text-muted">{o.transit}</span></span>
                  <span className="block text-sm text-muted">{o.note}</span>
                </span>
                <span className="text-right">
                  <span className="block font-display text-xl font-extrabold text-navy">{ghs(o.price)}</span>
                  <span className="block text-[13px] font-semibold text-accent-text">Select →</span>
                </span>
              </button>
            ))}
            <button type="button" onClick={() => goStep(1)} className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:underline">
              <ArrowLeft size={16} aria-hidden /> Change route
            </button>
          </div>
        )}

        {step === 3 && picked && (
          <div className="mt-5 space-y-4">
            <p className="rounded-xl bg-mist px-4 py-3 text-[15px]">
              <strong>{picked.name}</strong> — {ghs(picked.price)} · {picked.transit} · {from} → {to}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="q-sender" className={labelCls}>Sender name</label>
                <input id="q-sender" value={sender} onChange={(e) => setSender(e.target.value)} placeholder="e.g. Kwame Owusu" className={inputCls} />
              </div>
              <div>
                <label htmlFor="q-sphone" className={labelCls}>Sender phone</label>
                <input id="q-sphone" type="tel" value={senderPhone} onChange={(e) => setSenderPhone(e.target.value)} placeholder="+233 …" className={inputCls} />
              </div>
              <div>
                <label htmlFor="q-receiver" className={labelCls}>Receiver name</label>
                <input id="q-receiver" value={receiver} onChange={(e) => setReceiver(e.target.value)} placeholder="e.g. Adwoa Serwaa" className={inputCls} />
              </div>
              <div>
                <label htmlFor="q-rphone" className={labelCls}>Receiver phone</label>
                <input id="q-rphone" type="tel" value={receiverPhone} onChange={(e) => setReceiverPhone(e.target.value)} placeholder="+233 …" className={inputCls} />
              </div>
            </div>
            <div>
              <label htmlFor="q-date" className={labelCls}><CalendarDays size={14} className="mr-1 inline" aria-hidden /> Pickup date</label>
              <input id="q-date" type="date" value={pickupDate} min="2026-12-07" onChange={(e) => setPickupDate(e.target.value)} className={inputCls} />
            </div>
            <fieldset>
              <legend className={labelCls}><Wallet size={14} className="mr-1 inline" aria-hidden /> How will you pay?</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {PAY_METHODS.map((m) => (
                  <label key={m} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border-2 p-3.5 text-[15px] font-bold transition ${payMethod === m ? "border-navy bg-mist text-ink" : "border-line text-muted hover:border-navy/40"}`}>
                    <input type="radio" name="pay-method" value={m} checked={payMethod === m} onChange={() => { setPayMethod(m); setMomoError(""); }} className="accent-navy" />
                    {m}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-muted">No card needed in this demo. A label and tracking number are issued on booking.</p>
            </fieldset>
            {payMethod === "MTN MoMo" && (
              <div>
                <label htmlFor="q-momo" className={labelCls}>MTN MoMo number</label>
                <input
                  id="q-momo"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={momoNumber}
                  onChange={(e) => { setMomoNumber(e.target.value); if (momoError) setMomoError(""); }}
                  placeholder="e.g. 024 123 4567"
                  aria-describedby="q-momo-help"
                  aria-invalid={momoError ? true : undefined}
                  className={inputCls}
                />
                <p id="q-momo-help" className="mt-2 text-sm text-muted">
                  <strong className="text-ink">Demo payment — nothing is actually charged.</strong>{" "}
                  We&apos;ll send a demo MoMo payment prompt to this number to confirm the booking.
                  Enter a Ghana mobile number — 10 digits starting 02 or 05.
                </p>
                {momoError && <p role="alert" className="mt-2 rounded-xl bg-danger-soft px-4 py-3 text-sm font-semibold text-danger">{momoError}</p>}
              </div>
            )}
            <div className="flex gap-3">
              <button type="button" onClick={() => goStep(2)} className="rounded-[10px] border-2 border-line px-5 py-3.5 text-[15px] font-bold text-ink transition hover:border-navy">Back</button>
              <button type="button" onClick={book} className="flex-1 rounded-[10px] bg-accent px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-accent-deep">
                Book shipment — {ghs(picked.price)}
              </button>
            </div>
          </div>
        )}

        {step === 4 && picked && (
          <div className="mt-5 text-center">
            <CheckCircle2 size={52} className="mx-auto text-success" aria-hidden />
            <p className="mt-3 text-[15px] text-muted">Your shipment is booked. Pickup is scheduled for <strong className="text-ink">{pickupDate}</strong> · paid by <strong className="text-ink">{payMethod}</strong>{payMethod === "MTN MoMo" && momoNumber ? <> · MoMo <strong className="text-ink">{normalizeGhanaMobile(momoNumber) ?? momoNumber}</strong></> : null}.</p>
            {payMethod === "MTN MoMo" && (
              <p className="mx-auto mt-3 max-w-md rounded-xl bg-info-soft px-4 py-3 text-sm font-semibold text-navy">
                Demo payment — nothing was actually charged. A demo MoMo prompt was sent to {normalizeGhanaMobile(momoNumber) ?? momoNumber}.
              </p>
            )}
            <div className="mx-auto mt-4 flex max-w-md items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-navy/30 bg-mist px-5 py-4">
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Your tracking number</p>
                <p className="font-display text-xl font-extrabold text-navy">{tracking}</p>
              </div>
              <button
                type="button"
                onClick={() => { navigator.clipboard?.writeText(tracking).catch(() => {}); setCopied(true); }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-sm font-bold text-white"
              >
                <Copy size={15} aria-hidden /> {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="mt-3 text-sm text-muted">
              {sender} → {receiver} · {from} → {to} · {picked.name}, {ghs(picked.price)} · Label sent by SMS &amp; email (demo — nothing is actually sent).
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button type="button" onClick={() => { onClose(); reset(); }} className="rounded-[10px] bg-navy px-6 py-3 text-[15px] font-bold text-white">Done</button>
              <button type="button" onClick={reset} className="rounded-[10px] border-2 border-line px-6 py-3 text-[15px] font-bold text-ink hover:border-navy">Book another shipment</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
