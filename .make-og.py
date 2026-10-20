"""Generate a 1200x630 Open Graph share image for the portfolio."""

from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
BG = (251, 248, 243)
INK = (31, 28, 24)
MUTED = (111, 103, 92)
ACCENT = (255, 122, 0)
ACCENT_INK = (194, 90, 0)
LINE = (231, 221, 208)

F = "C:/Windows/Fonts/"
georgia_b = ImageFont.truetype(F + "georgiab.ttf", 46)
georgia_i = ImageFont.truetype(F + "georgiai.ttf", 46)
seg = ImageFont.truetype(F + "segoeui.ttf", 20)
seg_b = ImageFont.truetype(F + "segoeuib.ttf", 22)
seg_sm = ImageFont.truetype(F + "segoeui.ttf", 17)
cons_b = ImageFont.truetype(F + "consolab.ttf", 14)

canvas = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(canvas)

# --- soft accent wash, upper right -------------------------------------------
wash = Image.new("L", (W, H), 0)
wd = ImageDraw.Draw(wash)
wd.ellipse([760, -260, 1420, 400], fill=90)
wd.ellipse([-200, 420, 380, 900], fill=40)
wash = wash.filter(ImageFilter.GaussianBlur(110))
canvas.paste(Image.new("RGB", (W, H), ACCENT), (0, 0), wash)


def rounded(img, radius):
    """Return a copy of img with rounded corners (alpha mask)."""
    img = img.convert("RGB")
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, img.size[0] - 1, img.size[1] - 1],
                                           radius=radius, fill=255)
    out = img.copy()
    out.putalpha(mask)
    return out


def shadowed(base, card, pos, blur=26, offset=(0, 14), alpha=70):
    """Composite `card` (RGBA) onto `base` with a soft drop shadow."""
    x, y = pos
    sh = Image.new("L", base.size, 0)
    mask = card.split()[-1]
    sh.paste(mask, (x + offset[0], y + offset[1]))
    sh = sh.filter(ImageFilter.GaussianBlur(blur)).point(lambda p: min(p, alpha))
    base.paste(Image.new("RGB", base.size, (20, 16, 12)), (0, 0), sh)
    base.paste(card, (x, y), card)


def tracked(d, xy, text, font, fill, spacing=2):
    """Draw text with manual letter-spacing."""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + spacing
    return x


# --- brand mark ---------------------------------------------------------------
draw.rounded_rectangle([80, 74, 128, 122], radius=14, fill=ACCENT)
draw.text((104, 98), "J", font=ImageFont.truetype(F + "georgiab.ttf", 34),
          fill=(255, 255, 255), anchor="mm")
draw.text((144, 84), "Joshua", font=seg_b, fill=INK)
draw.text((144, 110), "Web Developer", font=seg_sm, fill=MUTED)

# --- eyebrow ------------------------------------------------------------------
draw.ellipse([80, 182, 87, 189], fill=(47, 125, 79))
tracked(draw, (96, 176), "4TH-YEAR IT STUDENT  ·  OPEN FOR OJT / INTERNSHIP",
        cons_b, ACCENT_INK, spacing=1.6)

# --- headline -----------------------------------------------------------------
lines = [("I build fast websites", georgia_b),
         ("and apps that work", georgia_b),
         ("offline.", georgia_i)]
ty = 236
for text, font in lines:
    draw.text((80, ty), text, font=font, fill=ACCENT_INK if text == "offline." else INK)
    ty += 58

# --- subline ------------------------------------------------------------------
draw.line([80, ty + 22, 560, ty + 22], fill=LINE, width=2)
draw.text((80, ty + 44), "Don Honorio Ventura State University  ·  Candaba, Pampanga",
          font=seg, fill=MUTED)

# --- right: browser card with the live storefront -----------------------------
bw, bh = 470, 294
shot = Image.open("images/cloud-nine-hero.png").convert("RGB")
scale = bw / shot.width
shot = shot.resize((bw, int(shot.height * scale)), Image.LANCZOS)
shot = shot.crop((0, 0, bw, bh))

card = Image.new("RGBA", (bw, bh + 30), (255, 255, 255, 255))
card.paste(shot, (0, 30))
cd = ImageDraw.Draw(card)
cd.line([0, 29, bw, 29], fill=LINE, width=1)
for i, col in enumerate([(231, 221, 208)] * 3):
    cx = 18 + i * 15
    cd.ellipse([cx - 4, 11, cx + 4, 19], fill=col)
cd.rounded_rectangle([70, 8, 300, 23], radius=7, fill=(244, 239, 230))
cd.text((80, 15), "cloud-nine-milk-tea.vercel.app", font=ImageFont.truetype(F + "consola.ttf", 11),
        fill=MUTED, anchor="lm")
card = rounded(card, 16)

shadowed(canvas, card, (648, 128))

# --- right: phone card with the capstone app ---------------------------------
pw = 128
ph = 268
phone_img = Image.open("images/agrisense-app.jpg").convert("RGB")
pscale = pw / phone_img.width
phone_img = phone_img.resize((pw, int(phone_img.height * pscale)), Image.LANCZOS)
phone_img = phone_img.crop((0, 0, pw, ph))

frame = Image.new("RGBA", (pw + 14, ph + 14), (31, 28, 24, 255))
frame.paste(phone_img, (7, 7))
# round the inner screen corners
inner_mask = Image.new("L", (pw, ph), 0)
ImageDraw.Draw(inner_mask).rounded_rectangle([0, 0, pw - 1, ph - 1], radius=14, fill=255)
screen = frame.crop((7, 7, 7 + pw, 7 + ph))
screen.putalpha(inner_mask)
frame.paste(screen, (7, 7))
frame = rounded(frame, 22)

shadowed(canvas, frame, (596, 306), blur=22, offset=(0, 10), alpha=80)

canvas.save("images/og.jpg", "JPEG", quality=88, optimize=True, progressive=True)
print("wrote images/og.jpg", canvas.size)
