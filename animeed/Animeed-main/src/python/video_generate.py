import os
import subprocess
import time

# ---------------------------------------
# CREATE OUTPUT FOLDER (SAFE)
# ---------------------------------------
os.makedirs("generated_videos", exist_ok=True)

# ---------------------------------------
# CHECK anime_temp exists
# ---------------------------------------
if not os.path.exists("anime_temp"):
    raise Exception("anime_temp folder missing")

# ---------------------------------------
# COLLECT IMAGES
# ---------------------------------------
images = sorted([
    f for f in os.listdir("anime_temp")
    if f.endswith(".png")
])

if not images:
    raise Exception("No scene images found")

print("FOUND IMAGES:", images)

# ---------------------------------------
# CREATE LIST.TXT INSIDE anime_temp
# IMPORTANT: ONLY FILE NAMES (NO anime_temp/)
# ---------------------------------------
list_path = os.path.join("anime_temp", "list.txt")

with open(list_path, "w") as f:
    for img in images:
        f.write(f"file '{img}'\n")
        f.write("duration 2\n")

# ---------------------------------------
# OUTPUT FILE
# ---------------------------------------
timestamp = int(time.time())
output = f"generated_videos/anime_{timestamp}.mp4"

# ---------------------------------------
# RUN FFMPEG FROM INSIDE anime_temp
# THIS FIXES DOUBLE anime_temp BUG
# ---------------------------------------
subprocess.run([
    "ffmpeg",
    "-y",
    "-f", "concat",
    "-safe", "0",
    "-i", "list.txt",
    "-pix_fmt", "yuv420p",
    "../" + output
], cwd="anime_temp")

print("VIDEO_PATH:", output)
