import json

PH = "/home/hatch/workspace/kyekye-logistics/photos"
steps = []

def frame(name, x, y, w, h, fill):
    return {"as": name, "command": "frame.create", "params": {"height": h, "name": name, "props": {"fill": fill}, "width": w, "x": x, "y": y}}

def rect(parent, x, y, w, h, fill=None, radius=None, stroke=None, sw=None, opacity=None):
    props = {}
    if fill: props["fill"] = fill
    if radius: props["cornerRadius"] = radius
    if stroke: props["stroke"] = stroke; props["strokeWeight"] = sw or 1
    if opacity is not None: props["opacity"] = opacity
    return {"command": "node.create", "params": {"height": h, "parent": {"$ref": parent}, "props": props, "type": "rectangle", "width": w, "x": x, "y": y}}

def text(parent, x, y, w, s, size, fill, family="Barlow", bold=False, ls=None, lh=None, align=None):
    props = {"fill": fill, "fontFamily": family, "fontSize": size}
    if bold: props["fontStyle"] = "Bold"
    if ls: props["letterSpacing"] = ls
    if lh: props["lineHeight"] = lh
    if align: props["textAlign"] = align
    return {"command": "node.create", "params": {"parent": {"$ref": parent}, "props": props, "text": s, "type": "text", "width": w, "x": x, "y": y}}

def img(parent, path, x, y, w, h, name):
    return {"command": "image.place", "params": {"height": h, "mode": "fill", "name": name, "parent": {"$ref": parent}, "path": path, "width": w, "x": x, "y": y}}

