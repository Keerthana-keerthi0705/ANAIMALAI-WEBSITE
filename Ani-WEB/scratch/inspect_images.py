import os
from PIL import Image

image_dir = r"c:\Users\sit24\OneDrive\Desktop\Ani-WEB\assets\images"
files = [f for f in os.listdir(image_dir) if f.lower().endswith(('.png', '.jpg', '.jpeg'))]

print(f"Total images found: {len(files)}")
for f in sorted(files, key=lambda x: int(x.replace('img', '').split('.')[0]) if x.replace('img', '').split('.')[0].isdigit() else 999):
    path = os.path.join(image_dir, f)
    with Image.open(path) as img:
        print(f"{f}: format={img.format}, size={img.size}, mode={img.mode}")
