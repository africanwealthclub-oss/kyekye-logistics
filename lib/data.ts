/* Kyekye Logistics — SAMPLE data. Fictional company, fictional clients and
   shipments. No real firm, no real prices from any carrier. */

export const SAMPLE_TRACKING = "KYK-GH-784512";
export const DEMO_EMAIL = "demo@kyekye-logistics.com";
export const DEMO_PASSWORD = "demo123";

export type Stage = "Booked" | "Picked up" | "In transit" | "Out for delivery" | "Delivered";

export interface Checkpoint {
  label: string;
  time: string;
  place: string;
  done: boolean;
}

export interface Shipment {
  number: string;
  origin: string;
  destination: string;
  service: string;
  weightKg: number;
  stage: Stage;
  progress: number; // 0-100 across the 4 stages
  eta: string;
  sender: string;
  receiver: string;
  priceGhs: number;
  pod?: string;
  /** Pickup date (ISO, e.g. "2026-12-08") — only set for bookings made in
      the demo quote flow, whose stage is "Booked". */
  pickupDate?: string;
  checkpoints: Checkpoint[];
  notifications: string[];
}

export const STAGES: Stage[] = ["Picked up", "In transit", "Out for delivery", "Delivered"];

export const SHIPMENTS: Shipment[] = [
  {
    number: "KYK-GH-784512",
    origin: "Osu, Accra",
    destination: "Adum, Kumasi",
    service: "Road Freight",
    weightKg: 12,
    stage: "Out for delivery",
    progress: 75,
    eta: "Mon 8 Dec, before 6:00 pm",
    sender: "Kumasi Cocoa Traders",
    receiver: "Adwoa Serwaa",
    priceGhs: 185,
    checkpoints: [
      { label: "Picked up", time: "Fri 5 Dec, 09:12", place: "Osu, Accra", done: true },
      { label: "Departed Accra depot", time: "Fri 5 Dec, 18:30", place: "Accra Hub, Dzorwulu", done: true },
      { label: "In transit", time: "Sat 6 Dec, 14:40", place: "Nsawam depot", done: true },
      { label: "Arrived Kumasi depot", time: "Mon 7 Dec, 07:50", place: "Asokwa, Kumasi", done: true },
      { label: "Out for delivery", time: "Mon 7 Dec, 08:05", place: "Kumasi courier K-114", done: true },
      { label: "Delivered", time: "Expected Mon 8 Dec, before 6 pm", place: "Adum, Kumasi", done: false },
    ],
    notifications: ["SMS sent to receiver on pickup", "SMS sent on arrival in Kumasi"],
  },
  {
    number: "KYK-GH-784509",
    origin: "Tema Port",
    destination: "Takoradi",
    service: "Ocean Freight · LCL",
    weightKg: 480,
    stage: "In transit",
    progress: 50,
    eta: "Wed 10 Dec, before 12:00 pm",
    sender: "Tema Textiles Ltd",
    receiver: "Harbour View Trading",
    priceGhs: 940,
    checkpoints: [
      { label: "Picked up", time: "Thu 4 Dec, 11:20", place: "Tema Port, Berth 2", done: true },
      { label: "Customs cleared", time: "Fri 5 Dec, 15:05", place: "Tema — GRA / ICUMS", done: true },
      { label: "In transit", time: "Sat 6 Dec, 09:45", place: "Cape Coast corridor", done: true },
      { label: "Out for delivery", time: "Expected Wed 10 Dec", place: "Takoradi", done: false },
      { label: "Delivered", time: "Expected Wed 10 Dec", place: "Takoradi", done: false },
    ],
    notifications: ["Email sent on customs clearance"],
  },
  {
    number: "KYK-GH-784501",
    origin: "East Legon, Accra",
    destination: "Tamale",
    service: "Road Freight",
    weightKg: 8,
    stage: "Delivered",
    progress: 100,
    eta: "Delivered Sat 6 Dec, 16:22",
    sender: "Accra Fresh Markets",
    receiver: "Fuseini Alhassan",
    priceGhs: 320,
    pod: "Signed by F. Alhassan — Sat 6 Dec, 16:22, Tamale",
    checkpoints: [
      { label: "Picked up", time: "Thu 4 Dec, 08:40", place: "East Legon, Accra", done: true },
      { label: "Departed Accra depot", time: "Thu 4 Dec, 19:10", place: "Accra Hub, Dzorwulu", done: true },
      { label: "In transit", time: "Fri 5 Dec, 13:25", place: "Techiman depot", done: true },
      { label: "Out for delivery", time: "Sat 6 Dec, 09:15", place: "Tamale courier T-032", done: true },
      { label: "Delivered", time: "Sat 6 Dec, 16:22", place: "Tamale", done: true },
    ],
    notifications: ["SMS sent to receiver on delivery"],
  },
  {
    number: "KYK-GH-784498",
    origin: "Kaneshie, Accra",
    destination: "Takoradi",
    service: "Last-Mile Delivery",
    weightKg: 3,
    stage: "Picked up",
    progress: 25,
    eta: "Tue 9 Dec, before 6:00 pm",
    sender: "Kaneshie Electronics",
    receiver: "Efua Mensah",
    priceGhs: 95,
    checkpoints: [
      { label: "Picked up", time: "Mon 7 Dec, 10:02", place: "Kaneshie, Accra", done: true },
      { label: "In transit", time: "Expected Mon 7 Dec, evening", place: "Accra Hub, Dzorwulu", done: false },
      { label: "Out for delivery", time: "Expected Tue 9 Dec", place: "Takoradi", done: false },
      { label: "Delivered", time: "Expected Tue 9 Dec", place: "Takoradi", done: false },
    ],
    notifications: [],
  },
  {
    number: "KYK-GH-784487",
    origin: "Kumasi",
    destination: "Accra",
    service: "Air Freight",
    weightKg: 22,
    stage: "Delivered",
    progress: 100,
    eta: "Delivered Fri 5 Dec, 11:40",
    sender: "Kumasi Cocoa Traders",
    receiver: "Tema Textiles Ltd",
    priceGhs: 610,
    pod: "Signed by K. Owusu — Fri 5 Dec, 11:40, Kotoka (ACC)",
    checkpoints: [
      { label: "Picked up", time: "Thu 4 Dec, 07:30", place: "Asokwa, Kumasi", done: true },
      { label: "In transit", time: "Thu 4 Dec, 12:00", place: "Kotoka International Airport", done: true },
      { label: "Out for delivery", time: "Fri 5 Dec, 08:20", place: "Accra courier A-207", done: true },
      { label: "Delivered", time: "Fri 5 Dec, 11:40", place: "Airport City, Accra", done: true },
    ],
    notifications: ["SMS + email sent on delivery"],
  },
];

