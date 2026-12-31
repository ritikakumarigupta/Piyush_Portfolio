import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import ffmpegStatic from "ffmpeg-static";

const ffmpeg = ffmpegStatic;
const INPUT_DIR = "C:\\Users\\HP\\Desktop\\video2";
const VIDEOS_OUT_DIR = path.join(process.cwd(), "public", "uploads", "videos");
const THUMBS_OUT_DIR = path.join(process.cwd(), "public", "uploads", "thumbnails");

if (!fs.existsSync(VIDEOS_OUT_DIR)) fs.mkdirSync(VIDEOS_OUT_DIR, { recursive: true });
if (!fs.existsSync(THUMBS_OUT_DIR)) fs.mkdirSync(THUMBS_OUT_DIR, { recursive: true });

const NEW_VIDEOS = [
  {
    src: "chandrika new reels (1).mp4",
    id: "vid-brand-v2-1",
    filename: "chandrika_new_reels.mp4",
    thumb: "chandrika_new_reels.jpg",
    title: "Chandrika Brand Campaign Reel 02",
    category: "Personal Brand",
    categoryBadge: "BRAND COMMERCIAL & REEL",
    description: "Dynamic brand campaign edit with punchy motion cuts, crisp audio transitions, and vibrant commercial color grading.",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Sound Design"],
    tags: ["Commercial", "Brand Reel", "Color Grade", "Motion Cut"],
    views: "1.4M+",
    featured: true,
  },
  {
    src: "dr avinash video 01.mp4",
    id: "vid-brand-v2-2",
    filename: "dr_avinash_video_01.mp4",
    thumb: "dr_avinash_video_01.jpg",
    title: "Dr. Avinash Medical Authority Reel",
    category: "Personal Brand",
    categoryBadge: "DOCTOR & CLINICAL BRAND",
    description: "High-retention medical authority edit featuring animated visual callouts, crisp dialogue mastering, and clean pacing.",
    tools: ["Premiere Pro", "DaVinci Resolve", "Motion Graphics", "Audio Mix"],
    tags: ["Healthcare", "Doctor Reel", "Authority", "Kinetic Cut"],
    views: "1.1M+",
    featured: true,
  },
  {
    src: "dr suri video 02.mp4",
    id: "vid-brand-v2-3",
    filename: "dr_suri_video_02.mp4",
    thumb: "dr_suri_video_02.jpg",
    title: "Dr. Suri Clinical Expertise & Brand Reel",
    category: "Personal Brand",
    categoryBadge: "CLINICAL AUTHORITY REEL",
    description: "Engaging clinical insight video designed for social reach with seamless B-roll sync, bold captions, and refined grading.",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Typography"],
    tags: ["Clinical", "Educational", "B-Roll Sync", "Personal Brand"],
    views: "950K+",
    featured: true,
  },
  {
    src: "jalpa new reels nap (1).mp4",
    id: "vid-brand-v2-4",
    filename: "jalpa_new_reels_nap.mp4",
    thumb: "jalpa_new_reels_nap.jpg",
    title: "Jalpa Brand Storytelling & Lifestyle Reel",
    category: "Personal Brand",
    categoryBadge: "LIFESTYLE & STORYTELLING",
    description: "Modern lifestyle storytelling edit balancing smooth speed ramps, emotional pacing, and crisp aesthetic color science.",
    tools: ["DaVinci Resolve", "Premiere Pro", "Speed Ramps", "Sound FX"],
    tags: ["Lifestyle", "Storytelling", "Speed Ramps", "Aesthetic"],
    views: "1.2M+",
    featured: true,
  },
  {
    src: "podcast video (1).mp4",
    id: "vid-brand-v2-5",
    filename: "podcast_highlight_reel_01.mp4",
    thumb: "podcast_highlight_reel_01.jpg",
    title: "Viral Podcast Hook & Highlight Cut",
    category: "Personal Brand",
    categoryBadge: "PODCAST & SHORT FORM",
    description: "High-retention podcast highlight clip crafted with multi-cam framing, dynamic zoom punches, and engaging caption rhythm.",
    tools: ["Premiere Pro", "After Effects", "Dialogue Master", "Kinetic Text"],
    tags: ["Podcast", "Short Form", "Multi-Cam", "High Retention"],
    views: "1.7M+",
    featured: true,
  },
  {
    src: "suri clinic  video 01.mp4",
    id: "vid-brand-v2-6",
    filename: "suri_clinic_video_01.mp4",
    thumb: "suri_clinic_video_01.jpg",
    title: "Suri Clinic Brand Showcase & Walkthrough",
    category: "Personal Brand",
    categoryBadge: "CLINIC BRAND SHOWCASE",
    description: "Professional clinic brand showcase combining smooth facility reveals, trust-building pacing, and balanced audio master.",
    tools: ["DaVinci Resolve", "Premiere Pro", "Color Science", "Sound Mix"],
    tags: ["Clinic Showcase", "Brand Trust", "Smooth Cuts", "Commercial"],
    views: "880K+",
    featured: true,
  },
];

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

