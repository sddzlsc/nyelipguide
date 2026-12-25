from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

ROOT = Path('/Users/sddzlsc/Downloads/GEOSEO')
DIN = '/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf'
BOLD = '/System/Library/Fonts/Supplemental/Arial Bold.ttf'
REG = '/System/Library/Fonts/Supplemental/Arial.ttf'
MONO = '/System/Library/Fonts/SFNSMono.ttf'

INK = '#10140F'
PAPER = '#F4EEDF'
WHITE = '#FFFDF6'
ORANGE = '#F25A2B'
YELLOW = '#F5D04B'
LIME = '#C8F24A'
BLUE = '#405BEB'

def font(path, size):
    return ImageFont.truetype(path, size)

def text_w(draw, txt, f):
    b = draw.textbbox((0, 0), txt, font=f)
    return b[2] - b[0]

def draw_tracked(draw, xy, text, f, fill, tracking=0):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + tracking

# --- Open Graph image, 1200 x 630 ---
img = Image.new('RGB', (1200, 630), YELLOW)
d = ImageDraw.Draw(img)

# orange sun behind the right-hand card
d.ellipse((915, -130, 1390, 345), fill=ORANGE)
d.ellipse((1045, -70, 1340, 225), fill=ORANGE)

# halftone dots in the corner
for yy in range(0, 630, 17):
    for xx in range(0, 1200, 17):
        if (xx < 260 and yy > 390) or (xx > 830 and yy < 110):
            if (xx // 17 + yy // 17) % 2 == 0:
                r = 2
                d.ellipse((xx-r, yy-r, xx+r, yy+r), fill=INK)

# top label
label = 'NYELIPGUIDE  /  PANDUAN PENGEMAR INDEPENDEN'
lf = font(MONO, 16)
label_w = sum(d.textlength(ch, font=lf) + 0.5 for ch in label)
d.rounded_rectangle((58, 48, 58 + label_w + 40, 90), radius=12, fill=LIME, outline=INK, width=3)
draw_tracked(d, (78, 57), label, lf, INK, tracking=0.5)

# large title
tf = font(DIN, 168)
title = 'NYELIP! GAME'
d.text((51, 115), title, font=tf, fill=INK)
# offset orange echo behind
# (done before title would be nicer; leave bold ink title)

# subtitle, 2 lines
sf = font(BOLD, 45)
d.text((58, 281), 'Cara Main, 4 Rute', font=sf, fill=ORANGE)
d.text((58, 332), '& Tips Skor', font=sf, fill=INK)

# chips
chips = [('4 KOTA', LIME), ('10 MOTOR', WHITE), ('12.000 POIN', YELLOW)]
cx = 58
cy = 407
cf = font(MONO, 18)
for text, bg in chips:
    w = sum(d.textlength(ch, font=cf) + 0.6 for ch in text) + 34
    d.rounded_rectangle((cx, cy, cx + w, cy + 42), radius=21, fill=bg, outline=INK, width=3)
    draw_tracked(d, (cx + 17, cy + 11), text, cf, INK, tracking=0.6)
    cx += w + 11

# footer dark strip
d.rectangle((0, 548, 1200, 630), fill=INK)
ff = font(MONO, 17)
d.text((58, 579), 'Panduan independen  ·  Diperbarui 25 Des 2026  ·  nyelipguide.com', font=ff, fill=PAPER)
# tiny badge right
d.rounded_rectangle((1030, 570, 1142, 602), radius=8, outline=LIME, width=2)
d.text((1046, 577), 'BUKAN RESMI', font=font(MONO, 12), fill=LIME)

# cream card on right
card = Image.new('RGBA', (318, 402), (0, 0, 0, 0))
cd = ImageDraw.Draw(card)
cd.rounded_rectangle((6, 8, 312, 394), radius=30, fill=INK)
cd.rounded_rectangle((0, 0, 304, 382), radius=30, fill=WHITE, outline=INK, width=7)
# small orange header
cd.rounded_rectangle((22, 22, 282, 72), radius=13, fill=ORANGE, outline=INK, width=4)
cd.text((41, 34), 'PILIH RUTE', font=font(MONO, 17), fill=INK)
# big 4
cd.text((25, 80), '4', font=font(DIN, 210), fill=INK)
cd.text((162, 158), 'KOTA', font=font(DIN, 68), fill=ORANGE)
cd.text((164, 230), '1 PANDUAN', font=font(MONO, 16), fill=INK)
# route code rows
routes = [('JKT', 'TB SIMATUPANG', ORANGE), ('BDG', 'KOPO', LIME), ('SBY', 'TUNJUNGAN', BLUE), ('MDN', 'MEDAN–BINJAI', YELLOW)]
ry = 268
for code, name, col in routes:
    cd.rounded_rectangle((24, ry, 280, ry + 24), radius=6, fill=col, outline=INK, width=2)
    cd.text((33, ry + 4), code, font=font(MONO, 12), fill=PAPER if col == BLUE else INK)
    cd.text((79, ry + 4), name, font=font(BOLD, 12), fill=PAPER if col == BLUE else INK)
    ry += 27
# small foot on card

card = card.rotate(4, expand=True, resample=Image.Resampling.BICUBIC)
img.paste(card, (844, 106), card)
# redraw footer bar above card area (so card doesn't cover it too much)
# card bottom is around 106+430=536 so fine.

img.save(ROOT / 'public' / 'og.png', optimize=True)

# --- Apple touch icon ---
icon = Image.new('RGBA', (180, 180), (0, 0, 0, 0))
di = ImageDraw.Draw(icon)
di.rounded_rectangle((0, 0, 180, 180), radius=38, fill=LIME + 'FF' if False else (200, 242, 74, 255))
# 'A' like original logo mark
di.polygon([(32, 143), (70, 38), (110, 38), (149, 143), (117, 143), (108, 119), (71, 119), (62, 143)], fill=(16, 20, 15, 255))
di.polygon([(80, 67), (90, 96), (70, 96)], fill=(245, 208, 75, 255))
di.rounded_rectangle((118, 27, 146, 55), radius=3, fill=(242, 90, 43, 255))
icon.save(ROOT / 'app' / 'apple-icon.png', optimize=True)
# --- Favicon ---
fav = icon.resize((64, 64), Image.Resampling.LANCZOS)
fav.save(ROOT / 'app' / 'favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
# --- PWA 192 icon ---
icon.resize((192, 192), Image.Resampling.LANCZOS).save(ROOT / 'public' / 'icon-192.png', optimize=True)
print('generated og.png, favicon.ico, apple-icon.png, icon-192.png')