export function normalizeTracking(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function lookupTracking(input: string): Shipment | null {
  const n = normalizeTracking(input);
  return SHIPMENTS.find((s) => s.number === n) ?? null;
}

/** Format an ISO date ("2026-12-08") as "Tue 8 Dec 2026". */
export function formatPickupDate(iso: string): string {
  const d = new Date(iso + "T12:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

function formatBookedAt(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) +
    ", " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

/**
 * Convert a demo quote-flow booking (localStorage) into a Shipment so the
 * tracking box can show it. A just-booked shipment is stage "Booked":
 * progress 0, only the "Booked" checkpoint done, pickup scheduled for the
 * chosen date, later stages not yet reached.
 */
export function bookingToShipment(b: Booking): Shipment {
  return {
    number: b.number,
    origin: b.from,
    destination: b.to,
    service: b.service,
    weightKg: b.kg,
    stage: "Booked",
    progress: 0,
    eta: `Pickup ${formatPickupDate(b.pickupDate)}`,
    sender: b.sender,
    receiver: b.receiver,
    priceGhs: b.price,
    pickupDate: b.pickupDate,
    checkpoints: [
      { label: "Booked", time: formatBookedAt(b.createdAt), place: b.from, done: true },
      { label: "Pickup scheduled", time: formatPickupDate(b.pickupDate), place: b.from, done: false },
      { label: "In transit", time: "Expected after pickup", place: b.to, done: false },
      { label: "Out for delivery", time: "Expected", place: b.to, done: false },
      { label: "Delivered", time: "Expected", place: b.to, done: false },
    ],
    notifications: ["Booking confirmation sent by SMS & email (demo)"],
  };
}

/**
 * Client-side tracking lookup: sample shipments first, then bookings made
 * in the demo quote flow (localStorage). `lookupTracking` alone only knows
 * the built-in samples, which is why new bookings used to return
 * "We couldn't find it".
 */
export function lookupTrackingWithBookings(input: string): Shipment | null {
  const found = lookupTracking(input);
  if (found) return found;
  const n = normalizeTracking(input);
  const booking = loadBookings().find((b) => b.number === n);
  return booking ? bookingToShipment(booking) : null;
}

/* ---------------- Quote calculator (sample rates, GH₵) ---------------- */

export const CITIES = ["Accra", "Kumasi", "Takoradi", "Tema", "Tamale", "Cape Coast", "Ho", "Sunyani"];

const ROUTE_BASE: Record<string, number> = {
  "Accra|Kumasi": 60, "Kumasi|Accra": 60,
  "Accra|Takoradi": 70, "Takoradi|Accra": 70,
  "Accra|Tema": 35, "Tema|Accra": 35,
  "Accra|Tamale": 140, "Tamale|Accra": 140,
  "Tema|Kumasi": 85, "Kumasi|Tema": 85,
  "Kumasi|Tamale": 110, "Tamale|Kumasi": 110,
  "Accra|Cape Coast": 55, "Cape Coast|Accra": 55,
  "Accra|Ho": 65, "Ho|Accra": 65,
  "Accra|Sunyani": 95, "Sunyani|Accra": 95,
  "Tema|Takoradi": 80, "Takoradi|Tema": 80,
  "Kumasi|Takoradi": 90, "Takoradi|Kumasi": 90,
};

export type ServiceId = "road" | "air" | "ocean" | "lastmile";

export const SERVICES: { id: ServiceId; name: string; perKg: number; mult: number; transit: string }[] = [
  { id: "road", name: "Road Freight", perKg: 4, mult: 1, transit: "Next possible business day" },
  { id: "air", name: "Air Freight", perKg: 12, mult: 2.6, transit: "2–5 days" },
  { id: "ocean", name: "Ocean Freight", perKg: 2, mult: 0.7, transit: "18–32 days via Tema port" },
  { id: "lastmile", name: "Last-Mile Delivery", perKg: 3, mult: 1, transit: "Same-day in Accra" },
];

export interface QuoteOption {
  name: string;
  price: number;
  transit: string;
  note: string;
}

export function quoteOptions(from: string, to: string, kg: number, service: ServiceId): QuoteOption[] {
  const base = ROUTE_BASE[`${from}|${to}`] ?? 75;
  const svc = SERVICES.find((s) => s.id === service) ?? SERVICES[0];
  const std = Math.max(25, Math.round((base + kg * svc.perKg) * svc.mult));
  return [
    { name: "Economy", price: Math.round(std * 0.85), transit: svc.transit + " (economy)", note: "Shared load, lowest price" },
    { name: "Standard", price: std, transit: svc.transit, note: "Our most-booked option" },
    { name: "Express", price: Math.round(std * 1.5), transit: "Priority handling, earliest slot", note: "First on the truck, first off" },
  ];
}

export function ghs(n: number): string {
  return "GH₵ " + n.toLocaleString("en-GH");
}

/**
 * Ghana mobile numbers for MTN MoMo (demo validation only — nothing is
 * charged). Accepts "024 123 4567", "0241234567" or "+233 24 123 4567".
 * Returns the 10-digit 0-prefixed form, or null if it doesn't look like a
 * Ghana mobile number (10 digits starting 02 or 05).
 */
export function normalizeGhanaMobile(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("233") && digits.length === 12) digits = "0" + digits.slice(3);
  return /^0[25]\d{8}$/.test(digits) ? digits : null;
}

/* ---------------- Static content (all fictional / sample) ---------------- */

export const COVERAGE = [
  { city: "Accra", detail: "Head office + Accra Hub, Dzorwulu — same-day delivery", time: "Same-day" },
  { city: "Kumasi", detail: "Asokwa depot — daily departures from Accra", time: "Next day" },
  { city: "Takoradi", detail: "Harbour Road depot — port + oil & gas corridor", time: "1–2 days" },
  { city: "Tema Port", detail: "Berth-side office — FCL / LCL + customs clearance", time: "Port same-day" },
  { city: "Tamale", detail: "Northern depot — Techiman corridor, 3× weekly", time: "2 days" },
  { city: "Cape Coast · Ho · Sunyani", detail: "Regional agents, twice-weekly linehaul", time: "2–3 days" },
];

export const FLEET = [
  { name: "Box trucks — 3.5 t", note: "City drops & market runs, 42 units", photo: 2199293, alt: "White box trucks driving on a road at sunset" },
  { name: "Long-haul trucks — 20 t", note: "Accra–Kumasi–Tamale linehaul, 18 units", photo: 5410923, alt: "White articulated lorry with curtain trailer on a highway at sunset" },
  { name: "Courier vans", note: "Same-day Accra + last-mile, 60 units", photo: 6169668, alt: "Couriers loading cardboard boxes into a white delivery van" },
  { name: "Container handling", note: "Tema port FCL / LCL, gantry + reach stackers", photo: 2226458, alt: "Aerial view of a container terminal with stacked shipping containers" },
];

export const TESTIMONIALS = [
  { quote: "Our cocoa moves Accra–Kumasi every week and I can see exactly where it is. The tracking page is the reason we stopped phoning the depot.", name: "Kwame Owusu", role: "Operations Lead, Kumasi Cocoa Traders (sample client)" },
  { quote: "Tema clearance used to eat two days. Kyekye cleared our LCL in one afternoon and the container was in Takoradi the next morning.", name: "Efua Mensah", role: "Import Manager, Tema Textiles Ltd (sample client)" },
  { quote: "Same-day in Accra, proof of delivery on every drop. Our market customers now get an SMS before the van even arrives.", name: "Ama Serwaa", role: "Owner, Accra Fresh Markets (sample client)" },
];

export const NEWS = [
  { date: "2 Dec 2026", tag: "Service update", title: "Daily Accra–Kumasi linehaul now departs 6 pm — book by 4 pm for next-day delivery", body: "A second evening departure adds 40% capacity on our busiest lane." },
  { date: "24 Nov 2026", tag: "Tema port", title: "New berth-side office opens at Tema Port — clearance and collection in one visit", body: "FCL and LCL customers can now clear and collect without leaving the port." },
  { date: "14 Nov 2026", tag: "Sustainability", title: "Solar now powers 60% of the Tema warehouse — and 12 courier vans go electric in 2027", body: "Our 2027 fleet plan replaces diesel vans on Accra city routes first." },
];

export const WEEKLY_SHIPMENTS = [
  { day: "Mon", n: 1180 }, { day: "Tue", n: 1240 }, { day: "Wed", n: 1310 },
  { day: "Thu", n: 1284 }, { day: "Fri", n: 1420 }, { day: "Sat", n: 860 }, { day: "Sun", n: 410 },
];

export const PHOTO = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/* Bookings made in the demo quote flow are stored in localStorage under
   this key so /admin and /customer can read the same bookings. */
export const BOOKINGS_KEY = "kyekye-bookings";

export interface Booking {
  number: string;
  from: string;
  to: string;
  service: string;
  kg: number;
  price: number;
  sender: string;
  receiver: string;
  pickupDate: string;
  createdAt: string;
  /** MTN MoMo number entered at booking (demo only, never charged). */
  momoNumber?: string;
}

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY) ?? "[]") as Booking[];
  } catch {
    return [];
  }
}

export function saveBooking(b: Booking): void {
  const all = loadBookings();
  all.unshift(b);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(all));
}
