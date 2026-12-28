"""Makes the guide's pictures. Usage: python3 crops.py <xilnex report screenshot> <xilnex search screenshot> <tool start.png> <tool dashboard.png>
The tool pictures use made-up sales. The Xilnex pictures leave out the login, other reports and real sales rows."""
import sys, os
from PIL import Image, ImageDraw
OUT = os.path.dirname(os.path.abspath(__file__))
RED = (249, 66, 58)
rep, find, start, dash = (Image.open(p).convert('RGB') for p in sys.argv[1:5])

def save(im, name): im.save(os.path.join(OUT, name + '.jpg'), quality=88)
def ring(im, box, w=5): ImageDraw.Draw(im).rounded_rectangle(box, radius=10, outline=RED, width=w)
def up(im, k): return im.resize((im.width * k, im.height * k), Image.LANCZOS)

# Xilnex: search box
c = up(find.crop((0, 8, 400, 112)), 3); ring(c, (3*68, 3*58, 3*396, 3*96)); save(c, 'x-search')
# Xilnex: the one report staff need (other reports and the Delete button, which staff don't see, are left out)
c = Image.new('RGB', (300, 104), find.getpixel((1100, 230)))
c.paste(find.crop((650, 116, 800, 178)), (0, 0)); c.paste(find.crop((655, 288, 670, 314)), (5, 66)); c.paste(find.crop((717, 288, 920, 314)), (26, 66))
c = up(c, 3); ring(c, (3*21, 3*64, 3*232, 3*92)); save(c, 'x-report')
# Xilnex: filters and the export line (marked in the guide with CSS)
save(up(rep.crop((12, 95, 372, 505)), 3), 'x-fields')
save(up(rep.crop((12, 560, 612, 665)), 2), 'x-export')
# The tool (2x screenshots: page pixels times 2)
def tool(im, x, y, w, h): return im.crop(tuple(int(v*2) for v in (x, y, x+w, y+h)))
c = tool(start, 256, 90, 1000, 330); save(c, 't-start')
save(tool(dash, 256, 210, 1000, 650), 't-top')
save(tool(dash, 256, 1328, 1000, 890), 't-more')
save(tool(dash, 256, 860, 1000, 275), 't-check')
c = tool(dash, 256, 210, 1000, 120); save(c, 't-result')
