"""Refresh checked-in website assets from approved App Store screens and App fonts.

Run build first so font subsets include the current localized page copy.
Requires fonttools, brotli and pillow. These are build-time tools, not site dependencies.
"""
from html import escape
from html.parser import HTMLParser
from pathlib import Path
import argparse
import re
import shutil
import subprocess
import sys

from fontTools import subset
from fontTools.ttLib import TTCollection
from PIL import Image


class PageText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.in_data_block = False

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style"}:
            self.in_data_block = True

    def handle_endtag(self, tag):
        if tag in {"script", "style"}:
            self.in_data_block = False

    def handle_data(self, value):
        if not self.in_data_block:
            self.parts.append(value)


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--app-root", type=Path, default=Path(__file__).resolve().parents[3])
parser.add_argument("--fonts-only", action="store_true", help="Update text coverage without rewriting approved screenshots")
parser.add_argument("--version", help="Explicit NAS App Store package version")
parser.add_argument("--revision", help="Explicit NAS package revision, e.g. r02")
args = parser.parse_args()
app = args.app_root
site = app / "projects/website"
assets = site / "static/assets"
locales = [("zh-Hans", "zh-Hans", "", 0, "sc"), ("zh-Hant", "zh-Hant", "zh-Hant", 1, "tc"),
           ("en", "en-US", "en", 0, "en"), ("ja", "ja", "ja", 2, "j"), ("ko", "ko", "ko", 3, "k")]
if not args.fonts_only:
    if not args.version or not args.revision:
        parser.error('Screenshot refresh requires --version and --revision; never infer latest')
    sys.path.insert(0, str(app / 'scripts/assets'))
    from app_store_assets import package, verify
    source_package = package(args.version, args.revision)
    verify(source_package)
    raw = source_package / 'sources/raw-screenshots'
    nfc_template = (source_package / 'sources/artwork/nfc-quick-record.svg').read_text()
# The SVG is the already approved NFC composition; only its labels are localized.
water = {"zh-Hans": "饮水", "zh-Hant": "飲水", "en": "Water", "ja": "水分", "ko": "수분"}
for locale, store_locale, prefix, face, suffix in locales:
    if args.fonts_only:
        continue
    dest = assets / "home" / locale
    dest.mkdir(parents=True, exist_ok=True)
    for name in ["01-today", "02-record-types", "03-custom-record", "04-warehouse", "ipad-today"]:
        source = raw / store_locale / f"{name}.png"
        if name == "ipad-today":
            source = raw / "ipad" / store_locale / "01-today.png"
        with Image.open(source) as image:
            image = image.convert("RGB")
            width = 900 if name == "ipad-today" else 660
            image = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
            image.save(dest / f"{name}.png", "PNG", optimize=True)
            (dest / f"{name}.webp").unlink(missing_ok=True)
    nfc = nfc_template.replace("{{PET_NAME}}", "乔治").replace("{{RECORD_TITLE}}", water[locale]).replace("{{AMOUNT}}", "180").replace("{{UNIT}}", "ml")
    nfc = re.sub(r"<title id=\"title\">.*?</title>", f'<title id="title">Petter Days · NFC · {escape(water[locale])}</title>', nfc)
    nfc = re.sub(r"<desc id=\"desc\">.*?</desc>", '<desc id="desc">NFC feature illustration</desc>', nfc)
    (dest / "nfc.svg").write_text(nfc)

font_dir = assets / "fonts"
font_dir.mkdir(exist_ok=True)
collection = app / "projects/iOS/Sources/PetterDaysApp/Resources/Fonts/PetterDaysRounded-Bold.ttc"
# English gets a dedicated Latin subset so English visitors do not download CJK glyphs.
texts = {"sc": [], "tc": [], "en": [], "j": [], "k": []}
for locale, store_locale, prefix, face, suffix in locales:
    pages = [site / "dist" / prefix / p for p in ["index.html", "privacy/index.html", "privacy/choices/index.html", "terms/index.html", "support/index.html"]]
    guide_dir = site / "dist" / prefix / "guide"
    if guide_dir.exists():
        pages.extend(guide_dir.rglob("*.html"))
    for page in pages:
        reader = PageText()
        reader.feed(page.read_text())
        texts[suffix].extend(reader.parts)
    extra = "NFC 180 ml 0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz"
    texts[suffix].append(extra if suffix == "en" else "乔治 " + extra)

town = site / "town/public"
texts["town"] = [p.read_text() for p in town.rglob("*") if p.suffix in [".html", ".css", ".js"] and p.name != "qr.js"]
texts["town"].append("".join(chr(i) for i in range(32, 127)) + "。？《》“”‘’（）、，！·—～…×￥")
for face, suffix, family_suffix in [(0, "sc", "SC"), (1, "tc", "TC"), (0, "en", "EN"), (2, "j", "J"), (3, "k", "K"), (0, "town", "Town")]:
    # One face at a time avoids retaining the large original TTC in memory.
    font = TTCollection(collection, lazy=True).fonts[face]
    font.recalcTimestamp = False
    text = "".join(texts[suffix])
    available = font.getBestCmap()
    # Decorative symbols may use the system fallback; locale letters must exist.
    missing = {char for char in text if char.isalnum() and ord(char) not in available}
    if missing:
        raise RuntimeError(f"Rounded font {suffix} is missing characters: {sorted(missing)}")
    options = subset.Options()
    options.flavor = "woff2"
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14, 16, 17]
    options.name_legacy = True
    options.name_languages = [0x409]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text="".join(char for char in text if ord(char) in available))
    subsetter.subset(font)
    family = f"Petter Days Web Rounded {family_suffix}"
    postscript = f"PetterDaysWebRounded{family_suffix}-Bold"
    replacements = {1: family, 2: "Bold", 3: postscript, 4: family + " Bold", 6: postscript, 16: family, 17: "Bold"}
    for record in font["name"].names:
        if record.nameID in replacements:
            record.string = replacements[record.nameID].encode(record.getEncoding())
    if "CFF " in font:
        cff = font["CFF "].cff
        cff.fontNames = [postscript]
        cff.topDictIndex[0].FullName = family + " Bold"
        cff.topDictIndex[0].FamilyName = family
    font.flavor = "woff2"
    path = town / "assets/rounded.woff2" if suffix == "town" else font_dir / f"rounded-{suffix}.woff2"
    font.save(path)
    print(f"{path.relative_to(site)}: {path.stat().st_size:,} bytes")
shutil.copyfile(app / "projects/iOS/Sources/PetterDaysApp/Resources/Fonts/ResourceHanRounded-OFL.txt", font_dir / "OFL.txt")
print("Refreshed 6 licensed rounded font subsets." if args.fonts_only else "Refreshed 25 PNG screens, 5 localized NFC illustrations and 6 licensed rounded font subsets.")
if not args.fonts_only:
    subprocess.run([sys.executable, str(site / "scripts/prepare-web-images.py")], check=True)
