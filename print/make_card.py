# Makes print/menu-qr.(svg|png) and the A6 table card (PNG + PDF) for Ram Krishna Restaurant.
# Needs: pip install segno pillow   (Windows fonts Georgia + Segoe UI)
# Usage: python print/make_card.py <folder-with-segno-or-.> print <menu-url>
# For the real launch, use the owner's domain, e.g. https://<domain>/menu.html
# No Marathi text: this Pillow build can't shape Devanagari (no libraqm), it would print broken.
import sys, os, math, random
sys.path.insert(0, sys.argv[1])
import segno
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[2]; url = sys.argv[3]
os.makedirs(out, exist_ok=True)
# Site palette: dark marble pillars, gold lights/veins, saffron menu cards, green "Restaurant" lettering, cream walls
INK, MARBLE, GOLD, TERRA, LEAF, CREAM, VEG = '#2B201A', '#3A2C24', '#E3A72F', '#B4521F', '#2F6B3A', '#FDF8EE', '#2E7D32'

qr = segno.make(url, error='q', micro=False)
qr.save(os.path.join(out, 'menu-qr.svg'), scale=10, border=4, dark=INK, light='#ffffff')
qr.save(os.path.join(out, 'menu-qr.png'), scale=30, border=4, dark=INK, light='#ffffff')

F = 'C:/Windows/Fonts/'
def font(name, size): return ImageFont.truetype(F + name, size)

W, H = 1240, 1748  # A6 portrait at 300 dpi
card = Image.new('RGB', (W, H), CREAM)
d = ImageDraw.Draw(card)

def center(text, y, f, fill):
    w = d.textlength(text, font=f); d.text(((W - w) / 2, y), text, font=f, fill=fill)

def marble(y0, y1):
    # dark brown marble with soft gold veins, like the pillars at the entrance
    d.rectangle([0, y0, W, y1], fill=MARBLE)
    layer = Image.new('RGBA', (W, y1 - y0), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    rnd = random.Random(7)
    for _ in range(14):
        x = rnd.uniform(-200, W); y = rnd.uniform(0, y1 - y0)
        ang = rnd.uniform(-0.5, 0.5); pts = []
        for _ in range(60):
            pts.append((x, y))
            ang += rnd.uniform(-0.18, 0.18)
            x += 28 * math.cos(ang); y += 28 * math.sin(ang)
        ld.line(pts, fill=(227, 167, 47, rnd.randint(25, 70)), width=rnd.choice([2, 3, 4]), joint='curve')
    card.paste(layer, (0, y0), layer)

def vegmark(x, y, s):
    d.rounded_rectangle([x, y, x + s, y + s], radius=5, outline=VEG, width=5, fill='#ffffff')
    m = s * 0.26
    d.ellipse([x + m, y + m, x + s - m, y + s - m], fill=VEG)

# top band: marble + saffron stripe
marble(0, 360)
d.rectangle([0, 350, W, 362], fill=TERRA)
center('Ram - Krishna', 70, font('georgiab.ttf', 118), CREAM)
# "Restaurant" in green on a cream pill, like the signboard lettering
rf = font('georgiab.ttf', 50); rw = d.textlength('Restaurant', font=rf)
d.rounded_rectangle([(W - rw) / 2 - 30, 214, (W + rw) / 2 + 30, 290], radius=38, fill=CREAM)
center('Restaurant', 222, rf, LEAF)

center('Scan for our menu', 428, font('georgiai.ttf', 92), TERRA)
center('Categories · search · make a table list', 540, font('segoeui.ttf', 42), '#5A4A42')

# QR in a white rounded panel
qsize = 720
qimg = Image.open(os.path.join(out, 'menu-qr.png')).convert('RGB').resize((qsize, qsize), Image.NEAREST)
px = (W - qsize) // 2; py = 682
d.rounded_rectangle([px - 34, py - 34, px + qsize + 34, py + qsize + 34], radius=40, fill='#ffffff', outline=GOLD, width=6)
card.paste(qimg, (px, py))

center('Open your phone camera and point it here', py + qsize + 62, font('segoeui.ttf', 40), INK)

# pure veg line
f = font('segoeuib.ttf', 46); s = 46; gap = 18; label = '100% Pure Vegetarian'
total = s + gap + d.textlength(label, font=f)
x = (W - total) / 2; y = 1546
vegmark(x, y + 6, s); d.text((x + s + gap, y - 2), label, font=f, fill=VEG)

# bottom band: hours + table number to write in
d.rectangle([0, H - 110, W, H], fill=INK); d.rectangle([0, H - 116, W, H - 108], fill=GOLD)
center('Open daily 9 AM – 10:15 PM   ·   Table  ______', H - 86, font('segoeuib.ttf', 40), '#ffffff')

card.save(os.path.join(out, 'table-card-A6.png'), dpi=(300, 300))
card.save(os.path.join(out, 'table-card-A6.pdf'), resolution=300)
print('saved', sorted(os.listdir(out)))
