"""Generate the sample upload files in public/samples (original text, written for this demo)."""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem, PageBreak
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "samples"
OUT.mkdir(parents=True, exist_ok=True)

ss = getSampleStyleSheet()
h1 = ParagraphStyle("h1", parent=ss["Heading1"], fontSize=20, spaceAfter=10)
h2 = ParagraphStyle("h2", parent=ss["Heading2"], fontSize=14, spaceBefore=12, spaceAfter=6)
body = ParagraphStyle("b", parent=ss["BodyText"], fontSize=10.5, leading=15)

def P(t): return Paragraph(t, body)
def L(items): return ListFlowable([ListItem(P(i), leftIndent=12) for i in items], bulletType="bullet", start="•")

story = [
    Paragraph("Chapter 3: The Water Cycle", h1),
    P("The water cycle describes how water moves continuously between the oceans, the atmosphere and the land. "
      "It is driven by energy from the Sun and by gravity. Understanding the water cycle is important because it controls "
      "the supply of fresh water, shapes weather and climate, and moves heat around the planet."),
    Paragraph("3.1 Evaporation and Transpiration", h2),
    P("Evaporation is the process in which liquid water changes into water vapor when it absorbs heat energy. "
      "Most evaporation happens from the surface of the oceans, which cover about 71 percent of the Earth. "
      "Transpiration is the release of water vapor from the leaves of plants through small pores called stomata. "
      "Together, evaporation and transpiration are often called evapotranspiration."),
    P("The rate of evaporation increases when temperatures are high, when the air is dry and when wind removes moist air from the surface. "
      "For example, a puddle dries much faster on a hot, windy afternoon than on a cool, still morning."),
    Paragraph("3.2 Condensation and Cloud Formation", h2),
    P("Condensation is the change of water vapor back into liquid water droplets when air cools. "
      "As warm, moist air rises, it expands and cools. When it cools to its dew point, the vapor condenses onto tiny particles of dust or salt, "
      "which are known as condensation nuclei. Billions of these droplets together form clouds."),
    L(["Cumulus clouds form when warm air rises quickly on sunny days.",
       "Stratus clouds form in flat layers when a large mass of air cools slowly.",
       "Cirrus clouds form high in the atmosphere and are made of ice crystals."]),
    PageBreak(),
    Paragraph("3.3 Precipitation", h2),
    P("Precipitation is any form of water that falls from clouds to the ground, including rain, snow, sleet and hail. "
      "Precipitation happens when cloud droplets collide and grow until they are too heavy to stay in the air. "
      "The type of precipitation depends mainly on the temperature of the air between the cloud and the ground."),
    Paragraph("3.4 Collection, Infiltration and Runoff", h2),
    P("After precipitation, water collects in oceans, lakes, rivers and underground stores. "
      "Infiltration is the movement of water from the surface into the soil. Water that soaks deep into the ground becomes groundwater, "
      "which is stored in porous rocks called aquifers. Surface runoff is water that flows over the land into streams and rivers when the ground "
      "cannot absorb it fast enough."),
    P("Human activity changes these processes. Cities covered in concrete and tarmac reduce infiltration and increase surface runoff, "
      "which raises the risk of flooding. Therefore, many cities now use green roofs and permeable paving to slow water down."),
    Paragraph("Summary", h2),
    L(["The Sun's energy drives evaporation and transpiration.",
       "Cooling air causes condensation, which forms clouds.",
       "Precipitation returns water to the surface, where it is stored, infiltrates the ground or becomes runoff.",
       "The water cycle is a closed system: the total amount of water on Earth stays almost constant."]),
]
SimpleDocTemplate(str(OUT / "water-cycle-sample.pdf"), pagesize=A4, title="The Water Cycle (sample)",
                  leftMargin=60, rightMargin=60, topMargin=60, bottomMargin=60).build(story)

# --- a "photo of a textbook page" PNG for OCR ---------------------------------
font_dir = ROOT / "node_modules" / "dejavu-fonts-ttf" / "ttf"
serif = ImageFont.truetype(str(font_dir / "DejaVuSerif.ttf"), 30)
bold = ImageFont.truetype(str(font_dir / "DejaVuSerif-Bold.ttf"), 44)
sub = ImageFont.truetype(str(font_dir / "DejaVuSerif-Bold.ttf"), 34)
W, H = 1400, 1500
img = Image.new("RGB", (W, H), (250, 248, 240))
d = ImageDraw.Draw(img)
y = 90
d.text((90, y), "Plate Tectonics", font=bold, fill=(25, 25, 25)); y += 100
paras = [
    ("Plate tectonics is the theory that the outer shell of the Earth is divided into large, rigid plates that move slowly over the mantle.", False),
    ("The plates move only a few centimeters each year, about as fast as fingernails grow.", False),
    ("Types of Plate Boundary", True),
    ("A divergent boundary is a place where two plates move apart and new crust is created, such as the Mid-Atlantic Ridge.", False),
    ("A convergent boundary is a place where two plates move towards each other. One plate may sink beneath the other in a process called subduction.", False),
    ("A transform boundary is a place where two plates slide past each other, which often causes earthquakes, as along the San Andreas Fault.", False),
]
import textwrap
for text, is_head in paras:
    if is_head:
        y += 20
        d.text((90, y), text, font=sub, fill=(25, 25, 25)); y += 70
        continue
    for line in textwrap.wrap(text, 62):
        d.text((90, y), line, font=serif, fill=(40, 40, 40)); y += 46
    y += 26
img = img.rotate(0.8, resample=Image.BICUBIC, expand=False, fillcolor=(250, 248, 240)).filter(ImageFilter.GaussianBlur(0.6))
img.save(OUT / "plate-tectonics-photo.png", optimize=True)
print("samples written to", OUT)
