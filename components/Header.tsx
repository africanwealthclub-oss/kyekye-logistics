"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import QuoteModal from "./QuoteModal";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Tracking", href: "#tracking" },
  { label: "Shipping", href: "#shipping" },
  { label: "Business Solutions", href: "#business" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const LOCATIONS = ["Accra", "Kumasi", "Takoradi", "Tema Port", "Tamale"];

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [location, setLocation] = useState("Accra");
  const openQuote = () => setQuoteOpen(true);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy">
        Skip to main content
      </a>
      {/* Utility bar */}
      <div className="bg-navy-deep text-white/85">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-[13px] sm:px-6">
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href="tel:+233302748100" className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone size={14} aria-hidden /> +233 30 274 8100
            </a>
            <a href="mailto:hello@kyekye-logistics.com" className="hidden items-center gap-1.5 hover:text-white sm:inline-flex">
              <Mail size={14} aria-hidden /> hello@kyekye-logistics.com
            </a>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Clock size={14} aria-hidden /> Mon–Sat, 8:00 am – 6:00 pm
            </span>
            <label className="hidden items-center gap-1.5 lg:inline-flex">
              <MapPin size={14} aria-hidden />
              <span className="sr-only">Your location</span>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Your location"
                className="cursor-pointer rounded-md border border-white/25 bg-navy-deep px-2 py-1 text-[13px] font-semibold text-white focus:border-white focus:outline-none"
              >
                {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </label>
          </p>
          <p className="flex items-center gap-4">
            <a href="#tracking" className="font-semibold text-white hover:underline">Track Shipment</a>
            <span aria-hidden className="text-white/30">|</span>
            <Link href="/customer" className="hover:text-white">Sign in</Link>
            <button type="button" onClick={openQuote} className="rounded-full bg-accent px-3.5 py-1.5 font-semibold text-white transition hover:bg-accent-deep">
              Get a Quote
            </button>
          </p>
        </div>
      </div>
      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b border-navy-soft bg-navy shadow-[0_2px_16px_rgba(8,26,51,0.35)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" aria-label="Kyekye Logistics — home"><Logo /></Link>
          <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] font-medium text-white/85 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition hover:text-white">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openQuote}
              className="hidden rounded-lg bg-accent px-5 py-2.5 text-[15px] font-bold text-white shadow-sm transition hover:bg-accent-deep sm:block"
            >
              Ship Now
            </button>
            <button
              type="button"
              className="rounded-lg p-2 text-white hover:bg-navy-soft lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu((v) => !v)}
            >
              {menu ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-navy-soft px-4 pb-4 pt-2 lg:hidden">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="block rounded-lg px-2 py-2.5 text-[15px] font-medium text-white/90 hover:bg-navy-soft">
                {n.label}
              </a>
            ))}
            <button type="button" onClick={() => { setMenu(false); openQuote(); }} className="mt-2 w-full rounded-lg bg-accent px-5 py-3 text-[15px] font-bold text-white">
              Get a Quote
            </button>
          </nav>
        )}
      </header>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
