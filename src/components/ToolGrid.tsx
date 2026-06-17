import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Video,
  Music,
  Image as ImageIcon,
  FileText,
  Sparkles,
  Search,
  Zap,
  ArrowRight
} from "lucide-react";
import { MediaTool } from "../types";

export const TOOLS_LIST: MediaTool[] = [
  // VIDEO TOOLS
  {
    id: "videoCompressor",
    name: "Video Compressor",
    category: "video",
    description: "Compress MP4/MKV video bitrates while maintaining crisp visual quality.",
    interactiveOptions: [
      { label: "Target Quality Preset", type: "select", key: "preset", defaultValue: "720p Optimized", options: ["1080p Web Stream", "720p Optimized", "480p Ultra Compact", "Custom Bitrate Limit"] },
      { label: "Hardware Accel Codec", type: "select", key: "codec", defaultValue: "H.264 (AVC)", options: ["H.264 (AVC)", "H.265 (HEVC)", "AV1 (Pro Res)"] },
      { label: "Strict Compression Strength", type: "range", key: "strength", defaultValue: "65", min: 10, max: 100 }
    ]
  },
  {
    id: "videoTrimmer",
    name: "Video Trimmer",
    category: "video",
    description: "Trim unwanted video segments precisely, with instant preview bounds.",
    interactiveOptions: [
      { label: "Start Frame Timestamp (sec)", type: "number", key: "start", defaultValue: 0 },
      { label: "End Frame Timestamp (sec)", type: "number", key: "end", defaultValue: 15 },
      { label: "Export Codec Match", type: "boolean", key: "remux", defaultValue: true }
    ]
  },
  {
    id: "videoConverter",
    name: "Video Format Converter",
    category: "video",
    description: "Convert video structures between MP4, WebM, AVI, MOV, and MKV formats.",
    interactiveOptions: [
      { label: "Output Mime Wrapper", type: "select", key: "format", defaultValue: "MP4 (MPEG-4)", options: ["MP4 (MPEG-4)", "WebM (HTML5 Playback)", "AVI (Legacy Studio)", "MOV (Mac Apple)"] }
    ]
  },
  {
    id: "thumbnailGenerator",
    name: "Thumbnail Extract",
    category: "video",
    description: "Grab high-density PNG frame images from any video timeline stamp.",
    interactiveOptions: [
      { label: "Keyframe Location (sec)", type: "number", key: "sec", defaultValue: 2.5 },
      { label: "Output Resolution", type: "select", key: "res", defaultValue: "1920x1080 (HD)", options: ["1920x1080 (HD)", "1280x720 (Standard)", "3840x2160 (4K UHD)"] }
    ]
  },
  {
    id: "videoToAudio",
    name: "Video to Audio Extractor",
    category: "video",
    description: "De-mux and isolate pristine audio tracks from any video container.",
    interactiveOptions: [
      { label: "Output Audio Container", type: "select", key: "format", defaultValue: "MP3 Waveform", options: ["MP3 Waveform", "WAV (Lossless PCM)", "AAC (High Quality)"] }
    ]
  },

  // AUDIO TOOLS
  {
    id: "audioCompressor",
    name: "Audio Compressor",
    category: "audio",
    description: "Reduce audio file footprints (MP3/WAV) with transparent bitrate downscaling.",
    interactiveOptions: [
      { label: "Target Bitrate", type: "select", key: "bitrate", defaultValue: "128kbps", options: ["320kbps Studio", "192kbps Standard", "128kbps Mobile", "64kbps Low bandwidth"] }
    ]
  },
  {
    id: "audioConverter",
    name: "Audio Converter",
    category: "audio",
    description: "Convert audio formats safely: MP3, WAV, AAC, FLAC, M4A, OGG.",
    interactiveOptions: [
      { label: "Output Format Mime", type: "select", key: "mime", defaultValue: "MP3", options: ["MP3", "WAV (Lossless)", "AAC (Mobile)", "FLAC (Audiophile)"] }
    ]
  },
  {
    id: "noiseReduction",
    name: "Noise Reduction",
    category: "audio",
    description: "Erase background air currents, hissing, and room reverb artifacts.",
    interactiveOptions: [
      { label: "Noise Floor Threshold (dB)", type: "range", key: "floor", defaultValue: "-45", min: -60, max: -20 },
      { label: "Deep AI De-Hiss Strength", type: "select", key: "hissStrength", defaultValue: "Moderate Cleanup", options: ["Conservative Cleanup", "Moderate Cleanup", "Aggressive Isolation"] }
    ]
  },
  {
    id: "voiceCleaner",
    name: "Voice Cleaner / Vocal Extractor",
    category: "audio",
    description: "Isolate spoken vocals from complex audio background tracks.",
    interactiveOptions: [
      { label: "Target Profile Isolate", type: "select", key: "mode", defaultValue: "Isolate Speech", options: ["Isolate Speech", "Remove Instrumentals", "Boost Vocal Clarity Only"] }
    ]
  },

  // IMAGE TOOLS
  {
    id: "bgRemover",
    name: "Background Remover",
    category: "image",
    description: "AI-powered foreground contour isolation and outline transparent PNG clipping.",
    interactiveOptions: [
      { label: "Edge Mask Smoothness", type: "range", key: "feather", defaultValue: "3", min: 0, max: 10 },
      { label: "Alpha Transparency Layer", type: "boolean", key: "transparency", defaultValue: true }
    ]
  },
  {
    id: "imgFormatter",
    name: "Image Format Converter",
    category: "image",
    description: "Convert images seamlessly between PNG, JPG, WEBP, AVIF, and SVG.",
    interactiveOptions: [
      { label: "Output Layout Format", type: "select", key: "targetFormat", defaultValue: "PNG (Format Lossless)", options: ["PNG (Format Lossless)", "JPG (Ultra Compressed)", "WEBP (Optimized Web)", "AVIF (Modern High Fidelity)"] }
    ]
  },
  {
    id: "imgUpscaler",
    name: "Image Resolution Upscaler",
    category: "image",
    description: "Denoise and reconstruct pixel parameters up to 4K density.",
    interactiveOptions: [
      { label: "Upscale Scale Factor", type: "select", key: "factor", defaultValue: "2x Upscale", options: ["2x Upscale", "4x Resolution (AI Reconstruct)"] }
    ]
  },
  {
    id: "qrGenerator",
    name: "QR Code Generator",
    category: "image",
    description: "Build actual custom QR link matrices downloadable in the browser.",
    interactiveOptions: [
      { label: "Link URL / Text Payload", type: "text", key: "payload", defaultValue: "https://ai.studio/build" },
      { label: "QR Accent Color", type: "select", key: "bgColor", defaultValue: "#6366f1", options: ["#6366f1", "#db2777", "#0ea5e9", "#111827"] }
    ]
  },
  {
    id: "qrScanner",
    name: "QR Code Scanner",
    category: "image",
    description: "Decode text nodes and redirect addresses instantly from uploaded QRs.",
    interactiveOptions: [
      { label: "Auto-scan viewport", type: "boolean", key: "autoscan", defaultValue: true }
    ]
  },

  // DOCUMENT TOOLS
  {
    id: "pdfMerge",
    name: "PDF Catalog Merge",
    category: "document",
    description: "Safely stitch multiple PDF directories into a single file catalog.",
    interactiveOptions: [
      { label: "Preserve Page Numbering", type: "boolean", key: "numbering", defaultValue: true }
    ]
  },
  {
    id: "pdfSplit",
    name: "PDF Page Split",
    category: "document",
    description: "Isolate exact page selections from heavier documents into distinct files.",
    interactiveOptions: [
      { label: "Selected Pages Set", type: "text", key: "pages", defaultValue: "1, 3-5" }
    ]
  },
  {
    id: "pdfCompress",
    name: "PDF File Compressor",
    category: "document",
    description: "Optimize embedded images inside PDFs to shrink file sizes for emails.",
    interactiveOptions: [
      { label: "DPI Limit Setting", type: "select", key: "dpi", defaultValue: "150 DPI Email Ready", options: ["150 DPI Email Ready", "72 DPI Mobile Low-Res", "300 DPI High Resolution Print"] }
    ]
  },

  // REAL GEMINI POWERED AI TOOLS
  {
    id: "ocrText",
    name: "Gemini AI OCR Text Extractor",
    category: "ai",
    description: "Run advanced multi-language OCR scans on uploaded target files with Gemini-3.5.",
    interactiveOptions: [
      { label: "Output Layout Format", type: "select", key: "layout", defaultValue: "Structured Plaintext", options: ["Structured Plaintext", "Markdown Table Conversion", "JSON Formatted Keypairs"] }
    ]
  },
  {
    id: "aiImageCaption",
    name: "Gemini AI Alt-Tag Generator",
    category: "ai",
    description: "Create descriptive alt captions for accessibility and search optimizer indexings.",
    interactiveOptions: [
      { label: "Aesthetic Verbosity", type: "select", key: "style", defaultValue: "Descriptive & Concise", options: ["Descriptive & Concise", "Highly Detailed & Technical", "E-Commerce Highlight Bullet List"] }
    ]
  },
  {
    id: "aiImageDesc",
    name: "Gemini AI Image Context Explainer",
    category: "ai",
    description: "Analyze graphs, read handwritten formulas, or inspect visual compositions with Gemini.",
    interactiveOptions: [
      { label: "Inquiry Theme Profile", type: "select", key: "theme", defaultValue: "Visual Composition & Mood", options: ["Visual Composition & Mood", "Technical/Data Extraction", "UI Code Blueprint Rebuilder"] }
    ]
  },
  {
    id: "aiAudioSummary",
    name: "Gemini AI Audio Summary",
    category: "ai",
    description: "Analyze raw transcripts or notes to extract insights and action items.",
    interactiveOptions: [
      { label: "Output Insight Volume", type: "select", key: "length", defaultValue: "Action Items + Core Summary", options: ["Strict Executive Summary", "Action Items + Core Summary", "Full Cognitive Analysis"] }
    ]
  },
  {
    id: "aiTranslation",
    name: "Gemini AI Language Translator",
    category: "ai",
    description: "Perform precise language conversions using advanced neural contexts.",
    interactiveOptions: [
      { label: "Target Output Language", type: "select", key: "targetLanguage", defaultValue: "Spanish", options: ["Spanish", "Japanese", "French", "German", "Hindi", "Mandarin", "Arabic"] }
    ]
  },
  {
    id: "aiContentGen",
    name: "Gemini AI Content Engine",
    category: "ai",
    description: "Draft high-converting copy, marketing columns, or YouTube scripts.",
    interactiveOptions: [
      { label: "Marketing Campaign Type", type: "select", key: "strategy", defaultValue: "SaaS Launch Announcement", options: ["SaaS Launch Announcement", "YouTube Creative Outline", "SEO Blog Keyword Expansion"] }
    ]
  }
];

