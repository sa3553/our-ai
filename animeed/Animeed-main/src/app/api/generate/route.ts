import { NextResponse } from "next/server";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = body.text || "Explain gravity simply";

    const root = process.cwd();

    const scenesPath = path.join(root, "anime_temp", "scenes.json");

    execSync(`python src/python/script_builder.py "${text}" "${scenesPath}"`,{stdio:"inherit"});


    // 2️⃣ RUN IMAGE GENERATOR
    execSync(`python src/python/sd_generate.py "${scenesPath}" anime_temp`,{stdio:"inherit"});

    // 3️⃣ RUN VIDEO GENERATOR
    execSync(`python src/python/video_generate.py`,{stdio:"inherit"});

    // 4️⃣ FIND LATEST VIDEO
    const folder = path.join(root,"generated_videos");
    const files = fs.readdirSync(folder).filter(f=>f.endsWith(".mp4"));
    const latest = files.sort().pop();

    return NextResponse.json({
      success:true,
      video:path.join(folder,latest||"")
    });

  } catch(e:any){
    return NextResponse.json({success:false,error:String(e)});
  }
}
