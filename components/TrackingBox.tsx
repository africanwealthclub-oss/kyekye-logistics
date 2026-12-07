"use client";

import { useState } from "react";
import { Bell, CheckCircle2, Circle, PackageSearch, Search } from "lucide-react";
import { lookupTracking, lookupTrackingWithBookings, normalizeTracking, SAMPLE_TRACKING, STAGES, type Shipment } from "@/lib/data";

function StageBar({ shipment }: { shipment: Shipment }) {
  /* "Booked" is not one of the 4 delivery stages, so indexOf returns -1:
     no stage is done or current yet — correct for a just-booked shipment. */
  const current = STAGES.indexOf(shipment.stage);
  return (
    <ol className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4" aria-label="Delivery progress">
      {STAGES.map((stage, i) => {
        const done = i < current || shipment.stage === "Delivered";
        const isCurrent = i === current && shipment.stage !== "Delivered";
        return (
          <li key={stage} className="relative">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 ${
                done ? "border-success bg-success text-white" : isCurrent ? "border-accent bg-accent text-white" : "border-line bg-white text-muted"
              }`}
              aria-hidden
            >
              {done ? <CheckCircle2 size={18} /> : <Circle size={14} />}
            </span>
            <p className={`mt-2 text-sm font-bold ${done || isCurrent ? "text-ink" : "text-muted"}`}>
              {stage}
              {isCurrent && <span className="ml-2 rounded-full bg-warning-soft px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-warning">Now</span>}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export function TrackingResult({ shipment }: { shipment: Shipment }) {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-5 text-left shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-accent-text">Tracking number</p>
          <p className="font-display text-xl font-extrabold text-navy">{shipment.number}</p>
          <p className="mt-1 text-[15px] text-muted">
            {shipment.origin} → {shipment.destination} · {shipment.service} · {shipment.weightKg} kg
          </p>
        </div>
        <span className="rounded-full bg-success-soft px-3 py-1.5 text-sm font-bold text-success">{shipment.stage}</span>
      </div>

      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={shipment.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`Delivery progress: ${shipment.progress}%`}>
        <div className="h-full origin-left animate-progress rounded-full bg-success" style={{ width: `${shipment.progress}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted">
        {shipment.stage === "Booked" ? "Pickup: " : "Estimated delivery: "}
        <strong className="text-ink">{shipment.stage === "Booked" ? shipment.eta.replace(/^Pickup /, "") : shipment.eta}</strong>
      </p>
      {shipment.stage === "Booked" && shipment.pickupDate && (
        <p className="mt-3 rounded-xl bg-info-soft px-4 py-3 text-sm font-semibold text-navy">
          Pickup scheduled — we collect from {shipment.sender} in {shipment.origin} on{" "}
          {shipment.eta.replace(/^Pickup /, "")}. Delivery to {shipment.receiver} in {shipment.destination} follows after pickup.
        </p>
      )}

      <StageBar shipment={shipment} />

      <ol className="mt-6 space-y-0 border-l-2 border-line pl-0">
        {shipment.checkpoints.map((c) => (
          <li key={c.label + c.time} className="relative flex gap-3 pb-4 pl-5 last:pb-0">
            <span className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-white ${c.done ? "bg-success" : "bg-muted/40"}`} aria-hidden />
            <div>
              <p className={`text-[15px] font-semibold ${c.done ? "text-ink" : "text-muted"}`}>{c.label}</p>
              <p className="text-sm text-muted">{c.time} — {c.place}</p>
            </div>
          </li>
        ))}
      </ol>

      {shipment.pod && (
        <p className="mt-5 rounded-xl bg-success-soft px-4 py-3 text-sm font-semibold text-success">
          Proof of delivery: {shipment.pod}
        </p>
      )}
      {shipment.notifications.length > 0 && (
        <p className="mt-3 flex items-start gap-2 text-sm text-muted">
          <Bell size={16} className="mt-0.5 shrink-0" aria-hidden />
          Notifications sent: {shipment.notifications.join(" · ")}. SMS &amp; email updates are on for this shipment.
        </p>
      )}
    </div>
  );
}

export default function TrackingBox({ compact = false }: { compact?: boolean }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Shipment | null | undefined>(undefined);
  const [searched, setSearched] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = normalizeTracking(value);
    if (!n) return;
    setSearched(n);
    /* Includes bookings made in the quote flow (localStorage), not just the
       built-in samples — see lib/data.ts lookupTrackingWithBookings. */
    setResult(lookupTrackingWithBookings(n));
  };

  return (
    <div className={compact ? "" : "w-full"}>
      <form onSubmit={submit} role="search" aria-label="Track a shipment">
        <label htmlFor="tracking-input" className="text-sm font-bold text-ink">
          Track your shipment
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <PackageSearch size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input
              id="tracking-input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter tracking, AWB or container number"
              autoComplete="off"
              className="w-full rounded-[10px] border border-line bg-mist py-3.5 pl-11 pr-4 text-[15px] text-ink placeholder:text-muted focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-navy px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-navy-soft">
            <Search size={18} aria-hidden /> Track shipment
          </button>
        </div>
      </form>
      <p className="mt-2 text-sm text-muted">
        Try the sample:{" "}
        <button type="button" onClick={() => { setValue(SAMPLE_TRACKING); setSearched(SAMPLE_TRACKING); setResult(lookupTracking(SAMPLE_TRACKING)); }} className="font-bold text-navy underline decoration-accent decoration-2 underline-offset-2 hover:text-accent-deep">
          {SAMPLE_TRACKING}
        </button>{" "}
        — Accra → Kumasi, out for delivery.
      </p>

      <div aria-live="polite">
        {result && <TrackingResult shipment={result} />}
        {result === null && searched && (
          <div className="mt-6 rounded-2xl border border-danger/30 bg-danger-soft p-5 text-left" role="alert">
            <p className="font-bold text-danger">We couldn&apos;t find “{searched}”.</p>
            <p className="mt-1 text-sm text-ink/80">
              Check the number and try again — or try the sample shipment{" "}
              <button type="button" onClick={() => { setValue(SAMPLE_TRACKING); setSearched(SAMPLE_TRACKING); setResult(lookupTracking(SAMPLE_TRACKING)); }} className="font-bold text-navy underline">
                {SAMPLE_TRACKING}
              </button>
              .
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
