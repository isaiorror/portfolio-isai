"""CV en inglés (una página) para /en: public/isai-rodriguez-cv-en.pdf. Mismo diseño que build_cv_es.py.
Paleta azul + lila: azul #2F5BD3 en acentos, lila #B8A6F2 sobre el encabezado azul marino #0F1B33.

Uso: python scripts/build_cv_en.py
Necesita reportlab. Busca Carlito o Calibri/Arial; si no hay ninguna, usa Liberation Sans.
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "isai-rodriguez-cv-en.pdf"

FONT_CANDIDATES = [
    ("/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf", "/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf"),
    (r"C:\Windows\Fonts\calibri.ttf", r"C:\Windows\Fonts\calibrib.ttf"),
    (r"C:\Windows\Fonts\arial.ttf", r"C:\Windows\Fonts\arialbd.ttf"),
    ("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
     "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"),
]
for regular, bold in FONT_CANDIDATES:
    if Path(regular).exists() and Path(bold).exists():
        pdfmetrics.registerFont(TTFont("Sans", regular))
        pdfmetrics.registerFont(TTFont("Sans-Bold", bold))
        break
else:
    raise SystemExit("No se encontró una fuente TTF compatible.")

W, H = A4
INK = colors.HexColor("#0F1B33")
TEXT = colors.HexColor("#26304A")
MUTED = colors.HexColor("#5F6880")
PURPLE = colors.HexColor("#2F5BD3")  # azul de acento
AMBER = colors.HexColor("#B8A6F2")  # lila
SIDE_BG = colors.HexColor("#EEF0FA")
CHIP = colors.HexColor("#FFFFFF")
CHIP_LINE = colors.HexColor("#CDD4EC")
WHITE = colors.white

HEADER_H = 112
MAIN_X, MAIN_R = 32, 362
SIDE_X, SIDE_R = 380, W - 24


def wrap(text, font, size, width):
    rows, cur = [], ""
    for word in text.split():
        trial = f"{cur} {word}".strip()
        if cur and pdfmetrics.stringWidth(trial, font, size) > width:
            rows.append(cur)
            cur = word
        else:
            cur = trial
    if cur:
        rows.append(cur)
    return rows


def rich_rows(parts, size, width):
    """parts: list of (text, bold). Returns rows of [(word, font)]."""
    words = []
    for text, bold in parts:
        for w in text.split():
            words.append((w, "Sans-Bold" if bold else "Sans"))
    rows, cur, cur_w = [], [], 0.0
    space = pdfmetrics.stringWidth(" ", "Sans", size)
    for w, f in words:
        ww = pdfmetrics.stringWidth(w, f, size)
        add = ww if not cur else space + ww
        if cur and cur_w + add > width:
            rows.append(cur)
            cur, cur_w = [(w, f)], ww
        else:
            cur.append((w, f))
            cur_w += add
    if cur:
        rows.append(cur)
    return rows


def draw_rich(c, parts, x, y, width, size=9.1, leading=12.6, color=TEXT):
    c.setFillColor(color)
    space = pdfmetrics.stringWidth(" ", "Sans", size)
    for row in rich_rows(parts, size, width):
        cx = x
        for w, f in row:
            c.setFont(f, size)
            c.drawString(cx, y, w)
            cx += pdfmetrics.stringWidth(w, f, size) + space
        y -= leading
    return y


def para(c, text, x, y, width, size=9.1, leading=12.6, color=TEXT, font="Sans"):
    c.setFillColor(color)
    c.setFont(font, size)
    for row in wrap(text, font, size, width):
        c.drawString(x, y, row)
        y -= leading
    return y


def bullet(c, parts, y, x=MAIN_X, right=MAIN_R, size=9):
    if isinstance(parts, str):
        parts = [(parts, False)]
    c.setFillColor(PURPLE)
    c.circle(x + 4, y + 2.6, 1.5, stroke=0, fill=1)
    return draw_rich(c, parts, x + 11, y, right - x - 11, size=size, leading=12.2) - 2.5


def section(c, title, x, y):
    c.setFillColor(PURPLE)
    c.rect(x, y - 1, 9, 6, stroke=0, fill=1)
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 9)
    c.drawString(x + 14, y - 0.5, title.upper())
    return y - 15


def job(c, title, meta, y):
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 10.5)
    c.drawString(MAIN_X, y, title)
    c.setFillColor(MUTED)
    c.setFont("Sans", 7.8)
    c.drawString(MAIN_X, y - 10.5, meta)
    return y - 25


def chips(c, items, x, y, right):
    size, pad, h, gap = 7.6, 5, 13, 4
    cx = x
    for item in items:
        w = pdfmetrics.stringWidth(item, "Sans", size) + pad * 2
        if cx + w > right:
            cx = x
            y -= h + gap
        c.setFillColor(CHIP)
        c.setStrokeColor(CHIP_LINE)
        c.setLineWidth(0.5)
        c.roundRect(cx, y - 3.5, w, h, 2, stroke=1, fill=1)
        c.setFillColor(TEXT)
        c.setFont("Sans", size)
        c.drawString(cx + pad, y, item)
        cx += w + gap
    return y - h - 6


c = canvas.Canvas(str(OUTPUT), pagesize=A4, pageCompression=1)
c.setTitle("Isaí Rodríguez Ortega – Audiovisual Producer & Director – CV")
c.setAuthor("Isaí Rodríguez Ortega")
c.setSubject("Curriculum vitae (English)")

# Encabezado
c.setFillColor(INK)
c.rect(0, H - HEADER_H, W, HEADER_H, stroke=0, fill=1)
c.setFillColor(WHITE)
c.setFont("Sans-Bold", 25)
c.drawString(MAIN_X, H - 44, "ISAÍ RODRÍGUEZ ORTEGA")
c.setFillColor(AMBER)
c.setFont("Sans-Bold", 10)
c.drawString(MAIN_X, H - 62, "  ".join("AUDIOVISUAL PRODUCER & DIRECTOR"))
c.setFillColor(colors.HexColor("#C9D2EA"))
c.setFont("Sans", 8.6)
c.drawString(MAIN_X, H - 79, "Filming  ·  Editing & color  ·  Motion graphics  ·  AI video  ·  Team leadership")

c.setFont("Sans", 8.2)
contact = ["Guadalajara, Mexico  ·  +52 771 189 1450", "orror.isai@outlook.com", "linkedin.com/in/iro/",
           "Portfolio: portfolio-isai-capcut.vercel.app/en"]
cy = H - 30
for row in contact:
    c.drawRightString(SIDE_R, cy, row)
    cy -= 11.5
c.setFillColor(WHITE)
c.setFont("Sans-Bold", 8.2)
avail = "Available immediately · Remote, hybrid or on-site in GDL"
c.drawRightString(SIDE_R, cy, avail)
c.setFillColor(AMBER)
c.circle(SIDE_R - pdfmetrics.stringWidth(avail, "Sans-Bold", 8.2) - 7, cy + 2.8, 2.6, stroke=0, fill=1)

# Barra de acento: azul + lila
c.setFillColor(PURPLE)
c.rect(MAIN_X, H - HEADER_H - 7, 170, 3, stroke=0, fill=1)
c.setFillColor(AMBER)
c.rect(MAIN_X + 176, H - HEADER_H - 7, 38, 3, stroke=0, fill=1)

# Columna lateral
c.setFillColor(SIDE_BG)
c.rect(SIDE_X - 10, 0, W - SIDE_X + 10, H - HEADER_H, stroke=0, fill=1)

# ---------- Columna principal ----------
y = H - HEADER_H - 26
y = section(c, "Profile", MAIN_X, y)
y = para(c,
    "Audiovisual producer and director with 15+ years in production: 5 at TV Azteca and the last year creating "
    "campaigns and reels for brands. I joined as an editor and two months later I was producing local newscasts. "
    "With six live newscasts every day there is no room for error, and that is where I learned to stay calm under "
    "pressure, set priorities, lead the team and delegate operations. I take a project from idea to published piece: "
    "budget, script, props and planning, filming, lighting and location sound, editing, color in Lumetri, mixing and "
    "motion graphics in After Effects, and I bring in generative AI (Higgsfield, Google Flow) and AI agents connected to Blender to deliver faster.",
    MAIN_X, y, MAIN_R - MAIN_X) - 8

y = section(c, "Relevant experience", MAIN_X, y)
y = job(c, "Local Newscast Producer / Video Editor", "TV Azteca – CNP Jalisco  |  Feb 2021 – Aug 2026", y)
for parts in [
    [("Promoted to producer during the launch of the third National Production Center.", False)],
    [("Part of the Guadalajara team running remote (REMI) production of ", False),
     ("six 30-minute state newscasts", True), (" on air Monday to Friday, including review of in-show sponsorships and the commercial breaks between blocks.", False)],
    [("Configured Tricaster for REMI and edited stories and full newscasts.", False)],
    [("Reviewed the visual and technical quality of 20+ stories per shift; helped cut editing errors by about ", False),
     ("70%.", True)],
    [("Trained ", False), ("20+ editors", True), (" with operating documentation, visual references and video tutorials.", False)],
    [("Editor and director on a 45-day special assignment along the Costa Maya of Quintana Roo: filmed, edited and selected B-roll.", False)],
]:
    y = bullet(c, parts, y)
y -= 4

y = job(c, "Producer, Editor & AI Video Creator (freelance)", "Brands and agencies  |  Sep 2026 – present", y)
for parts in [
    [("HUBWELL Logistics: ", True), ("producer and editor of 9:16 Reels for Instagram and Facebook in CapCut Pro; an account of 15–20 videos a month shared by two editors.", False)],
    [("AALATAM", True), (" (ad agency): pre-production with script and planning, a version of the spot ", False), ("made 100% with AI,", True), ("plus a 3D previz and logo animation in ", False), ("Blender with AI.", True)],
    [("AI video: ", True), ("9:16 action sequence with Higgsfield and a seasonal reel for ", False), ("La Festa", True), (" in CapCut Pro.", False)],
    [("Reels and videos for independent artists: ", True), ("shot on a Sony FX30; editing and post in Premiere and After Effects.", False)],
    [("Tlajtoli 2026", True), (" (CEDSPI, Hidalgo State Government): directed a 90-min two-camera broadcast, plus an institutional capsule and a reel.", False)],
]:
    y = bullet(c, parts, y)
y -= 6

y = section(c, "Earlier experience", MAIN_X, y)
y = job(c, "Freelance Audiovisual Producer & Editor", "Independent projects  |  2012 – 2021", y)
y = bullet(c, "Scripted, filmed and edited corporate and commercial videos for IDIM Olben, Pro Mujer Hidalgo and Ciudad 88. Investigative camera operator for Igualdad Animal.", y) - 3
y = job(c, "Sports Newscast Producer & Editor", "Teleportal (formerly Laya Comunica)  |  2006 – 2008", y)
y = bullet(c, "Produced a sports newscast and edited general programming. Freelance editor and commercial producer for TV Azteca Hidalgo.", y) - 3
y = job(c, "Demand Planning & Materials Expediting", "Bombardier Transportation  |  2009 – 2010", y)
y = bullet(c, [("Using SAP, kept materials on schedule for a ", False), ("locomotive project,", True), ("working in English with ", False), ("EMD Diesel in Canada.", True)], y)
y = bullet(c, "On my own initiative, after hours: corporate video and photography of the locomotives.", y)

c.setFillColor(MUTED)
c.setFont("Sans", 7)
c.drawString(MAIN_X, 20, "Isaí Rodríguez Ortega  ·  Audiovisual Producer & Director")

# ---------- Columna lateral ----------
sw = SIDE_R - SIDE_X
y = H - HEADER_H - 26
y = section(c, "Production", SIDE_X, y)
for title, body in [
    ("Pre-production", "Budget, script, props and shoot planning: crew, schedule and technical needs."),
    ("Filming", "Sony FX30 (S-Log3) and DJI Osmo cameras, lighting and location sound with DJI wireless mics."),
    ("Post-production", "Narrative editing, color in Lumetri (white balance, exposure and S-Log3 LUTs), audio mixing and exports per platform, 16:9 and 9:16."),
    ("Motion graphics", "Animated text, lower thirds, overlays, keyframes, masks and tracking in After Effects."),
    ("AI video", "Generative image and video with Higgsfield and Google Flow, plus AI-directed 3D in Blender (MCP), built into the final edit."),
    ("Coordination", "Priorities and deadlines, quality review and training."),
]:
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 8.6)
    c.drawString(SIDE_X, y, title)
    y = para(c, body, SIDE_X, y - 10.5, sw, size=8.4, leading=11) - 5
y -= 3

y = section(c, "Tools", SIDE_X, y)
for title, items in [
    ("Adobe", ["Premiere Pro", "After Effects", "Photoshop", "Illustrator", "Audition", "Media Encoder"]),
    ("Editing", ["CapCut Pro", "Final Cut Pro"]),
    ("Gear", ["Sony FX30", "DJI Osmo", "DJI wireless mics", "Tricaster (REMI)", "NDI", "OBS"]),
    ("Artificial intelligence", ["Higgsfield", "Google Flow", "ChatGPT", "Claude", "Blender + AI"]),
]:
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 8.6)
    c.drawString(SIDE_X, y, title)
    y = chips(c, items, SIDE_X, y - 15, SIDE_R) - 1
y -= 4

y = section(c, "Education", SIDE_X, y)
for title, school, years in [
    ("B.A. in Communication Sciences", "Autonomous University of the State of Hidalgo", "2004 – 2009 · Degree awarded"),
    ("Industrial Engineering", "Technological Institute of Pachuca", "2015 – 2019 · Coursework completed"),
]:
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 8.6)
    c.drawString(SIDE_X, y, title)
    y = para(c, school, SIDE_X, y - 10.5, sw, size=8.4, leading=11)
    y = para(c, years, SIDE_X, y, sw, size=8.4, leading=11, color=MUTED) - 6
y -= 2

y = section(c, "Languages", SIDE_X, y)
for title, level in [("Spanish", "Native"), ("English", "B2–C1 · technical reading and conversation")]:
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 8.6)
    c.drawString(SIDE_X, y, title)
    y = para(c, level, SIDE_X, y - 10.5, sw, size=8.4, leading=11) - 5

c.save()
print(f"CV created: {OUTPUT}")
