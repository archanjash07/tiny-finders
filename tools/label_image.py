"""Ask a vision LLM where the objects are. Run on your computer, never inside the app.
Setup: pip install anthropic pillow   and set ANTHROPIC_API_KEY
Use:   python tools/label_image.py assets/table.jpg
"""
import base64, io, sys
import anthropic
from PIL import Image

img = Image.open(sys.argv[1]).convert("RGB")
img.thumbnail((1500, 1500))
buf = io.BytesIO()
img.save(buf, "JPEG")
w, h = img.size

prompt = (
    f"This image is {w}x{h} pixels. List clearly visible objects a young child would know. "
    'Return only JSON: [{"name": "bottle", "box": [left, top, width, height]}] '
    "with box values as fractions of the image from 0 to 1."
)
reply = anthropic.Anthropic().messages.create(
    model="claude-sonnet-5-6",
    max_tokens=2000,
    messages=[{"role": "user", "content": [
        {"type": "image", "source": {"type": "base64", "media_type": "image/jpeg",
                                     "data": base64.b64encode(buf.getvalue()).decode()}},
        {"type": "text", "text": prompt},
    ]}],
)
print("aspect:", round(w / h, 3))
print("".join(b.text for b in reply.content if b.type == "text"))
