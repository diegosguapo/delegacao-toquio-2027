from PIL import Image, ImageDraw
S = 2048  # desenha grande e reduz (bordas suaves)
def grad(stops):
    g = Image.new('RGB', (1, S))
    for y in range(S):
        t = y / (S - 1)
        for (a, ca), (b, cb) in zip(stops, stops[1:]):
            if a <= t <= b:
                k = (t - a) / (b - a); g.putpixel((0, y), tuple(round(x + (z - x) * k) for x, z in zip(ca, cb))); break
    return g.resize((S, S))
def bez(p0, p1, p2, n=60):
    return [tuple((1-t)**2*p0[i] + 2*(1-t)*t*p1[i] + t*t*p2[i] for i in range(2)) for t in (j/n for j in range(n+1))]
def shape(img, pts, fill):
    m = Image.new('L', (S, S), 0); ImageDraw.Draw(m).polygon(pts, fill=255); img.paste(fill, (0, 0), m); return m
img = grad([(0, (26, 38, 82)), (.45, (112, 74, 130)), (.72, (240, 128, 104)), (1, (255, 196, 140))])
d = ImageDraw.Draw(img)
d.ellipse((S*.26, S*.13, S*.74, S*.61), fill=(236, 74, 56))  # sol nascente
# Fuji: encostas côncavas e cume achatado
left = bez((-S*.06, S*.86), (S*.27, S*.70), (S*.415, S*.34))
right = bez((S*.585, S*.34), (S*.73, S*.70), (S*1.06, S*.86))
mount = left + [(S*.46, S*.355), (S*.50, S*.335), (S*.545, S*.355)] + right + [(S*1.06, S), (-S*.06, S)]
mask = shape(img, mount, grad([(0, (62, 86, 156)), (.4, (62, 86, 156)), (.85, (24, 36, 80)), (1, (24, 36, 80))]))
# neve: recorte irregular limitado ao contorno da montanha
snow = Image.new('L', (S, S), 0)
edge = [(0, .50), (.34, .50), (.385, .56), (.42, .485), (.465, .585), (.505, .50), (.55, .60), (.585, .49), (.62, .555), (.66, .49), (1, .49)]
ImageDraw.Draw(snow).polygon([(0, 0), (S, 0)] + [(x*S, y*S) for x, y in reversed(edge)], fill=255)
from PIL import ImageChops
img.paste((252, 250, 246), (0, 0), ImageChops.multiply(mask, snow))
# névoa/colinas na base
shape(img, bez((-S*.05, S*.85), (S*.25, S*.76), (S*.55, S*.87)) + bez((S*.55, S*.87), (S*.82, S*.95), (S*1.05, S*.82)) + [(S*1.05, S), (-S*.05, S)], (16, 23, 52))
img = img.resize((512, 512), Image.LANCZOS)
img.save('site/icon.png', optimize=True)
