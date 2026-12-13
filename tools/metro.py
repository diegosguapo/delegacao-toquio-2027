import fitz, os
for name, src, w in [('tokyo','TOKYO',4200),('osaka','OSAKA',3400)]:
    page = fitz.open(rf'C:\Users\Guiganet_e-Sports09A\Desktop\MAPA METRO {src}.pdf')[0]
    z = w / page.rect.width
    pix = page.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
    out = f'src/metro-{name}.jpg'
    pix.pil_save(out, quality=84, optimize=True, progressive=True)
    print(name, pix.width, pix.height, os.path.getsize(out))
    from PIL import Image
    im = Image.open(out); im.thumbnail((1400, 1400)); im.save(f'tools/preview-{name}.jpg')
