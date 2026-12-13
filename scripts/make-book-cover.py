"""Build the recipe book image for the Books page from the first page of the PDF.

Runs in the deploy workflow before each build, so the image always matches the
current PDF (its cover shows the recipe count and last-updated date).

Usage: python scripts/make-book-cover.py "public/assets/My Recipe Book.pdf" public/images/my-recipe-book-cover.webp
Needs: pip install pypdfium2 pillow
"""
import sys
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageFilter

pdf_path, out_path = sys.argv[1], sys.argv[2]
W, H = 924, 1200                      # 2x the 462x600 Total Fitness image

page = pdfium.PdfDocument(pdf_path)[0]
cover = page.render(scale=3).to_pil().convert("RGB")

# Book size inside the canvas, keeping the page's aspect ratio.
book_h = 1060
book_w = round(book_h * cover.width / cover.height)
cover = cover.resize((book_w, book_h), Image.LANCZOS)
x0 = (W - book_w) // 2 - 10
y0 = (H - book_h) // 2 - 16

canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))

# Soft shadow under the book.
shadow = Image.new("L", (W, H), 0)
ImageDraw.Draw(shadow).rounded_rectangle((x0 + 22, y0 + 34, x0 + book_w + 20, y0 + book_h + 26), 18, fill=150)
shadow = shadow.filter(ImageFilter.GaussianBlur(26))
canvas.paste(Image.new("RGBA", (W, H), (15, 30, 51, 255)), (0, 0), shadow)

# Page block peeking out on the right and bottom.
pages = ImageDraw.Draw(canvas)
for i, shade in enumerate((226, 236, 246)):
    off = 12 - i * 4
    pages.rounded_rectangle((x0 + off, y0 + off, x0 + book_w + off, y0 + book_h + off), 10, fill=(shade, shade - 4, shade - 10, 255))

# Cover with slightly rounded corners.
mask = Image.new("L", (book_w, book_h), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, book_w - 1, book_h - 1), 10, fill=255)
canvas.paste(cover, (x0, y0), mask)

# Spine: a dark hinge line with a highlight, like a hardcover.
spine = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sd = ImageDraw.Draw(spine)
for dx in range(34):
    t = dx / 34
    alpha = int(70 * (1 - t) ** 1.6)
    sd.line((x0 + dx, y0 + 2, x0 + dx, y0 + book_h - 3), fill=(30, 20, 10, alpha))
sd.line((x0 + 20, y0 + 2, x0 + 20, y0 + book_h - 3), fill=(255, 255, 255, 60), width=2)
sd.line((x0 + 23, y0 + 2, x0 + 23, y0 + book_h - 3), fill=(0, 0, 0, 40), width=2)
canvas = Image.alpha_composite(canvas, spine)

canvas.save(out_path, "WEBP", quality=86, method=6)
print(out_path, canvas.size)
