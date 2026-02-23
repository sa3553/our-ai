import sys
import json
import os
import torch
from diffusers import StableDiffusionPipeline

if len(sys.argv) < 3:
    print("Usage: python sd_generate.py scenes.json output_dir")
    sys.exit(1)

SCENES_FILE = sys.argv[1]
OUTPUT_DIR = sys.argv[2]

os.makedirs(OUTPUT_DIR, exist_ok=True)

with open(SCENES_FILE, "r", encoding="utf-8") as f:
    scenes = json.load(f)

device = "cuda" if torch.cuda.is_available() else "cpu"

pipe = StableDiffusionPipeline.from_pretrained(
    "runwayml/stable-diffusion-v1-5",
    torch_dtype=torch.float16 if device == "cuda" else torch.float32
)

pipe = pipe.to(device)
pipe.safety_checker = None

BASE_STYLE = (
    "anime cinematic illustration, ultra detailed, dramatic lighting, "
    "studio ghibli inspired, depth of field, no text, no watermark, 4k"
)

for i, scene in enumerate(scenes, start=1):

    # ✅ SAFE FIELD DETECTION
    prompt_text = (
        scene.get("image_prompt")
        or scene.get("visual")
        or scene.get("description")
        or "anime cinematic scene"
    )

    full_prompt = f"{prompt_text}, {BASE_STYLE}"

    image = pipe(
        prompt=full_prompt,
        num_inference_steps=30,
        guidance_scale=7.5
    ).images[0]

    output_path = os.path.join(OUTPUT_DIR, f"scene_{i:03}.png")
    image.save(output_path)

    print(f"Saved: {output_path}")

