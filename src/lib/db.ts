import fs from 'fs';
import path from 'path';
import os from 'os';

export interface VideoProject {
  id: string;
  title: string;
  category: string;
  categoryBadge?: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  tools: string[];
  tags?: string[];
  order: number;
  status: 'published' | 'draft';
  views?: string;
  duration?: string;
  featured?: boolean;
  createdAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
  referenceLink?: string;
  uploadedFile?: string;
  status: 'NEW' | 'IN PROGRESS' | 'COMPLETED';
  createdAt: string;
}

export interface StudioSettings {
  studioName: string;
  studioTagline: string;
  heroGreeting: string;
  heroHeading: string;
  heroDescription: string;
  contactEmail: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  youtube: string;
  footerContent: string;
  logoUrl: string;
}

interface DatabaseSchema {
  videos: VideoProject[];
  enquiries: Enquiry[];
  settings: StudioSettings;
  adminHash: string;
}

function getDbFilePath(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), 'karmayogi_db.json');
  }
  return path.join(process.cwd(), 'data', 'db.json');
}

const DEFAULT_VIDEOS: VideoProject[] = [
  {
    "id": "vid-brand-v2-1",
    "title": "Chandrika Brand Campaign Reel 02",
    "category": "Personal Brand",
    "categoryBadge": "BRAND COMMERCIAL & REEL",
    "description": "Dynamic brand campaign edit with punchy motion cuts, crisp audio transitions, and vibrant commercial color grading.",
    "videoUrl": "/uploads/videos/chandrika_new_reels.mp4",
    "thumbnailUrl": "/uploads/thumbnails/chandrika_new_reels.jpg",
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "After Effects",
      "Sound Design"
    ],
    "tags": [
      "Commercial",
      "Brand Reel",
      "Color Grade",
      "Motion Cut"
    ],
    "order": 1,
    "status": "published",
    "views": "1.4M+",
    "duration": "0:22",
    "featured": true,
    "createdAt": "2026-12-31T07:59:46.814Z"
  },
  {
    "id": "vid-brand-v2-2",
    "title": "Dr. Avinash Medical Authority Reel",
    "category": "Personal Brand",
    "categoryBadge": "DOCTOR & CLINICAL BRAND",
    "description": "High-retention medical authority edit featuring animated visual callouts, crisp dialogue mastering, and clean pacing.",
    "videoUrl": "/uploads/videos/dr_avinash_video_01.mp4",
    "thumbnailUrl": "/uploads/thumbnails/dr_avinash_video_01.jpg",
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "Motion Graphics",
      "Audio Mix"
    ],
    "tags": [
      "Healthcare",
      "Doctor Reel",
      "Authority",
      "Kinetic Cut"
    ],
    "order": 2,
    "status": "published",
    "views": "1.1M+",
    "duration": "0:55",
    "featured": true,
    "createdAt": "2026-12-31T08:00:16.178Z"
  },
  {
    "id": "vid-brand-v2-3",
    "title": "Dr. Suri Clinical Expertise & Brand Reel",
    "category": "Personal Brand",
    "categoryBadge": "CLINICAL AUTHORITY REEL",
    "description": "Engaging clinical insight video designed for social reach with seamless B-roll sync, bold captions, and refined grading.",
    "videoUrl": "/uploads/videos/dr_suri_video_02.mp4",
    "thumbnailUrl": "/uploads/thumbnails/dr_suri_video_02.jpg",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Typography"
    ],
    "tags": [
      "Clinical",
      "Educational",
      "B-Roll Sync",
      "Personal Brand"
    ],
    "order": 3,
    "status": "published",
    "views": "950K+",
    "duration": "0:36",
    "featured": true,
    "createdAt": "2026-12-31T08:00:36.139Z"
  },
  {
    "id": "vid-brand-v2-4",
    "title": "Jalpa Brand Storytelling & Lifestyle Reel",
    "category": "Personal Brand",
    "categoryBadge": "LIFESTYLE & STORYTELLING",
    "description": "Modern lifestyle storytelling edit balancing smooth speed ramps, emotional pacing, and crisp aesthetic color science.",
    "videoUrl": "/uploads/videos/jalpa_new_reels_nap.mp4",
    "thumbnailUrl": "/uploads/thumbnails/jalpa_new_reels_nap.jpg",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Speed Ramps",
      "Sound FX"
    ],
    "tags": [
      "Lifestyle",
      "Storytelling",
      "Speed Ramps",
      "Aesthetic"
    ],
    "order": 4,
    "status": "published",
    "views": "1.2M+",
    "duration": "0:45",
    "featured": true,
    "createdAt": "2026-12-31T08:00:55.721Z"
  },
  {
    "id": "vid-brand-v2-5",
    "title": "Viral Podcast Hook & Highlight Cut",
    "category": "Personal Brand",
    "categoryBadge": "PODCAST & SHORT FORM",
    "description": "High-retention podcast highlight clip crafted with multi-cam framing, dynamic zoom punches, and engaging caption rhythm.",
    "videoUrl": "/uploads/videos/podcast_highlight_reel_01.mp4",
    "thumbnailUrl": "/uploads/thumbnails/podcast_highlight_reel_01.jpg",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Dialogue Master",
      "Kinetic Text"
    ],
    "tags": [
      "Podcast",
      "Short Form",
      "Multi-Cam",
      "High Retention"
    ],
    "order": 5,
    "status": "published",
    "views": "1.7M+",
    "duration": "0:41",
    "featured": true,
    "createdAt": "2026-12-31T08:01:14.206Z"
  },
  {
    "id": "vid-brand-v2-6",
    "title": "Suri Clinic Brand Showcase & Walkthrough",
    "category": "Personal Brand",
    "categoryBadge": "CLINIC BRAND SHOWCASE",
    "description": "Professional clinic brand showcase combining smooth facility reveals, trust-building pacing, and balanced audio master.",
    "videoUrl": "/uploads/videos/suri_clinic_video_01.mp4",
    "thumbnailUrl": "/uploads/thumbnails/suri_clinic_video_01.jpg",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Color Science",
      "Sound Mix"
    ],
    "tags": [
      "Clinic Showcase",
      "Brand Trust",
      "Smooth Cuts",
      "Commercial"
    ],
    "order": 6,
    "status": "published",
    "views": "880K+",
    "duration": "0:28",
    "featured": true,
    "createdAt": "2026-12-31T08:01:27.205Z"
  },
  {
    "id": "vid-brand-1",
    "title": "Acne Care Skincare Authority Reel",
    "category": "Personal Brand",
    "categoryBadge": "PERSONAL BRAND & REELS",
    "description": "High-retention skincare educational reel featuring kinetic text overlays, fast-paced cut transitions, and clinical sound design.",
    "videoUrl": "/uploads/videos/acne_reels_01.mp4",
    "thumbnailUrl": "/uploads/thumbnails/acne_reels_01.jpg",
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "After Effects",
      "Kinetic Typography"
    ],
    "tags": [
      "Skincare",
      "Educational Reel",
      "Kinetic Typography",
      "High Retention"
    ],
    "order": 7,
    "status": "published",
    "views": "1.2M+",
    "duration": "0:45",
    "featured": true,
    "createdAt": "2026-11-09T05:23:46.518Z"
  },
  {
    "id": "vid-brand-2",
    "title": "Dental Hygiene & Oral Care Campaign",
    "category": "Personal Brand",
    "categoryBadge": "COMMERCIAL & BRAND",
    "description": "Engaging commercial reel for dental wellness, balancing clinical expertise with energetic pacing and visual callouts.",
    "videoUrl": "/uploads/videos/brush_teeth_reels.mp4",
    "thumbnailUrl": "/uploads/thumbnails/brush_teeth_reels.jpg",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Color Grading",
      "Sound FX"
    ],
    "tags": [
      "Healthcare",
      "Commercial",
      "Brand Authority",
      "Sound Design"
    ],
    "order": 8,
    "status": "published",
    "views": "850K+",
    "duration": "0:38",
    "featured": true,
    "createdAt": "2026-11-10T05:24:10.998Z"
  },
  {
    "id": "vid-brand-3",
    "title": "Celebrity Lifestyle & Viral Reel",
    "category": "Personal Brand",
    "categoryBadge": "VIRAL REEL & INFLUENCER",
    "description": "Cinematic celebrity lifestyle cut with beat-synced transitions, punchy sound risers, and color-graded highlights.",
    "videoUrl": "/uploads/videos/celebrity_reels.mp4",
    "thumbnailUrl": "/uploads/thumbnails/celebrity_reels.jpg",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Speed Ramping",
      "Motion Graphics"
    ],
    "tags": [
      "Celebrity",
      "Lifestyle",
      "Beat Sync",
      "Viral Editing"
    ],
    "order": 9,
    "status": "published",
    "views": "2.4M+",
    "duration": "0:52",
    "featured": true,
    "createdAt": "2026-11-11T05:24:41.199Z"
  },
  {
    "id": "vid-brand-4",
    "title": "Chandrika Herbal & Ayurveda Brand Reel",
    "category": "Personal Brand",
    "categoryBadge": "HERBAL BRAND COMMERCIAL",
    "description": "Aesthetic Ayurveda product commercial showcasing macro textures, herbal ingredient callouts, and smooth pacing.",
    "videoUrl": "/uploads/videos/chandrika_reels.mp4",
    "thumbnailUrl": "/uploads/thumbnails/chandrika_reels.jpg",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Color Science",
      "Sound Master"
    ],
    "tags": [
      "Product Commercial",
      "Ayurveda",
      "Aesthetic Cut",
      "Brand Story"
    ],
    "order": 10,
    "status": "published",
    "views": "1.6M+",
    "duration": "0:30",
    "featured": false,
    "createdAt": "2026-11-12T05:24:56.908Z"
  },
  {
    "id": "vid-brand-5",
    "title": "Dr. Mittal Medical Authority & Trust Reel",
    "category": "Personal Brand",
    "categoryBadge": "DOCTOR & CLINICAL BRAND",
    "description": "Medical authority building reel for Dr. Mittal with animated diagram callouts, lower thirds, and crystal clear voice master.",
    "videoUrl": "/uploads/videos/dr_mittal_brand_reel.mp4",
    "thumbnailUrl": "/uploads/thumbnails/dr_mittal_brand_reel.jpg",
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "Motion Graphics",
      "Dialogue Edit"
    ],
    "tags": [
      "Medical Authority",
      "Healthcare",
      "Doctor Reel",
      "Lower Thirds"
    ],
    "order": 11,
    "status": "published",
    "views": "980K+",
    "duration": "0:58",
    "featured": true,
    "createdAt": "2026-11-13T05:25:40.171Z"
  },
  {
    "id": "vid-brand-6",
    "title": "Dr. Shweta Personal Brand Identity & Intro",
    "category": "Personal Brand",
    "categoryBadge": "BRAND IDENTITY & INTRO",
    "description": "Dynamic intro reel establishing Dr. Shweta's credentials, high-energy hooks, and modern motion typography.",
    "videoUrl": "/uploads/videos/dr_shweta_intro.mp4",
    "thumbnailUrl": "/uploads/thumbnails/dr_shweta_intro.jpg",
    "tools": [
      "After Effects",
      "Premiere Pro",
      "Kinetic Cut",
      "Typography"
    ],
    "tags": [
      "Personal Brand",
      "Founder Intro",
      "Kinetic Hook",
      "Typography"
    ],
    "order": 12,
    "status": "published",
    "views": "1.1M+",
    "duration": "0:35",
    "featured": false,
    "createdAt": "2026-11-14T05:26:03.698Z"
  },
  {
    "id": "vid-brand-7",
    "title": "Dr. Shweta Clinical Insights & Case Study",
    "category": "Personal Brand",
    "categoryBadge": "CLINICAL CASE STUDY",
    "description": "In-depth medical advice short video formatted for viral discovery across Instagram Reels and YouTube Shorts.",
    "videoUrl": "/uploads/videos/dr_shweta_video.mp4",
    "thumbnailUrl": "/uploads/thumbnails/dr_shweta_video.jpg",
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "Color Science",
      "B-roll Cut"
    ],
    "tags": [
      "Case Study",
      "Educational",
      "Short Form",
      "B-Roll Sync"
    ],
    "order": 13,
    "status": "published",
    "views": "740K+",
    "duration": "0:48",
    "featured": false,
    "createdAt": "2026-11-15T05:26:59.105Z"
  },
  {
    "id": "vid-brand-8",
    "title": "Navratri Festive Brand Campaign",
    "category": "Personal Brand",
    "categoryBadge": "FESTIVE COMMERCIAL",
    "description": "High-spirit festive commercial with vibrant color saturation, traditional audio fusion, and rhythmic motion graphics.",
    "videoUrl": "/uploads/videos/navratri_festive_reels.mp4",
    "thumbnailUrl": "/uploads/thumbnails/navratri_festive_reels.jpg",
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "Vibrant Grading",
      "Audio Sync"
    ],
    "tags": [
      "Festive",
      "Cultural Campaign",
      "Vibrant Colors",
      "High Energy"
    ],
    "order": 14,
    "status": "published",
    "views": "1.8M+",
    "duration": "0:28",
    "featured": false,
    "createdAt": "2026-11-16T05:27:17.309Z"
  },
  {
    "id": "vid-brand-9",
    "title": "Rapid Fire Q&A Brand Engagement Reel",
    "category": "Personal Brand",
    "categoryBadge": "Q&A ENGAGEMENT REEL",
    "description": "Snappy Q&A format designed for maximum retention, featuring pop-up question cards, meme sound effects, and kinetic pacing.",
    "videoUrl": "/uploads/videos/question_answer_qa_reel.mp4",
    "thumbnailUrl": "/uploads/thumbnails/question_answer_qa_reel.jpg",
    "tools": [
      "Premiere Pro",
      "Sound FX",
      "Pop-up Graphics",
      "Kinetic Cut"
    ],
    "tags": [
      "Q&A Format",
      "Viewer Retention",
      "Pop-up Elements",
      "Viral Hook"
    ],
    "order": 15,
    "status": "published",
    "views": "1.5M+",
    "duration": "0:50",
    "featured": false,
    "createdAt": "2026-11-17T05:28:04.524Z"
  },
  {
    "id": "vid-brand-10",
    "title": "Luxury Commercial Showcase 01",
    "category": "Personal Brand",
    "categoryBadge": "LUXURY PRODUCT COMMERCIAL",
    "description": "Sleek commercial showcasing premium product design, fluid motion blur, and sophisticated cinematic color grading.",
    "videoUrl": "/uploads/videos/sample_commercial_01.mp4",
    "thumbnailUrl": "/uploads/thumbnails/sample_commercial_01.jpg",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "After Effects",
      "ACES Color"
    ],
    "tags": [
      "Luxury",
      "Commercial",
      "Product Showcase",
      "Cinematic"
    ],
    "order": 16,
    "status": "published",
    "views": "620K+",
    "duration": "0:30",
    "featured": false,
    "createdAt": "2026-11-18T05:28:37.117Z"
  },
  {
    "id": "vid-brand-11",
    "title": "High-Impact Brand Motion Showcase 02",
    "category": "Personal Brand",
    "categoryBadge": "BRAND MOTION & PACING",
    "description": "Dynamic commercial sequence emphasizing bold typography, brand identity placement, and rhythmic audio-visual transitions.",
    "videoUrl": "/uploads/videos/sample_commercial_02.mp4",
    "thumbnailUrl": "/uploads/thumbnails/sample_commercial_02.jpg",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sound Design",
      "Typography"
    ],
    "tags": [
      "Motion Pacing",
      "Brand Identity",
      "Dynamic Cut",
      "Audio Sync"
    ],
    "order": 17,
    "status": "published",
    "views": "790K+",
    "duration": "0:32",
    "featured": false,
    "createdAt": "2026-11-19T05:29:18.100Z"
  },
  {
    "id": "vid-brand-12",
    "title": "Snehal Lifestyle & Fashion Brand Reel",
    "category": "Personal Brand",
    "categoryBadge": "FASHION & LIFESTYLE",
    "description": "Modern fashion lifestyle reel featuring soft pastel color grading, smooth zoom cuts, and trending audio rhythm.",
    "videoUrl": "/uploads/videos/snehal_reels.mp4",
    "thumbnailUrl": "/uploads/thumbnails/snehal_reels.jpg",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Fashion Grade",
      "Speed Ramps"
    ],
    "tags": [
      "Fashion",
      "Lifestyle",
      "Pastel Grade",
      "Reel Edit"
    ],
    "order": 18,
    "status": "published",
    "views": "1.3M+",
    "duration": "0:42",
    "featured": true,
    "createdAt": "2026-11-20T05:29:59.636Z"
  },
  {
    "id": "vid-ai-1",
    "title": "Aurabella AI Luxury Skincare Commercial",
    "category": "AI Content",
    "categoryBadge": "AI & COMMERCIAL CINEMA",
    "description": "Cinematic cosmetic commercial combining neural macro water simulations, hyper-realistic skin textures, and AI visual pacing.",
    "videoUrl": "/uploads/videos/ai_aurabella_brand_launch.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_aurabella_brand_launch.jpg",
    "tools": [
      "Runway Gen-3",
      "Midjourney",
      "Premiere Pro",
      "DaVinci Resolve"
    ],
    "tags": [
      "Runway Gen-3",
      "Midjourney",
      "AI Cinema",
      "Macro Textures"
    ],
    "order": 19,
    "status": "published",
    "views": "1.8M+",
    "duration": "0:45",
    "featured": true,
    "createdAt": "2026-11-20T06:19:46.468Z"
  },
  {
    "id": "vid-ai-2",
    "title": "The Bald Lion — AI Character Reel",
    "category": "AI Content",
    "categoryBadge": "SYNTHETIC CHARACTER VFX",
    "description": "Expressive AI character animation study featuring photorealistic lion anatomy, dynamic lighting, and punchy rhythmic editing.",
    "videoUrl": "/uploads/videos/ai_bald_lion_animation.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_bald_lion_animation.jpg",
    "tools": [
      "Midjourney",
      "Luma Dream Machine",
      "Topaz Video AI",
      "After Effects"
    ],
    "tags": [
      "Luma Dream Machine",
      "Topaz Video AI",
      "Character VFX",
      "Kinetic Cut"
    ],
    "order": 20,
    "status": "published",
    "views": "2.1M+",
    "duration": "0:32",
    "featured": true,
    "createdAt": "2026-11-20T06:19:53.249Z"
  },
  {
    "id": "vid-ai-3",
    "title": "Age Transformation Neural VFX Reel",
    "category": "AI Content",
    "categoryBadge": "NEURAL FACE MORPH",
    "description": "Seamless age progression visual effects showcasing subtle facial morphing, skin texture aging, and color science grading.",
    "videoUrl": "/uploads/videos/ai_facial_age_transformation.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_facial_age_transformation.jpg",
    "tools": [
      "ComfyUI",
      "Runway Gen-3",
      "After Effects",
      "DaVinci Resolve"
    ],
    "tags": [
      "ComfyUI",
      "Neural Face",
      "Age Morph",
      "Visual Effects"
    ],
    "order": 21,
    "status": "published",
    "views": "3.2M+",
    "duration": "0:28",
    "featured": true,
    "createdAt": "2026-11-20T06:19:56.979Z"
  },
  {
    "id": "vid-ai-4",
    "title": "Mahadev Shiv Celestial AI Visuals",
    "category": "AI Content",
    "categoryBadge": "3D & MYTHOLOGY CINEMA",
    "description": "Mythological celestial concept video featuring cosmic smoke simulations, divine particle glows, and majestic cinematic sound design.",
    "videoUrl": "/uploads/videos/ai_shiv_mythological_cinema.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_shiv_mythological_cinema.jpg",
    "tools": [
      "Midjourney",
      "Kling AI",
      "Blender 3D",
      "After Effects"
    ],
    "tags": [
      "Mythology",
      "Cosmic Smoke",
      "Kling AI",
      "Cinematic Grade"
    ],
    "order": 22,
    "status": "published",
    "views": "4.1M+",
    "duration": "0:40",
    "featured": true,
    "createdAt": "2026-11-20T06:20:00.650Z"
  },
  {
    "id": "vid-ai-5",
    "title": "Siwon Premium AI Product Commercial",
    "category": "AI Content",
    "categoryBadge": "AI 3D PRODUCT COMMERCIAL",
    "description": "Minimalist luxury product commercial with fluid infinity-loop motion graphics, golden particle embers, and premium typographic hierarchy.",
    "videoUrl": "/uploads/videos/ai_siwon_bottle_reveal.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_siwon_bottle_reveal.jpg",
    "tools": [
      "Cinema 4D",
      "Runway Gen-3",
      "After Effects",
      "ACES Color"
    ],
    "tags": [
      "Product 3D",
      "Liquid Dynamics",
      "Runway Gen-3",
      "Luxury Brand"
    ],
    "order": 23,
    "status": "published",
    "views": "1.9M+",
    "duration": "0:50",
    "featured": true,
    "createdAt": "2026-11-20T06:20:06.112Z"
  },
  {
    "id": "vid-ai-6",
    "title": "Siwon Glow Bulb Illumination Commercial",
    "category": "AI Content",
    "categoryBadge": "AI LIGHTING & COMMERCIAL",
    "description": "Atmospheric product lighting study with neon refraction, macro lens flare, and rhythmic electronic soundtrack.",
    "videoUrl": "/uploads/videos/ai_siwon_bulb_commercial.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_siwon_bulb_commercial.jpg",
    "tools": [
      "Runway Gen-3",
      "After Effects",
      "Premiere Pro",
      "Color Grade"
    ],
    "tags": [
      "Macro Flare",
      "Neon Refraction",
      "Lighting Study",
      "Reel Edit"
    ],
    "order": 24,
    "status": "published",
    "views": "850K+",
    "duration": "0:24",
    "featured": false,
    "createdAt": "2026-11-20T06:20:08.613Z"
  },
  {
    "id": "vid-ai-7",
    "title": "Metabolic Anatomy & Health 3D Visual",
    "category": "AI Content",
    "categoryBadge": "3D MEDICAL & HEALTH VISUAL",
    "description": "Hyper-detailed anatomical medical visualization showcasing cellular metabolism and fat breakdown dynamics.",
    "videoUrl": "/uploads/videos/ai_fitness_fat_burn_science.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_fitness_fat_burn_science.jpg",
    "tools": [
      "Blender 3D",
      "ComfyUI",
      "After Effects",
      "Sound Design"
    ],
    "tags": [
      "Medical 3D",
      "Anatomy",
      "Educational Visual",
      "Sound FX"
    ],
    "order": 25,
    "status": "published",
    "views": "1.3M+",
    "duration": "0:22",
    "featured": false,
    "createdAt": "2026-11-20T06:20:11.897Z"
  },
  {
    "id": "vid-ai-8",
    "title": "Swion Luxury Product Reveal Sequence",
    "category": "AI Content",
    "categoryBadge": "VIRAL REVEAL & COMMERCIAL",
    "description": "High-octane product reveal with volumetric lighting, water droplet collision physics, and 4K export.",
    "videoUrl": "/uploads/videos/ai_swion_product_reveal.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_swion_product_reveal.jpg",
    "tools": [
      "After Effects",
      "Blender 3D",
      "Premiere Pro",
      "DaVinci Resolve"
    ],
    "tags": [
      "Volumetric Light",
      "Water Collision",
      "Product Launch",
      "Kinetic Cut"
    ],
    "order": 26,
    "status": "published",
    "views": "2.7M+",
    "duration": "0:48",
    "featured": true,
    "createdAt": "2026-11-20T06:20:15.641Z"
  },
  {
    "id": "vid-ai-9",
    "title": "Next-Gen AI Skincare Macro Commercial",
    "category": "AI Content",
    "categoryBadge": "PROMPT-BASED CINEMA",
    "description": "Prompt-driven photorealistic skincare commercial crafted with state-of-the-art generative video model architectures.",
    "videoUrl": "/uploads/videos/ai_luxury_skincare_mvp.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_luxury_skincare_mvp.jpg",
    "tools": [
      "Google Veo",
      "Midjourney",
      "Premiere Pro",
      "Color Science"
    ],
    "tags": [
      "Prompt Cinema",
      "Google Veo",
      "Photorealistic",
      "Aesthetic"
    ],
    "order": 27,
    "status": "published",
    "views": "920K+",
    "duration": "0:15",
    "featured": false,
    "createdAt": "2026-11-20T06:20:16.539Z"
  },
  {
    "id": "vid-ai-10",
    "title": "Botanical Serum Synthetic Advertisement",
    "category": "AI Content",
    "categoryBadge": "AI PRODUCT SPOT",
    "description": "Synthetic advertisement combining organic plant life, serum droplets, and soft diffuse ambient lighting.",
    "videoUrl": "/uploads/videos/ai_skincare_ad_mvp.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_skincare_ad_mvp.jpg",
    "tools": [
      "Runway Gen-3",
      "Midjourney",
      "After Effects",
      "ACES Grade"
    ],
    "tags": [
      "Organic Plant Life",
      "Liquid Serum",
      "Diffuse Light",
      "Commercial"
    ],
    "order": 28,
    "status": "published",
    "views": "1.1M+",
    "duration": "0:15",
    "featured": false,
    "createdAt": "2026-11-20T06:20:18.381Z"
  },
  {
    "id": "vid-ai-11",
    "title": "Smart Tech Aesthetic Commercial",
    "category": "AI Content",
    "categoryBadge": "AI TECH COMMERCIAL",
    "description": "Futuristic tech device visualization featuring clean industrial design and holographic UI elements.",
    "videoUrl": "/uploads/videos/ai_smart_gadget_commercial.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_smart_gadget_commercial.jpg",
    "tools": [
      "Kling AI",
      "Midjourney",
      "After Effects",
      "Sound Design"
    ],
    "tags": [
      "Tech Commercial",
      "Industrial Design",
      "Holographic UI",
      "Kling AI"
    ],
    "order": 29,
    "status": "published",
    "views": "640K+",
    "duration": "0:12",
    "featured": false,
    "createdAt": "2026-11-20T06:20:19.963Z"
  },
  {
    "id": "vid-ai-12",
    "title": "UGC Style Brand Conversion Ad",
    "category": "AI Content",
    "categoryBadge": "UGC & CONVERSION AD",
    "description": "High-converting UGC video ad structured for paid meta advertising with strong visual hooks and captioning.",
    "videoUrl": "/uploads/videos/ai_siwon_ugc_commercial.mp4",
    "thumbnailUrl": "/uploads/thumbnails/ai_siwon_ugc_commercial.jpg",
    "tools": [
      "CapCut Pro",
      "Premiere Pro",
      "Kinetic Hook",
      "Voiceover Mix"
    ],
    "tags": [
      "UGC Ad",
      "Meta Ads",
      "Paid Social",
      "High Conversion"
    ],
    "order": 30,
    "status": "published",
    "views": "890K+",
    "duration": "0:18",
    "featured": false,
    "createdAt": "2026-11-20T06:20:21.914Z"
  }
];

