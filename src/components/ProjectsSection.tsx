"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Film,
  Star,
  CheckCircle2,
  FolderGit2
} from "lucide-react";
import { VideoProject } from "@/lib/db";

interface ProjectsSectionProps {
  videos: VideoProject[];
  onOpenModal: (video: VideoProject, playlist?: VideoProject[]) => void;
}

export default function ProjectsSection({ videos, onOpenModal }: ProjectsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState(false);

  // Quick filter at top of Showcase ("All", "Personal Brand", "AI Content")
  const [topFilter, setTopFilter] = useState<string>("All");

  // Category vault defaults to "Personal Brand" so videos are immediately visible
  const [selectedCategory, setSelectedCategory] = useState<string | null>("Personal Brand");

  // Available Category Options Requested by User:
  // 1. Personal Brand
  // 2. AI Content
  // 3. VFX
  // 4. Upcoming Project
  const categoryOptions = [
    {
      id: "Personal Brand",
      label: "Personal Brand",
      badge: "CREATOR & COMMERCIAL",
      description: "High-ticket commercial cuts, luxury product launches & founder authority reels.",
      icon: Film,
      color: "from-amber-500/20 via-amber-500/5 to-transparent border-amber-500/30 text-amber-400",
    },
    {
      id: "AI Content",
      label: "AI Content",
      badge: "SYNTHETIC & NEURAL CINEMA",
      description: "Next-gen generative AI cinematic productions, Runway Gen-3 & Midjourney workflows.",
      icon: Sparkles,
      color: "from-cyan-500/20 via-cyan-500/5 to-transparent border-cyan-500/30 text-cyan-400",
    },
    {
      id: "VFX",
      label: "VFX",
      badge: "VISUAL EFFECTS & COMPOSITING",
      description: "Complex age progression, neural tracking, celestial elements & DaVinci science.",
      icon: FolderGit2,
      color: "from-purple-500/20 via-purple-500/5 to-transparent border-purple-500/30 text-purple-400",
    },
    {
      id: "Upcoming Project",
      label: "Upcoming Project",
      badge: "IN PRODUCTION & CONCEPT",
      description: "Unreleased teasers, epic cinematic sagas, and conceptual production trailers.",
      icon: Star,
      color: "from-emerald-500/20 via-emerald-500/5 to-transparent border-emerald-500/30 text-emerald-400",
    },
  ];

  // Default fallback projects if DB is empty
  const displayProjects: VideoProject[] = videos.length > 0 ? videos : [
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

  // Manual scroll handler
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 380;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Requirement 3: "Featured portfolio work all slide automatic work don't be slide left or right shift hona chaiye don't be flick"
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        // Shift right smoothly without flicking
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollContainerRef.current.scrollBy({ left: 360, behavior: "smooth" });
        }
      }
    }, 3800);

    return () => clearInterval(interval);
  }, [isPaused]);

  const filterByCat = (list: VideoProject[], catId: string) => {
    const sel = catId.toLowerCase();
    if (sel === "all") return list;
    return list.filter((p) => {
      const pCat = (p.category || "").toLowerCase();
      if (sel === "personal brand") {
        return pCat.includes("personal") || pCat.includes("brand") || pCat.includes("ads") || pCat.includes("reel");
      }
      if (sel === "ai content") {
        return pCat.includes("ai") || pCat.includes("cinema") || pCat.includes("motion");
      }
      if (sel === "vfx") {
        return pCat.includes("vfx") || pCat.includes("reels");
      }
      if (sel === "upcoming project") {
        return pCat.includes("upcoming") || pCat.includes("corporate") || pCat.includes("trailer") || pCat.includes("concept");
      }
      return pCat.includes(sel);
    });
  };

  const featuredFilteredProjects = filterByCat(displayProjects, topFilter);

  // Filtered videos for integrated category section
  const categoryVideos = selectedCategory
    ? filterByCat(displayProjects, selectedCategory)
    : [];

  return (
    <section id="projects" className="relative py-12 sm:py-16 bg-[#0A0A0A] overflow-hidden border-t border-white/5">
      {/* Background radial spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial from-white/[0.05] to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Eyebrow */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow-tag">
            // PORTFOLIO WORK • {displayProjects.length} VIDEOS READY
          </span>
        </div>

        {/* Section Heading + Shift Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-6">
          <div>
            <h2 className="font-archivo text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Featured Portfolio Work
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-xl">
              Tap any video to stream immediately in smooth HD with full audio.
            </p>
          </div>

          {/* Carousel Left/Right Shift Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-11 h-11 rounded-full bg-neutral-900 border border-white/10 hover:border-white/30 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer"
              aria-label="Shift left"
              title="Shift Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-11 h-11 rounded-full bg-neutral-900 border border-white/10 hover:border-white/30 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer"
              aria-label="Shift right"
              title="Shift Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Category Filter Pills right at top so visitors immediately browse Brand / AI / All */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          {[
            { id: "All", label: `All Videos (${displayProjects.length})` },
            { id: "Personal Brand", label: `Personal Brand (${filterByCat(displayProjects, "Personal Brand").length})` },
            { id: "AI Content", label: `AI Videos (${filterByCat(displayProjects, "AI Content").length})` },
          ].map((tab) => {
            const active = topFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setTopFilter(tab.id);
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
                  }
                }}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                  active
                    ? "bg-emerald-400 text-black border-emerald-300 shadow-lg shadow-emerald-500/20"
                    : "bg-neutral-900/80 text-neutral-300 border-white/10 hover:border-white/30 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Horizontally Scrollable Row with Smooth Auto-Shift */}
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex items-stretch gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {featuredFilteredProjects.map((project, idx) => {
            const projectNum = String(idx + 1).padStart(2, "0");
            const isCenter = idx === activeCardIndex;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setActiveCardIndex(idx)}
                className={`flex-none w-[310px] sm:w-[380px] snap-center spotlight-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between group cursor-pointer transition-all duration-300 relative ${
                  isCenter
                    ? "ring-1 ring-white/30 shadow-2xl shadow-black/80 scale-[1.01]"
                    : "opacity-90 hover:opacity-100"
                }`}
                onClick={() => onOpenModal(project, featuredFilteredProjects)}
              >
                {/* Moving blurred aura behind each video container */}
                <div className="moving-card-aura" />

                {/* Card Header: Project Label & Category Pill */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono font-bold text-neutral-400 tracking-wider">
                      // PROJECT {projectNum}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-white/5 border border-white/10 text-neutral-300">
                      {project.category}
                    </span>
                  </div>

                  {/* Thumbnail & Video Preview Container with Moving Blurred Bloom */}
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black/60 mb-4 border border-white/10 group-hover:border-white/30 transition-all">
                    {/* Moving White Bloom Aura behind thumbnail */}
                    <div
                      className="absolute -inset-3 rounded-xl bg-white/[0.16] filter blur-xl opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 pointer-events-none -z-10"
                      style={{
                        mixBlendMode: "screen",
                        animation: "movingAmbientBloom 5s ease-in-out infinite alternate",
                      }}
                    />

                    {project.thumbnailUrl ? (
                      <Image
                        src={project.thumbnailUrl}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-neutral-600">
                        <Play className="w-10 h-10" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-emerald-400 transition-all duration-300">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Bottom Metadata Badges */}
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono text-white/90">
                      {project.duration && (
                        <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-white/10">
                          {project.duration}
                        </span>
                      )}
                      {project.views && (
                        <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-white/10">
                          {project.views} views
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-archivo text-lg sm:text-xl font-bold uppercase tracking-tight text-white mb-2 group-hover:text-white transition-colors line-clamp-1">
                    {project.title}
                  </h3>

                  {/* 2-line Description */}
                  <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Card Footer: Tech-tags + Action Link */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 overflow-hidden max-h-6">
                    {(project.tools || project.tags || []).slice(0, 2).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-neutral-900 border border-white/10 text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                    {(project.tools || project.tags || []).length > 2 && (
                      <span className="text-[10px] font-mono text-neutral-500">
                        +{(project.tools || project.tags || []).length - 2}
                      </span>
                    )}
                  </div>

                  {/* Action Link Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenModal(project, featuredFilteredProjects);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white hover:text-emerald-400 transition-colors uppercase tracking-wider flex-shrink-0"
                  >
                    <span>WATCH →</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* =================================================================== */}
        {/* REQUIREMENT 5: Vault Archive */}
        {/* =================================================================== */}
        <div className="mt-14 pt-12 border-t border-white/10">
          <div className="mb-8">
            <span className="eyebrow-tag">
              // PRODUCTION VAULT ARCHIVE
            </span>
            <h3 className="font-archivo text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-3">
              Explore By Category Vault
            </h3>
            <p className="text-sm sm:text-base text-neutral-400 mt-1 max-w-xl">
              Switch between disciplines below to view all videos in full grid mode.
            </p>
          </div>

          {/* 4 Interactive Category Option Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {categoryOptions.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    // Toggle category or select new one
                    setSelectedCategory(isSelected ? null : cat.id);
                  }}
                  className={`text-left p-5 rounded-2xl border transition-all relative overflow-hidden group cursor-pointer ${
                    isSelected
                      ? `bg-gradient-to-br ${cat.color} ring-2 ring-white/40 shadow-2xl scale-[1.02]`
                      : "bg-white/[0.03] border-white/10 hover:border-white/30 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected ? "bg-white/15 text-white" : "bg-black/50 text-neutral-400 group-hover:text-white"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected ? (
                      <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> ACTIVE
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">
                        TAP TO VIEW →
                      </span>
                    )}
                  </div>

                  <h4 className="font-archivo text-lg sm:text-xl font-bold uppercase tracking-tight text-white mb-1">
                    {cat.label}
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans line-clamp-2">
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Dynamic Video Display: Only shows videos when a category option is clicked */}
          {selectedCategory && (
            <div className="p-6 sm:p-8 rounded-3xl bg-black/70 border border-white/15 relative overflow-hidden">
              {/* Category Active Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-white/10 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-mono text-emerald-400 uppercase font-bold tracking-wider">
                      SHOWING CATEGORY VAULT
                    </span>
                  </div>
                  <h4 className="font-archivo text-2xl sm:text-3xl font-black uppercase text-white mt-1">
                    {selectedCategory}
                  </h4>
                </div>

                <button
                  onClick={() => setSelectedCategory(null)}
                  className="px-4 py-1.5 rounded-full text-xs font-mono text-neutral-400 hover:text-white bg-neutral-900 border border-white/15 transition-all self-start sm:self-auto cursor-pointer"
                >
                  ✕ Close Vault View
                </button>
              </div>

              {/* Video Grid for Selected Category */}
              {categoryVideos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryVideos.map((vid, vIdx) => (
                    <div
                      key={vid.id}
                      onClick={() => onOpenModal(vid, categoryVideos)}
                      className="spotlight-card rounded-2xl p-4 border border-white/15 hover:border-white/40 transition-all group cursor-pointer bg-neutral-950/80 flex flex-col justify-between"
                    >
                      <div>
                        {/* Video Thumbnail with Play Hover */}
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black mb-3 border border-white/10">
                          {vid.thumbnailUrl ? (
                            <Image
                              src={vid.thumbnailUrl}
                              alt={vid.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-neutral-900">
                              <Play className="w-8 h-8 text-neutral-500" />
                            </div>
                          )}

                          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-400 transition-all shadow-xl">
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            </div>
                          </div>

                          {/* Duration Badge */}
                          {vid.duration && (
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white border border-white/10">
                              {vid.duration}
                            </span>
                          )}
                          {vid.views && (
                            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white border border-white/10">
                              {vid.views} views
                            </span>
                          )}
                        </div>

                        {/* Title & Desc */}
                        <h5 className="font-archivo text-base font-bold text-white uppercase line-clamp-1 mb-1 group-hover:text-emerald-400 transition-colors">
                          {vid.title}
                        </h5>
                        <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-3">
                          {vid.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                        <span className="text-neutral-500 text-[11px]">
                          {(vid.tools || []).slice(0, 2).join(" · ")}
                        </span>
                        <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition-transform">
                          PLAY VIDEO →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-sm font-mono text-neutral-400">
                    No videos registered under {selectedCategory} yet.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