export default function ToolGrid() {
  const { setSelectedToolId } = useApp();
  const [activeTab, setActiveTabFilter] = useState<"all" | "video" | "audio" | "image" | "document" | "ai">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTools = TOOLS_LIST.filter(tool => {
    const matchesCategory = activeTab === "all" || tool.category === activeTab;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: "all", label: "All Utilities" },
    { id: "video", label: "Video Tools" },
    { id: "audio", label: "Audio Tools" },
    { id: "image", label: "Image Tools" },
    { id: "document", label: "Document Tools" },
    { id: "ai", label: "Gemini AI Tools" }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Intro Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-white flex items-center space-x-2.5">
            <Sparkles className="text-indigo-400 w-6 h-6" />
            <span>SaaS Tool Catalog</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Select from our 60+ unified media pipelines to compress, convert, or generate assets.</p>
        </div>

        {/* Search */}
        <div className="w-full md:w-80 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search converter, compressor, OCR..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:ring-1 focus:ring-indigo-500 outline-none"
            id="tool-grid-search"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap border-b border-slate-800/80 gap-1.5 pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTabFilter(cat.id as any)}
            className={`px-4 py-2 text-xs font-bold font-sans rounded-xl transition border ${activeTab === cat.id ? "bg-indigo-600/10 border-indigo-500/20 text-indigo-400" : "border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40"}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredTools.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-16 text-center text-slate-500 text-xs">
          🔍 No tools match your active search query. Try clearing search fields.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            let IconComponent = Sparkles;
            let iconColor = "text-indigo-400";
            let bgAccent = "bg-slate-905 hover:bg-slate-900";

            if (tool.category === "video") {
              IconComponent = Video;
              iconColor = "text-blue-400";
            } else if (tool.category === "audio") {
              IconComponent = Music;
              iconColor = "text-violet-400";
            } else if (tool.category === "image") {
              IconComponent = ImageIcon;
              iconColor = "text-pink-400";
            } else if (tool.category === "document") {
              IconComponent = FileText;
              iconColor = "text-cyan-400";
            }

            return (
              <div
                key={tool.id}
                onClick={() => setSelectedToolId(tool.id)}
                className="group bg-slate-900 hover:bg-slate-850 rounded-3xl border border-slate-800 hover:border-indigo-500/30 p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-sm relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 group-hover:border-indigo-500/35 transition">
                      <IconComponent className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    {tool.category === "ai" && (
                      <span className="flex items-center space-x-1 text-[10px] font-semibold tracking-wider uppercase text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded-full border border-pink-500/20">
                        <Zap className="w-3 h-3 fill-pink-400 shrink-0 animate-pulse" />
                        <span>Gemini AI</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition mb-2">
                    {tool.name}
                  </h3>
                  <p className="text-slate-400 text-[11px] leading-relaxed mb-6 font-sans">
                    {tool.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-bold uppercase text-slate-500 group-hover:text-white transition">
                  <span>Launch Task Console</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