const DEFAULT_SETTINGS: StudioSettings = {
  studioName: "KARMAYOG STUDIO",
  studioTagline: "Karmayog Production House",
  heroGreeting: "Hi there! 👋",
  heroHeading: "Thanks for messaging (KARMAYOG STUDIO).",
  heroDescription: "We specialize in professional Video Editing, Motion Graphics & AI-Powered Video Content — for YouTube, Reels, Ads & Corporate projects.\n\nShare your requirements here, and we'll get back to you shortly!",
  contactEmail: "karmayogistudio@gmail.com",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  instagram: "https://instagram.com/karmayogistudio",
  youtube: "https://youtube.com/@karmayogistudio",
  footerContent: "© 2026 Karmayog Studio. All Rights Reserved. Transforming creative visions into high-impact cinematic video experiences.",
  logoUrl: "/assets/piyush-avatar-2026.png",
};

// Initial admin password hash for "karmayogi2026"
const DEFAULT_ADMIN_HASH = "karmayogi2026";

let memoryCache: DatabaseSchema | null = null;

function ensureDb(): DatabaseSchema {
  if (memoryCache && memoryCache.videos && memoryCache.videos.length > 0) {
    return memoryCache;
  }

  const dbFile = getDbFilePath();
  const dbDir = path.dirname(dbFile);

  try {
    if (!fs.existsSync(dbFile)) {
      // Seed from bundled data/db.json if available
      const bundledPath = path.join(process.cwd(), 'data', 'db.json');
      if (fs.existsSync(bundledPath)) {
        const raw = fs.readFileSync(bundledPath, 'utf-8');
        const parsed = JSON.parse(raw) as DatabaseSchema;
        memoryCache = parsed;
        try {
          if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });
          fs.writeFileSync(dbFile, JSON.stringify(parsed, null, 2), 'utf-8');
        } catch {}
        return parsed;
      }

      const initialData: DatabaseSchema = {
        videos: DEFAULT_VIDEOS,
        enquiries: [],
        settings: DEFAULT_SETTINGS,
        adminHash: DEFAULT_ADMIN_HASH,
      };
      memoryCache = initialData;
      try {
        if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });
        fs.writeFileSync(dbFile, JSON.stringify(initialData, null, 2), 'utf-8');
      } catch {}
      return initialData;
    }

    const raw = fs.readFileSync(dbFile, 'utf-8');
    const data = JSON.parse(raw) as DatabaseSchema;
    if (!data.videos || data.videos.length === 0) {
      data.videos = DEFAULT_VIDEOS;
    }
    if (!data.settings) {
      data.settings = DEFAULT_SETTINGS;
    }
    memoryCache = data;
    return data;
  } catch (err) {
    console.warn("ensureDb read error, falling back:", err);
    if (memoryCache) return memoryCache;

    try {
      const bundledPath = path.join(process.cwd(), 'data', 'db.json');
      if (fs.existsSync(bundledPath)) {
        const data = JSON.parse(fs.readFileSync(bundledPath, 'utf-8')) as DatabaseSchema;
        memoryCache = data;
        return data;
      }
    } catch {}

    const fallbackData: DatabaseSchema = {
      videos: DEFAULT_VIDEOS,
      enquiries: [],
      settings: DEFAULT_SETTINGS,
      adminHash: DEFAULT_ADMIN_HASH,
    };
    memoryCache = fallbackData;
    return fallbackData;
  }
}

