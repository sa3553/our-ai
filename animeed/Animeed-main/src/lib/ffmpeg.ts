import { execSync } from "child_process";
import path from "path";

export function renderVideo() {
  const outputPath = path.join(process.cwd(), "public", "final.mp4");

  execSync(
    `ffmpeg -y -f lavfi -i color=c=black:s=1280x720:d=10 \
     -vf "drawtext=text='Video Generated Successfully':fontcolor=white:fontsize=40:x=100:y=300" \
     ${outputPath}`,
    { stdio: "inherit" }
  );
}
