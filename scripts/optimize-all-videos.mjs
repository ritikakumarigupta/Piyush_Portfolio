import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import ffmpegStatic from "ffmpeg-static";

const ffmpeg = ffmpegStatic;
const videosDir = path.join(process.cwd(), "public", "uploads", "videos");

// Clean up any leftover test file
const testFile = path.join(videosDir, "dr_mittal_test.mp4");
if (fs.existsSync(testFile)) {
  try { fs.unlinkSync(testFile); } catch {}
}

const files = fs.readdirSync(videosDir).filter(f => f.endsWith(".mp4") && !f.startsWith("_temp_"));

console.log(`Found ${files.length} videos to inspect in ${videosDir}`);

let totalOriginalSize = 0;
let totalOptimizedSize = 0;

for (let i = 0; i < files.length; i++) {
  const filename = files[i];
  const fullPath = path.join(videosDir, filename);
  const origSize = fs.statSync(fullPath).size;
  const origSizeMb = (origSize / 1024 / 1024).toFixed(2);
  totalOriginalSize += origSize;

  console.log(`\n--------------------------------------------------`);
  console.log(`[${i + 1}/${files.length}] Checking: ${filename} (${origSizeMb} MB)`);

  // Probe with ffmpeg
  const probe = spawnSync(ffmpeg, ["-i", fullPath], { encoding: "utf-8" });
  const bitMatch = probe.stderr.match(/Duration: [^,]+.*?bitrate: (\d+) kb\/s/s);
  const resMatch = probe.stderr.match(/Video: .*?(\d{3,4})x(\d{3,4})/);
  const bitrate = bitMatch ? parseInt(bitMatch[1], 10) : 0;
  const width = resMatch ? parseInt(resMatch[1], 10) : 0;
  const height = resMatch ? parseInt(resMatch[2], 10) : 0;
  const is60Fps = probe.stderr.includes("60 fps") || probe.stderr.includes("59.94 fps");
  const isOver720p = Math.min(width, height) > 720;

  // Optimize if size > 4MB OR bitrate > 1650 kb/s OR 60 fps OR > 720p
  const needsOpt = origSize > 4 * 1024 * 1024 || bitrate > 1650 || is60Fps || isOver720p;

  if (!needsOpt) {
    console.log(`  -> Already web-stream optimal (${width}x${height}, ${bitrate} kb/s, ${origSizeMb} MB). Skipping.`);
    totalOptimizedSize += origSize;
    continue;
  }

  console.log(`  -> Optimizing (${width}x${height}, ${bitrate} kb/s, 60fps: ${is60Fps}) for zero-stall streaming...`);

  const tempOutPath = path.join(videosDir, `_temp_${filename}`);

  const start = Date.now();
  // Scale to max 720p on the shorter side with even dimensions, cap 30fps,
  // 2-sec keyframes (-g 60), maxrate 1350k + bufsize 2700k for smooth streaming on all mobile networks
  spawnSync(ffmpeg, [
    "-i", fullPath,
    "-vf", "scale='if(lt(iw,ih),min(720,iw),-2)':'if(lt(iw,ih),-2,min(720,ih))'",
    "-c:v", "libx264",
    "-profile:v", "high",
    "-level:v", "4.0",
    "-preset", "fast",
    "-r", "30",
    "-g", "60",
    "-keyint_min", "60",
    "-sc_threshold", "0",
    "-crf", "25",
    "-maxrate", "1350k",
    "-bufsize", "2700k",
    "-pix_fmt", "yuv420p",
    "-c:a", "aac",
    "-b:a", "128k",
    "-ar", "48000",
    "-movflags", "+faststart",
    tempOutPath,
    "-y"
  ]);

  if (fs.existsSync(tempOutPath) && fs.statSync(tempOutPath).size > 10000) {
    const newSize = fs.statSync(tempOutPath).size;
    const newSizeMb = (newSize / 1024 / 1024).toFixed(2);
    const durationSec = ((Date.now() - start) / 1000).toFixed(1);

    fs.unlinkSync(fullPath);
    fs.renameSync(tempOutPath, fullPath);

    totalOptimizedSize += newSize;
    console.log(`  -> DONE in ${durationSec}s! Reduced: ${origSizeMb} MB -> ${newSizeMb} MB (-${Math.round((1 - newSize / origSize) * 100)}%)`);
  } else {
    console.error(`  -> ERROR: Encoding failed for ${filename}`);
    if (fs.existsSync(tempOutPath)) {
      try { fs.unlinkSync(tempOutPath); } catch {}
    }
    totalOptimizedSize += origSize;
  }
}

console.log(`\n==================================================`);
console.log(`All videos processed!`);
console.log(`Original total size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
console.log(`Optimized total size: ${(totalOptimizedSize / 1024 / 1024).toFixed(2)} MB`);
console.log(`Total bandwidth saved: ${Math.round((1 - totalOptimizedSize / totalOriginalSize) * 100)}%`);
console.log(`==================================================`);