function saveDb(data: DatabaseSchema) {
  memoryCache = data;
  try {
    const dbFile = getDbFilePath();
    const dbDir = path.dirname(dbFile);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn("saveDb filesystem write skipped or read-only, maintained in memory:", err);
  }
}

export const db = {
  getVideos(onlyPublished = false): VideoProject[] {
    const data = ensureDb();
    const list = onlyPublished 
      ? data.videos.filter(v => v.status === 'published')
      : data.videos;
    return list.sort((a, b) => a.order - b.order);
  },

  getVideoById(id: string): VideoProject | undefined {
    const data = ensureDb();
    return data.videos.find(v => v.id === id);
  },

  createVideo(video: Omit<VideoProject, 'id' | 'createdAt'>): VideoProject {
    const data = ensureDb();
    const newVideo: VideoProject = {
      ...video,
      id: 'vid-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    data.videos.push(newVideo);
    saveDb(data);
    return newVideo;
  },

  updateVideo(id: string, updates: Partial<VideoProject>): VideoProject | null {
    const data = ensureDb();
    const idx = data.videos.findIndex(v => v.id === id);
    if (idx === -1) return null;
    data.videos[idx] = { ...data.videos[idx], ...updates };
    saveDb(data);
    return data.videos[idx];
  },

  deleteVideo(id: string): boolean {
    const data = ensureDb();
    const initialLen = data.videos.length;
    data.videos = data.videos.filter(v => v.id !== id);
    if (data.videos.length !== initialLen) {
      saveDb(data);
      return true;
    }
    return false;
  },

  reorderVideos(orderedIds: string[]): VideoProject[] {
    const data = ensureDb();
    const videoMap = new Map(data.videos.map(v => [v.id, v]));
    const updated: VideoProject[] = [];

    orderedIds.forEach((id, index) => {
      const vid = videoMap.get(id);
      if (vid) {
        vid.order = index + 1;
        updated.push(vid);
        videoMap.delete(id);
      }
    });

    // Append any remaining
    let nextOrder = orderedIds.length + 1;
    videoMap.forEach(vid => {
      vid.order = nextOrder++;
      updated.push(vid);
    });

    data.videos = updated;
    saveDb(data);
    return updated.sort((a, b) => a.order - b.order);
  },

  // ENQUIRIES
  getEnquiries(): Enquiry[] {
    const data = ensureDb();
    return (data.enquiries || []).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  createEnquiry(enquiry: Omit<Enquiry, 'id' | 'status' | 'createdAt'>): Enquiry {
    const data = ensureDb();
    if (!data.enquiries) data.enquiries = [];
    const newEnquiry: Enquiry = {
      ...enquiry,
      id: 'enq-' + Date.now(),
      status: 'NEW',
      createdAt: new Date().toISOString(),
    };
    data.enquiries.unshift(newEnquiry);
    saveDb(data);
    return newEnquiry;
  },

  updateEnquiryStatus(id: string, status: 'NEW' | 'IN PROGRESS' | 'COMPLETED'): Enquiry | null {
    const data = ensureDb();
    const idx = (data.enquiries || []).findIndex(e => e.id === id);
    if (idx === -1) return null;
    data.enquiries[idx].status = status;
    saveDb(data);
    return data.enquiries[idx];
  },

  deleteEnquiry(id: string): boolean {
    const data = ensureDb();
    const initialLen = (data.enquiries || []).length;
    data.enquiries = data.enquiries.filter(e => e.id !== id);
    if (data.enquiries.length !== initialLen) {
      saveDb(data);
      return true;
    }
    return false;
  },

  // SETTINGS
  getSettings(): StudioSettings {
    const data = ensureDb();
    return data.settings || DEFAULT_SETTINGS;
  },

  updateSettings(updates: Partial<StudioSettings>): StudioSettings {
    const data = ensureDb();
    data.settings = { ...(data.settings || DEFAULT_SETTINGS), ...updates };
    saveDb(data);
    return data.settings;
  },

  // ADMIN AUTH
  verifyAdmin(password: string): boolean {
    const data = ensureDb();
    return password === (data.adminHash || DEFAULT_ADMIN_HASH);
  },

  updateAdminPassword(newPassword: string): boolean {
    const data = ensureDb();
    data.adminHash = newPassword;
    saveDb(data);
    return true;
  }
};
