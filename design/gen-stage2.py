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

def text(parent, x, y, w, s, size, fill, family="Barlow", bold=False, ls=None, lh=None, align=None, opacity=None):
    props = {"fill": fill, "fontFamily": family, "fontSize": size}
    if bold: props["fontStyle"] = "Bold"
    if ls: props["letterSpacing"] = ls
    if lh: props["lineHeight"] = lh
    if align: props["textAlign"] = align
    if opacity is not None: props["opacity"] = opacity
    return {"command": "node.create", "params": {"parent": {"$ref": parent}, "props": props, "text": s, "type": "text", "width": w, "x": x, "y": y}}

def img(parent, path, x, y, w, h, name):
    return {"command": "image.place", "params": {"height": h, "mode": "fill", "name": name, "parent": {"$ref": parent}, "path": path, "width": w, "x": x, "y": y}}

# ---------- Frame 2: Services ----------
steps.append(frame("Services", 1600, 0, 1440, 1000, "#FFFFFF"))
steps.append(text("Services", 80, 56, 600, "WHAT WE MOVE", 14, "#B45309", bold=True, ls=2))
steps.append(text("Services", 80, 84, 1000, "Six ways to move your cargo", 56, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(text("Services", 80, 152, 900, "One partner for the whole journey — quoted in GH₵, tracked at every step.", 18, "#5B6B7C"))
steps.append(img("Services", f"{PH}/1427107.jpg", 80, 206, 1280, 240, "Services — container terminal aerial"))
services = [
    ("R", "Road Freight", "Accra → Kumasi in a day. Full-truck and shared loads, next possible business day.", "From GH₵ 25 · Next day"),
    ("A", "Air Freight", "Kotoka (ACC) to the world in 2–5 days. Express documents and urgent cargo.", "From GH₵ 120 · 2–5 days"),
    ("O", "Ocean / Sea Freight", "FCL & LCL through Tema port, cleared in-house. 18–32 days from China and Europe.", "From GH₵ 940 · 18–32 days"),
    ("R", "Rail Freight", "Tema–Accra rail linehaul for heavy, regular loads — the low-carbon way to move bulk.", "From GH₵ 45 · Scheduled"),
    ("W", "Warehousing & Storage", "12,000 m² across Accra and Tema. Pick, pack and dispatch under one roof.", "From GH₵ 18 / pallet / day"),
    ("L", "Last-Mile / Courier Delivery", "Same-day in Accra, next-day nationwide. Proof of delivery on every drop.", "From GH₵ 25 · Same-day"),
]
for i, (glyph, name, body, meta) in enumerate(services):
    cx = 80 + (i % 3) * 435
    cy = 478 + (i // 3) * 246
    steps.append(rect("Services", cx, cy, 405, 222, fill="#FFFFFF", radius=16, stroke="#E4E9EF", sw=1))
    steps.append(rect("Services", cx + 24, cy + 24, 48, 48, fill="#0B2545", radius=12))
    steps.append(text("Services", cx + 24, cy + 34, 48, glyph, 22, "#FFFFFF", bold=True, align="center"))
    steps.append(text("Services", cx + 24, cy + 88, 357, name, 22, "#0B2545", family="Barlow Condensed", bold=True))
    steps.append(text("Services", cx + 24, cy + 120, 357, body, 15, "#5B6B7C", lh="135%"))
    steps.append(text("Services", cx + 24, cy + 188, 357, meta, 14, "#B45309", bold=True))

# ---------- Frame 3: Fleet & Coverage ----------
steps.append(frame("Fleet & Coverage", 3200, 0, 1440, 1020, "#FFFFFF"))
steps.append(text("Fleet & Coverage", 80, 56, 600, "OUR FLEET", 14, "#B45309", bold=True, ls=2))
steps.append(text("Fleet & Coverage", 80, 84, 1000, "Trucks, vans and port muscle", 56, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(text("Fleet & Coverage", 80, 152, 900, "120+ vehicles and 12,000 m² of warehouse space, all under one tracking system.", 18, "#5B6B7C"))
fleet = [
    ("2199293.jpg", "Box trucks — 3.5 t", "City drops & market runs, 42 units"),
    ("5410923.jpg", "Long-haul trucks — 20 t", "Accra–Kumasi–Tamale linehaul, 18 units"),
    ("6169668.jpg", "Courier vans", "Same-day Accra + last-mile, 60 units"),
    ("2226458.jpg", "Container handling", "Tema port FCL / LCL, gantry + reach stackers"),
]
for i, (photo, name, note) in enumerate(fleet):
    cx = 80 + i * 330
    cy = 206
    steps.append(rect("Fleet & Coverage", cx, cy, 310, 330, fill="#FFFFFF", radius=16, stroke="#E4E9EF", sw=1))
    steps.append(img("Fleet & Coverage", f"{PH}/{photo}", cx, cy, 310, 200, f"Fleet — {name}"))
    steps.append(text("Fleet & Coverage", cx + 20, cy + 218, 270, name, 20, "#0B2545", family="Barlow Condensed", bold=True))
    steps.append(text("Fleet & Coverage", cx + 20, cy + 252, 270, note, 14, "#5B6B7C", lh="135%"))
steps.append(text("Fleet & Coverage", 80, 580, 600, "COVERAGE & NETWORK", 14, "#B45309", bold=True, ls=2))
steps.append(text("Fleet & Coverage", 80, 608, 700, "Every region, one network", 40, "#0B2545", family="Barlow Condensed", bold=True))
steps.append(img("Fleet & Coverage", f"{PH}/236705.jpg", 80, 668, 620, 300, "Coverage — warehouse hall"))
cov = ["Accra — Head office + Accra Hub, Dzorwulu · Same-day",
       "Kumasi — Asokwa depot · Next day",
       "Takoradi — Harbour Road depot · 1–2 days",
       "Tema Port — Berth-side office, FCL / LCL · Port same-day",
       "Tamale — Northern depot · 2 days"]
for j, line in enumerate(cov):
    steps.append(text("Fleet & Coverage", 740, 668 + j * 60, 620, line, 17, "#101828", lh="140%"))

json.dump(steps, open("/home/hatch/workspace/kyekye-logistics/design/figcraft-stage2.json", "w"), indent=1)
print("stage2 steps:", len(steps))