const addedEntries = [];

for (let i = 0; i < NEW_VIDEOS.length; i++) {
  const item = NEW_VIDEOS[i];
  const inputPath = path.join(INPUT_DIR, item.src);
  const outVideoPath = path.join(VIDEOS_OUT_DIR, item.filename);
  const outThumbPath = path.join(THUMBS_OUT_DIR, item.thumb);

  console.log(`\n==================================================`);
  console.log(`[${i + 1}/${NEW_VIDEOS.length}] Processing: ${item.src} -> ${item.filename}`);

  if (!fs.existsSync(inputPath)) {
    console.error(`  ERROR: File not found: ${inputPath}`);
    continue;
  }

  // Probe duration
  const probe = spawnSync(ffmpeg, ["-i", inputPath], { encoding: "utf-8" });
  const durMatch = probe.stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  let durationStr = "0:30";
  if (durMatch) {
    const totalSecs = parseInt(durMatch[1], 10) * 3600 + parseInt(durMatch[2], 10) * 60 + parseFloat(durMatch[3]);
    durationStr = formatDuration(totalSecs);
  }
  console.log(`  Duration detected: ${durationStr}`);

  // 1. Extract Thumbnail
  console.log(`  Extracting thumbnail -> ${item.thumb}`);
  spawnSync(ffmpeg, [
    "-ss", "00:00:01.5",
    "-i", inputPath,
    "-vframes", "1",
    "-q:v", "2",
    outThumbPath,
    "-y",
  ]);
  if (!fs.existsSync(outThumbPath) || fs.statSync(outThumbPath).size === 0) {
    spawnSync(ffmpeg, [
      "-ss", "00:00:00.2",
      "-i", inputPath,
      "-vframes", "1",
      "-q:v", "2",
      outThumbPath,
      "-y",
    ]);
  }

  // 2. Encode Web-Optimized 720p30 +faststart MP4
  const start = Date.now();
  console.log(`  Encoding web-streaming MP4 (720p30, maxrate 1350k, faststart)...`);
  spawnSync(ffmpeg, [
    "-i", inputPath,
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
    outVideoPath,
    "-y",
  ]);

  if (fs.existsSync(outVideoPath) && fs.statSync(outVideoPath).size > 10000) {
    const inMb = (fs.statSync(inputPath).size / 1024 / 1024).toFixed(2);
    const outMb = (fs.statSync(outVideoPath).size / 1024 / 1024).toFixed(2);
    const secs = ((Date.now() - start) / 1000).toFixed(1);
    console.log(`  DONE in ${secs}s: ${inMb} MB -> ${outMb} MB`);

    addedEntries.push({
      id: item.id,
      title: item.title,
      category: item.category,
      categoryBadge: item.categoryBadge,
      description: item.description,
      videoUrl: `/uploads/videos/${item.filename}`,
      thumbnailUrl: `/uploads/thumbnails/${item.thumb}`,
      tools: item.tools,
      tags: item.tags,
      order: i + 1,
      status: "published",
      views: item.views,
      duration: durationStr,
      featured: item.featured,
      createdAt: new Date().toISOString(),
    });
  } else {
    console.error(`  ERROR: Failed encoding ${item.src}`);
  }
}

// Update data/db.json: place new videos first, deduplicate if re-run
const dbPath = path.join(process.cwd(), "data", "db.json");
const currentDb = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const addedIds = new Set(addedEntries.map(v => v.id));
const existingVideos = (currentDb.videos || []).filter(v => !addedIds.has(v.id));

const combined = [...addedEntries, ...existingVideos].map((v, idx) => ({
  ...v,
  order: idx + 1,
}));

currentDb.videos = combined;
fs.writeFileSync(dbPath, JSON.stringify(currentDb, null, 2), "utf-8");
console.log(`\nSaved ${combined.length} total videos to data/db.json (${addedEntries.length} newly added).`);
