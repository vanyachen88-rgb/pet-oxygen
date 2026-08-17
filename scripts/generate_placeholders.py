import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT = "/home/claude/pet-oxygen/public/images"
os.makedirs(OUT, exist_ok=True)

CJK_BOLD = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
CJK_REGULAR = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"

PRIMARY_700 = (69, 107, 55)
PRIMARY_500 = (102, 155, 82)
PRIMARY_300 = (163, 203, 147)
PRIMARY_100 = (225, 238, 218)
BG_SOFT = (242, 248, 238)
ACCENT_400 = (248, 189, 151)
WHITE = (255, 255, 255)
TEXT_DARK = (51, 57, 44)


def font(path, size):
    return ImageFont.truetype(path, size)


def vertical_gradient(size, top, bottom):
    w, h = size
    base = Image.new("RGB", size, top)
    draw = ImageDraw.Draw(base)
    for y in range(h):
        ratio = y / h
        r = int(top[0] + (bottom[0] - top[0]) * ratio)
        g = int(top[1] + (bottom[1] - top[1]) * ratio)
        b = int(top[2] + (bottom[2] - top[2]) * ratio)
        draw.line([(0, y), (w, y)], fill=(r, g, b))
    return base


def draw_breath_rings(draw, cx, cy, base_r, color, count=3, width=3):
    for i in range(count):
        r = base_r + i * 46
        bbox = [cx - r, cy - r, cx + r, cy + r]
        draw.ellipse(bbox, outline=color, width=width)


def draw_oxygen_icon(img, cx, cy, scale=1.0, color=PRIMARY_500):
    draw = ImageDraw.Draw(img)
    # droplet shape approximated with polygon + circle
    r = int(46 * scale)
    top = (cx, cy - int(70 * scale))
    draw.ellipse([cx - r, cy - r + int(20 * scale), cx + r, cy + r + int(20 * scale)], fill=color)
    draw.polygon(
        [top, (cx - int(40 * scale), cy - int(6 * scale)), (cx + int(40 * scale), cy - int(6 * scale))],
        fill=color,
    )


def paw_pattern(img, color, alpha=26):
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    w, h = img.size
    step = 140
    for y in range(-step, h + step, step):
        for x in range(-step, w + step, step):
            r = 6
            offset = 18 if (x // step) % 2 == 0 else -18
            cx, cy = x + offset, y
            draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color + (alpha,))
            draw.ellipse([cx - 20 - r, cy - 14 - r, cx - 20 + r, cy - 14 + r], fill=color + (alpha,))
            draw.ellipse([cx + 20 - r, cy - 14 - r, cx + 20 + r, cy - 14 + r], fill=color + (alpha,))
    img.paste(Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"), (0, 0))


def center_text(draw, text, f, cx, cy, fill):
    bbox = draw.textbbox((0, 0), text, font=f)
    w = bbox[2] - bbox[0]
    h = bbox[3] - bbox[1]
    draw.text((cx - w / 2, cy - h / 2 - bbox[1]), text, font=f, fill=fill)


def make_card_image(path, size, title, subtitle, bg_top=PRIMARY_100, bg_bottom=BG_SOFT, icon_color=PRIMARY_500, tag=None):
    img = vertical_gradient(size, bg_top, bg_bottom)
    draw = ImageDraw.Draw(img)
    w, h = size
    cx, cy = w // 2, int(h * 0.42)
    draw_breath_rings(draw, cx, cy, 60, (255, 255, 255), count=3, width=2)
    draw_oxygen_icon(img, cx, cy, scale=1.1, color=icon_color)
    draw = ImageDraw.Draw(img)

    f_title = font(CJK_BOLD, int(h * 0.075))
    f_sub = font(CJK_REGULAR, int(h * 0.045))
    center_text(draw, title, f_title, cx, int(h * 0.72), TEXT_DARK)
    center_text(draw, subtitle, f_sub, cx, int(h * 0.82), PRIMARY_700)

    if tag:
        f_tag = font(CJK_BOLD, int(h * 0.038))
        tb = draw.textbbox((0, 0), tag, font=f_tag)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        pad_x, pad_y = 22, 12
        box = [int(w * 0.06), int(h * 0.06), int(w * 0.06) + tw + pad_x * 2, int(h * 0.06) + th + pad_y * 2]
        draw.rounded_rectangle(box, radius=999, fill=WHITE)
        draw.text((box[0] + pad_x, box[1] + pad_y - tb[1]), tag, font=f_tag, fill=PRIMARY_700)

    img.save(path, quality=90)


# ---- Logo (square, transparent-ish on white) ----
logo = Image.new("RGB", (256, 256), WHITE)
d = ImageDraw.Draw(logo)
d.rounded_rectangle([0, 0, 255, 255], radius=56, fill=PRIMARY_500)
draw_oxygen_icon(logo, 128, 138, scale=1.5, color=WHITE)
logo.save(f"{OUT}/logo.png")

# ---- OG Cover ----
og = vertical_gradient((1200, 630), PRIMARY_700, PRIMARY_500)
d = ImageDraw.Draw(og)
draw_breath_rings(d, 950, 200, 80, (255, 255, 255), count=3, width=2)
draw_oxygen_icon(og, 950, 200, scale=1.6, color=WHITE)
d = ImageDraw.Draw(og)
f1 = font(CJK_BOLD, 74)
f2 = font(CJK_REGULAR, 34)
d.text((90, 230), "犬貓氧氣家", font=f1, fill=WHITE)
d.text((90, 330), "讓每一次呼吸，都安心在家完成", font=f2, fill=PRIMARY_100)
og.save(f"{OUT}/og-cover.jpg", quality=92)

# ---- Product images ----
make_card_image(
    f"{OUT}/product-oxycare-pro-30.jpg", (900, 675),
    "OxyCare Pro 30", "居家製氧機", tag="熱銷主力機型",
)
make_card_image(
    f"{OUT}/product-oxycare-mini-15.jpg", (900, 675),
    "OxyCare Mini 15", "攜帶式製氧機", tag="輕巧便攜",
    bg_top=PRIMARY_300, bg_bottom=(255, 255, 255), icon_color=PRIMARY_700,
)
make_card_image(
    f"{OUT}/product-oxygen-chamber.jpg", (900, 675),
    "0.6 坪氧氣艙", "恆溫恆濕全罩式", tag="術後照護首選",
    bg_top=(255, 224, 199), bg_bottom=BG_SOFT, icon_color=(221, 133, 86),
)

# ---- Blog covers ----
make_card_image(
    f"{OUT}/blog-cat-heart.jpg", (1200, 675),
    "貓咪心臟病", "居家氧氣照護指南", tag="疾病照護",
)
make_card_image(
    f"{OUT}/blog-post-surgery.jpg", (1200, 675),
    "術後恢復期", "氧氣艙照護重點", tag="術後照護",
    bg_top=(255, 224, 199), bg_bottom=BG_SOFT, icon_color=(221, 133, 86),
)
make_card_image(
    f"{OUT}/blog-senior-dog.jpg", (1200, 675),
    "老犬呼吸觀察", "徵兆別忽略", tag="高齡照護",
    bg_top=PRIMARY_300, bg_bottom=(255, 255, 255), icon_color=PRIMARY_700,
)

print("done")
