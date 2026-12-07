import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Kyekye Logistics Ltd — road, air and ocean freight, warehousing and
            last-mile delivery across Ghana. Head office: Dzorwulu, Accra.
          </p>
          <p className="mt-4 text-sm">
            <a href="tel:+233302748100" className="hover:text-white">+233 30 274 8100</a><br />
            <a href="mailto:hello@kyekye-logistics.com" className="hover:text-white">hello@kyekye-logistics.com</a>
          </p>
          <nav aria-label="Follow us" className="mt-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Follow Us</h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <li><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a></li>
              <li><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a></li>
              <li><a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">X</a></li>
              <li><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a></li>
            </ul>
          </nav>
        </div>
        <nav aria-label="Quick links">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#tracking" className="hover:text-white">Track a Shipment</a></li>
            <li><a href="#shipping" className="hover:text-white">Get a Quote</a></li>
            <li><a href="#coverage" className="hover:text-white">Find a Location</a></li>
            <li><Link href="/customer" className="hover:text-white">Customer Sign In</Link></li>
            <li><Link href="/admin" className="hover:text-white">Staff Sign In</Link></li>
          </ul>
        </nav>
        <nav aria-label="Services">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#services" className="hover:text-white">Road Freight</a></li>
            <li><a href="#services" className="hover:text-white">Air Freight</a></li>
            <li><a href="#services" className="hover:text-white">Ocean Freight</a></li>
            <li><a href="#services" className="hover:text-white">Rail Freight</a></li>
            <li><a href="#services" className="hover:text-white">Warehousing &amp; Storage</a></li>
            <li><a href="#services" className="hover:text-white">Last-Mile Delivery</a></li>
            <li><a href="#services" className="hover:text-white">Customs Clearance</a></li>
            <li><a href="#services" className="hover:text-white">Supply Chain Management</a></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#about" className="hover:text-white">About Kyekye</a></li>
            <li><a href="#business" className="hover:text-white">Business Solutions</a></li>
            <li><a href="#news" className="hover:text-white">News &amp; Service Updates</a></li>
            <li><a href="#about" className="hover:text-white">Careers</a></li>
            <li><a href="#about" className="hover:text-white">Sustainability</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-[13px] text-white/60 sm:px-6">
          <p>© 2026 Kyekye Logistics Ltd. All rights reserved. · Privacy · Terms · Cookies</p>
          <p className="rounded-full border border-white/20 px-3 py-1 font-semibold text-white/80">SAMPLE DEMO — fictional company, sample data only</p>
        </div>
      </div>
    </footer>
  );
}