# ---------- Frame 4: Tracking ----------
steps.append(frame("Tracking", 4800, 0, 1440, 960, "#F2F5F8"))
steps.append(text("Tracking", 80, 56, 600, "TRACKING PORTAL", 14, "#B45309", bold=True, ls=2))
steps.append(text("Tracking", 80, 84, 1000, "Where is my parcel, right now?", 56, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(rect("Tracking", 80, 170, 1280, 700, fill="#FFFFFF", radius=16))
steps.append(text("Tracking", 112, 198, 400, "TRACKING NUMBER", 13, "#B45309", bold=True, ls=2))
steps.append(text("Tracking", 112, 222, 500, "KYK-GH-784512", 32, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(text("Tracking", 112, 266, 700, "Osu, Accra → Adum, Kumasi · Road Freight · 12 kg", 16, "#5B6B7C"))
steps.append(rect("Tracking", 1120, 206, 208, 40, fill="#E6F4EA", radius=999))
steps.append(text("Tracking", 1120, 216, 208, "Out for delivery", 15, "#15803D", bold=True, align="center"))
# progress bar
steps.append(rect("Tracking", 112, 320, 1216, 10, fill="#F2F5F8", radius=999))
steps.append(rect("Tracking", 112, 320, 912, 10, fill="#15803D", radius=999))
steps.append(text("Tracking", 112, 342, 600, "Estimated delivery: Mon 8 Dec, before 6:00 pm", 15, "#101828", bold=True))
stages = [("Picked up", True), ("In transit", True), ("Out for delivery", True), ("Delivered", False)]
for i, (name, done) in enumerate(stages):
    cx = 112 + i * 310
    steps.append(rect("Tracking", cx, 400, 36, 36, fill="#15803D" if done else "#E4E9EF", radius=999))
    steps.append(text("Tracking", cx, 408, 36, "✓" if done else "·", 18, "#FFFFFF" if done else "#5B6B7C", bold=True, align="center"))
    steps.append(text("Tracking", cx, 446, 280, name + ("  ·  NOW" if name == "Out for delivery" else ""), 16, "#101828" if done else "#5B6B7C", bold=True))
ckpts = [
    ("Picked up", "Fri 5 Dec, 09:12 — Osu, Accra"),
    ("Departed Accra depot", "Fri 5 Dec, 18:30 — Accra Hub, Dzorwulu"),
    ("In transit", "Sat 6 Dec, 14:40 — Nsawam depot"),
    ("Arrived Kumasi depot", "Mon 7 Dec, 07:50 — Asokwa, Kumasi"),
    ("Out for delivery", "Mon 7 Dec, 08:05 — Kumasi courier K-114"),
    ("Delivered", "Expected Mon 8 Dec, before 6 pm — Adum, Kumasi"),
]
for j, (label, when) in enumerate(ckpts):
    y = 500 + j * 56
    steps.append(rect("Tracking", 112, y + 6, 12, 12, fill="#15803D" if j < 5 else "#E4E9EF", radius=999))
    steps.append(text("Tracking", 140, y, 500, label, 16, "#101828" if j < 5 else "#5B6B7C", bold=True))
    steps.append(text("Tracking", 700, y, 620, when, 15, "#5B6B7C"))
steps.append(text("Tracking", 112, 852, 1200, "SMS sent to receiver on pickup  ·  SMS sent on arrival in Kumasi", 14, "#5B6B7C"))

# ---------- Frame 5: Admin Dashboard ----------
steps.append(frame("Admin Dashboard", 6400, 0, 1440, 1000, "#F2F5F8"))
steps.append(rect("Admin Dashboard", 0, 0, 1440, 64, fill="#FFFFFF"))
steps.append(text("Admin Dashboard", 80, 18, 200, "KYEKYE", 22, "#0B2545", family="Barlow Condensed", bold=True, ls=2))
steps.append(text("Admin Dashboard", 900, 22, 460, "Operations dashboard  ·  SAMPLE DEMO", 14, "#5B6B7C"))
steps.append(text("Admin Dashboard", 80, 92, 900, "Good morning, Operations", 44, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(text("Admin Dashboard", 80, 148, 900, "Mon 7 Dec 2026 · 1,284 shipments moving today across 5 depots.", 16, "#5B6B7C"))
kpis = [("Shipments today", "1,284", "+8.1% vs yesterday"),
        ("On-time delivery", "98.2%", "Target 97% — beating it"),
        ("In transit now", "342", "18 on the Accra–Kumasi lane"),
        ("Revenue this week", "GH₵ 486,200", "+12.4% vs last week")]
for i, (label, value, delta) in enumerate(kpis):
    cx = 80 + i * 330
    steps.append(rect("Admin Dashboard", cx, 196, 310, 150, fill="#FFFFFF", radius=16))
    steps.append(text("Admin Dashboard", cx + 24, 218, 262, label, 14, "#5B6B7C", bold=True))
    steps.append(text("Admin Dashboard", cx + 24, 244, 262, value, 32, "#0B2545", family="Barlow Condensed", bold=True))
    steps.append(text("Admin Dashboard", cx + 24, 292, 262, delta, 13, "#15803D", bold=True))
# chart card
steps.append(rect("Admin Dashboard", 80, 378, 560, 300, fill="#FFFFFF", radius=16))
steps.append(text("Admin Dashboard", 104, 400, 512, "Shipments this week — Friday is the peak day", 18, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(text("Admin Dashboard", 104, 428, 512, "Parcels handled per day · 6,704 total · sample figures", 13, "#5B6B7C"))
bars = [("Mon", 1180), ("Tue", 1240), ("Wed", 1310), ("Thu", 1284), ("Fri", 1420), ("Sat", 860), ("Sun", 410)]
for i, (day, n) in enumerate(bars):
    bx = 116 + i * 72
    bh = round(n / 1420 * 130)
    steps.append(rect("Admin Dashboard", bx, 620 - bh, 48, bh, fill="#EA580C" if day == "Fri" else "#0B2545", radius=6))
    steps.append(text("Admin Dashboard", bx - 6, 630, 60, day, 13, "#5B6B7C", bold=True, align="center"))
    steps.append(text("Admin Dashboard", bx - 6, 600 - bh, 60, str(n), 12, "#0B2545", bold=True, align="center"))
# table card
steps.append(rect("Admin Dashboard", 672, 378, 688, 300, fill="#FFFFFF", radius=16))
steps.append(text("Admin Dashboard", 696, 400, 400, "Shipments", 18, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(rect("Admin Dashboard", 1140, 396, 196, 36, fill="#FFFFFF", radius=10, stroke="#E4E9EF", sw=1))
steps.append(text("Admin Dashboard", 1140, 405, 196, "Export CSV", 14, "#101828", bold=True, align="center"))
rows = [("KYK-GH-784512", "Accra → Kumasi", "Out for delivery"),
        ("KYK-GH-784509", "Tema Port → Takoradi", "In transit"),
        ("KYK-GH-784501", "East Legon → Tamale", "Delivered")]
for j, (num, route, stage) in enumerate(rows):
    y = 452 + j * 64
    steps.append(text("Admin Dashboard", 696, y, 220, num, 15, "#0B2545", bold=True))
    steps.append(text("Admin Dashboard", 920, y, 220, route, 15, "#5B6B7C"))
    steps.append(text("Admin Dashboard", 1160, y, 180, stage, 14, "#15803D" if stage == "Delivered" else "#854D0E", bold=True))
steps.append(text("Admin Dashboard", 80, 706, 1280, "Bookings made in the demo quote flow appear here instantly (stored in this browser only).  Demo login shown on the sign-in page: demo@kyekye-logistics.com / demo123", 14, "#5B6B7C"))
# CTA banner strip (photo-led)
steps.append(img("Admin Dashboard", f"{PH}/3057960.jpg", 80, 748, 1280, 200, "CTA — photo-led banner"))
steps.append(rect("Admin Dashboard", 80, 748, 1280, 200, fill="#081A33", opacity=0.55))
steps.append(text("Admin Dashboard", 140, 800, 1000, "Ready to ship? Get a quote now.", 40, "#FFFFFF", family="Barlow Condensed", bold=True))
steps.append(text("Admin Dashboard", 140, 856, 1000, "Instant GH₵ estimate, pickup tomorrow, tracked all the way.", 17, "#FFFFFF"))

json.dump(steps, open("/home/hatch/workspace/kyekye-logistics/design/figcraft-stage3.json", "w"), indent=1)
print("stage3 steps:", len(steps))
