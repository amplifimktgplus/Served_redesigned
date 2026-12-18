"""tools/amplifi.py: the font for the parent company's sign-off at the foot of every Served. page (user, 18 Dec 2026:
"Powered by Amplifi Marketing Plus", so it is plain that Served. is Amplifi's own brand).

The user's lockup (refs/client/amplifi-lockup-ref.png, from their "Amplifi Rebranding.png") is set in Sora, the Amplifi+
rebrand's typeface: an overlay of Sora on it matches letter for letter. Its small capitals are Sora Regular, tracked about
.05-.066em; the "amplifi" is Sora SemiBold at 2.55 times their size; the plus is a square, .487em of the "amplifi" wide,
with arms .132em thick, cream #fffaf1 letters and an orange #e46215 plus. chrome.css (.ftr__amp) rebuilds it from those
measurements in live text, so it stays sharp at any size and reads as text.

This cuts refs/fonts/sora-var.woff2 (Sora, Google Fonts, SIL Open Font License 1.1; its copyright line is kept) down to
the letters of "Powered by Amplifi Marketing Plus", weight axis included, into src/assets/fonts/sora-amp.woff2. Ligatures
are left out, so "fi" stays two letters as in the lockup.
Run: python3 -I -B tools/amplifi.py"""
import os
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_SRC = os.path.join(ROOT, "refs/fonts/sora-var.woff2")
FONT_OUT = os.path.join(ROOT, "src/assets/fonts/sora-amp.woff2")

text = "Powered by Amplifi Marketing Plus"
opts = subset.Options()
opts.flavor = "woff2"
opts.layout_features = ["kern"]
opts.name_IDs = ["*"]
font = TTFont(FONT_SRC, recalcTimestamp=False)  # same bytes on every run
sub = subset.Subsetter(opts)
sub.populate(text=text + text.upper())
sub.subset(font)
font.flavor = "woff2"
font.save(FONT_OUT)
print(f"{os.path.relpath(FONT_OUT, ROOT)}: {len(font.getGlyphOrder())} glyphs, {os.path.getsize(FONT_OUT) / 1024:.1f} KB")
