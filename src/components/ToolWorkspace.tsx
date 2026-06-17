import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { TOOLS_LIST } from "./ToolGrid";
import {
  Sparkles,
  ArrowLeft,
  UploadCloud,
  FileCode,
  Terminal,
  Play,
  Download,
  AlertCircle,
  FileText,
  Video,
  Music,
  CheckCircle,
  QrCode,
  Smartphone
} from "lucide-react";

export default function ToolWorkspace() {
  const {
    selectedToolId,
    setSelectedToolId,
    files,
    uploadFile,
    executeTool,
    addToast
  } = useApp();

  const activeTool = TOOLS_LIST.find((t) => t.id === selectedToolId) || TOOLS_LIST[0];

  // Selected source file states
  const [activeFileId, setActiveFileId] = useState<string>("");
  const [dragActive, setDragActive] = useState(false);
  const [customTextInput, setCustomTextInput] = useState("");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState("");

  // Process option dynamic state matching tool interactive options
  const [presets, setPresets] = useState<Record<string, any>>({});

  // Executing pipeline status states
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [processedOutput, setProcessedOutput] = useState<{
    success: boolean;
    outputName?: string;
    outputSize?: number;
    textResult?: string;
  } | null>(null);

  const logsEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize options for selected tool
  useEffect(() => {
    const defaultOptions: Record<string, any> = {};
    activeTool.interactiveOptions.forEach((opt) => {
      defaultOptions[opt.key] = opt.defaultValue;
    });
    setPresets(defaultOptions);

    // Populate helper default values for document tools/AI tools
    if (activeTool.id === "aiTranslation") {
      setCustomTextInput("The creative marketing strategy we devised contains three main pillars: brand consistency, hyper-personalized emails, and real-time social metrics.");
    } else if (activeTool.id === "aiContentGen") {
      setCustomTextInput("Outline a 30-second TikTok script describing the launch of our modern AI-powered media compressor called 'MediaForge AI'. Ensure it's energetic.");
    } else if (activeTool.id === "aiAudioSummary" || activeTool.id === "aiDocSummary") {
      setCustomTextInput("Speaker 1: Welcome back to the MediaForge Sync up. Speaker 2: Yes, today we successfully reduced our cloud infrastructure bills by 42%. We did this by migrating heavy, complex image transformations onto serverless Node configurations using intelligent caching. We recommend adopting this strategy across all teams.");
    } else {
      setCustomTextInput("");
    }

    setProcessedOutput(null);
    setConsoleLogs([]);
    setProgress(0);
    setQrCodeDataUrl("");
  }, [selectedToolId]);

  // Scroll terminal logs on update
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [consoleLogs]);

  const activeFile = files.find((f) => f.id === activeFileId) || null;

  // Custom QR Code Image Generator
  const generateLocalQr = (content: string) => {
    // Generate simple Google charts QR fallback or direct canvas representation
    const encoded = encodeURIComponent(content || "https://ai.studio/build");
    return `https://api.qrserver.com/v1/create-qr-code/?size=300&data=${encoded}&color=6366f1&bgcolor=090d16`;
  };

  // Uploader drag-drop logic
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processSelectedDeviceFile(e.dataTransfer.files[0]);
    }
  };

  const handleDeviceFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processSelectedDeviceFile(e.target.files[0]);
    }
  };

  const processSelectedDeviceFile = async (rawFile: File) => {
    addToast(`Reading layout data for ${rawFile.name}...`, "info");
    
    // Convert to base64 so we can upload/process images natively in frontend
    const reader = new FileReader();
    reader.onload = async () => {
      const base64String = reader.result as string;
      const uploaded = await uploadFile(
        rawFile.name,
        rawFile.size,
        rawFile.type,
        "Workspace Logs",
        base64String
      );
      if (uploaded) {
        setActiveFileId(uploaded.id);
      }
    };
    reader.readAsDataURL(rawFile);
  };

  const triggerPipelineExecution = async () => {
    // Validate inputs
    const needsFile = !["qrGenerator", "aiTranslation", "aiContentGen", "aiAudioSummary", "aiDocSummary"].includes(activeTool.id);
    if (needsFile && !activeFile) {
      addToast("Please select a valid media asset from vault or upload one.", "error");
      return;
    }

    setIsRunning(true);
    setProgress(15);
    setConsoleLogs([
      `[PIPELINE] Initializing MediaForge Toolkit Engine (Thread Node Tokyo-1)`,
      `[PIPELINE] Task Type: '${activeTool.name}' | Category: '${activeTool.category}'`,
      `[PIPELINE] Parsing interactive presets: ${JSON.stringify(presets)}`
    ]);

    // Handle progress increments
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 20);
        if (next >= 90) {
          clearInterval(interval);
          return 90;
        }
        // Push typical FFmpeg-like simulation metrics to terminal logs
        const mockMetrics = [
          `[FFMPEG] processing frame packet: ${Math.floor(next * 2.4)} | speed=${(1.2 + Math.random() * 0.5).toFixed(2)}x`,
          `[PIPELINE] transforming matrix streams, index offset ${Math.floor(Math.random() * 1000)}B`,
          `[COGNITIVE] computing neural tokens weighting vectors...`
        ];
        setConsoleLogs((logs) => [...logs, mockMetrics[Math.floor(Math.random() * mockMetrics.length)]]);
        return next;
      });
    }, 450);

    try {
      const queryText = activeTool.id === "qrGenerator" ? presets.payload : customTextInput;
      const res = await executeTool(activeTool.id, presets, activeFile, queryText);

      clearInterval(interval);
      setProgress(100);

      if (res.success) {
        if (res.logs && res.logs.length > 0) {
          setConsoleLogs((prev) => [...prev, ...res.logs!, `[OK] Task finished successfully.`]);
        } else {
          setConsoleLogs((prev) => [...prev, `[GEMINI] Synthesis complete. Text response extracted successfully.`, `[OK] Task finished.`]);
        }

        // Special output if QR generator
        let finalQrUrl = "";
        if (activeTool.id === "qrGenerator") {
          finalQrUrl = generateLocalQr(presets.payload);
          setQrCodeDataUrl(finalQrUrl);
        }

        setProcessedOutput({
          success: true,
          outputName: res.outputName || `mediaforge_${activeTool.id}_processed`,
          outputSize: res.outputSize || (activeFile ? activeFile.size : 12400),
          textResult: res.result || finalQrUrl || ""
        });
        addToast("Media computation accomplished!", "success");
      } else {
        setConsoleLogs((prev) => [...prev, `[ERROR] Processing session failed: ${res.result}`]);
        setProcessedOutput({ success: false, textResult: res.result });
        addToast(res.result || "Pipeline abort.", "error");
      }
    } catch (err: any) {
      clearInterval(interval);
      setProgress(0);
      setConsoleLogs((prev) => [...prev, `[CRITICAL EXCEPTION] Operation aborted: ${err.message}`]);
      addToast("Server failed to respond.", "error");
    } finally {
      setIsRunning(false);
    }
  };

  const downloadSimulatedFile = () => {
    if (!processedOutput) return;

    if (activeTool.id === "qrGenerator" && qrCodeDataUrl) {
      window.open(qrCodeDataUrl, "_blank");
      return;
    }

    addToast(`Downloading ${processedOutput.outputName}...`, "success");
    // Generate a simple text file representation to physically trigger a browser download
    const blob = new Blob([processedOutput.textResult || "MediaForge Simulated Output Buffer"], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = processedOutput.outputName || "file.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePresetSelect = (key: string, value: any) => {
    setPresets((prev) => ({ ...prev, [key]: value }));
  };

  // Size formatter
  const formatBytes = (bytes: number) => {
    if (!bytes) return "0 Bytes";
    const k = 1014;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Workspace Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setSelectedToolId(null)}
          className="p-3 bg-slate-900 hover:bg-slate-800 rounded-xl text-slate-300 transition"
          title="Back to Catalog"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider text-pink-400 font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 fill-pink-400" />
            <span>Active Sandbox Container Node</span>
          </span>
          <h2 className="text-xl font-sans font-black text-white">{activeTool.name} Panel</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Options/Assets Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* File Vault / Prompt Selector */}
          <div className="bg-slate-900/65 border border-slate-900 rounded-3xl p-6 space-y-5">
            <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-400">Media Input Pipeline</h3>
            
            {/* If the tool requires text inputs instead of files */}
            {["qrGenerator", "aiTranslation", "aiContentGen", "aiAudioSummary", "aiDocSummary"].includes(activeTool.id) ? (
              <div className="space-y-3">
                <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Input Prompt / Document Nodes:</label>
                <textarea
                  rows={6}
                  value={customTextInput}
                  onChange={(e) => setCustomTextInput(e.target.value)}
                  placeholder={activeTool.id === "qrGenerator" ? "Provide Link..." : "Insert transcript stream..."}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:ring-1 focus:ring-indigo-500 outline-none resize-none leading-relaxed"
                />
              </div>
            ) : (
              // Source File Vault Picker
              <div className="space-y-4">
                
                {/* Drag Drop Node */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border border-dashed rounded-3xl py-12 text-center transition relative ${dragActive ? "border-indigo-500 bg-indigo-500/5 focus:ring-1" : "border-slate-800 bg-slate-950 hover:border-slate-700"}`}
                >
                  <input
                    type="file"
                    onChange={handleDeviceFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="workspace-file-uploader"
                  />
                  <UploadCloud className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                  <p className="text-xs font-bold text-white mb-1">Drag Asset Here or Browse PC</p>
                  <p className="text-[10px] text-slate-500">Supports MP4, WAV, MP3, PNG, JPG, PDF up to 50MB</p>
                </div>

                {/* Preloaded Sandbox Assets list */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Choose Loaded Project File:</label>
                    <span className="text-[10px] text-indigo-400 font-bold font-semibold uppercase">Sandbox Vault</span>
                  </div>
                  
                  {files.filter(f => !f.isDeleted).length === 0 ? (
                    <div className="text-center py-4 text-xs text-slate-500">
                      Empty vault. Upload from PC or trigger from catalog.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="vault-list">
                      {files.filter(f => !f.isDeleted).map((f) => {
                        const isSelected = activeFileId === f.id;
                        return (
                          <div
                            key={f.id}
                            onClick={() => setActiveFileId(f.id)}
                            className={`p-3 rounded-2xl cursor-pointer border transition-all ${isSelected ? "bg-indigo-600/10 border-indigo-500 text-indigo-300" : "bg-slate-950 border-slate-900 hover:border-slate-800 text-slate-400 hover:text-slate-300"} flex items-center space-x-3`}
                          >
                            <FileCode className="w-5 h-5 text-indigo-400 shrink-0" />
                            <div className="min-w-0 pr-1">
                              <h4 className="text-xs font-bold truncate text-white leading-snug">{f.name}</h4>
                              <p className="text-[10px] font-mono text-slate-500 leading-none mt-1">{formatBytes(f.size)} • {f.type.split("/")[0]}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

          {/* Running Terminal / Console Logs Panel */}
          {(isRunning || consoleLogs.length > 0) && (
            <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <h4 className="text-xs font-bold text-white flex items-center space-x-2 font-mono">
                  <Terminal className="w-4 h-4 text-pink-400" />
                  <span>Interactive Log Operations Console</span>
                </h4>
                {isRunning && (
                  <span className="text-[10px] text-pink-400 font-mono tracking-widest font-bold uppercase animate-pulse">Running {progress}%</span>
                )}
              </div>
              
              {/* Progress Slider */}
              {isRunning && (
                <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 via-pink-500 to-rose-500" style={{ width: `${progress}%` }} />
                </div>
              )}

              {/* Console logs */}
              <div className="h-48 overflow-y-auto bg-slate-950/80 p-4 border border-slate-900/40 rounded-2xl font-mono text-[10px] text-slate-400 space-y-1.5 leading-normal">
                {consoleLogs.map((log, i) => (
                  <div key={i} className="whitespace-pre-wrap">{log}</div>
                ))}
                <div ref={logsEndRef} />
              </div>
            </div>
          )}

          {/* Processed Outputs Area */}
          {processedOutput && (
            <div className="bg-slate-900 border border-indigo-500/20 rounded-3xl p-6 space-y-5 animate-fade-in">
              <div className="flex items-center space-x-2.5">
                <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white">Execution Accomplished</h4>
                  <p className="text-[10px] text-slate-500">Hardware instructions written successfully.</p>
                </div>
              </div>

              {/* Result specific views */}
              {activeTool.id === "qrGenerator" && qrCodeDataUrl ? (
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-6 justify-center">
                  <img src={qrCodeDataUrl} className="w-36 h-36 rounded-md border border-slate-700/30" alt="Generated QR" />
                  <div className="space-y-2 text-center sm:text-left">
                    <h5 className="text-xs font-bold text-white">QR Vector Ready</h5>
                    <p className="text-[10px] text-slate-500 max-w-xs">Scan using any smart camera to access: {presets.payload}</p>
                    <button
                      onClick={downloadSimulatedFile}
                      className="px-4 py-2 mt-2 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center space-x-1.5 hover:opacity-90"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Link SVG</span>
                    </button>
                  </div>
                </div>
              ) : activeTool.category === "ai" && processedOutput.textResult ? (
                <div className="space-y-2.5">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Gemini Neural Output:</label>
                  <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-200 leading-relaxed font-sans whitespace-pre-wrap prose prose-invert">
                    {processedOutput.textResult}
                  </div>
                </div>
              ) : (
                // Output File Downloader
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3 min-w-0 pr-4">
                    <FileCode className="w-8 h-8 text-indigo-400" />
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold truncate text-white">{processedOutput.outputName}</h5>
                      <span className="inline-block text-[10px] text-slate-500 font-mono mt-0.5">{formatBytes(processedOutput.outputSize || 0)} • Optimized Codec</span>
                    </div>
                  </div>
                  <button
                    onClick={downloadSimulatedFile}
                    className="p-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition flex items-center space-x-1.5 font-bold text-xs"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download File</span>
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Right Parameters panel */}
        <div className="space-y-6">
          
          <div className="bg-slate-900/65 border border-slate-900 rounded-3xl p-6 space-y-6">
            <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-400">Toolkit Configuration</h3>
            
            {/* Parameters listing */}
            <div className="space-y-5">
              {activeTool.interactiveOptions.map((opt) => (
                <div key={opt.key} className="space-y-2">
                  <label className="block text-[11px] font-semibold text-slate-300">{opt.label}</label>
                  
                  {opt.type === "select" && (
                    <select
                      value={presets[opt.key] ?? opt.defaultValue}
                      onChange={(e) => handlePresetSelect(opt.key, e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      {opt.options?.map((val) => (
                        <option key={val} value={val}>{val}</option>
                      ))}
                    </select>
                  )}

                  {opt.type === "number" && (
                    <input
                      type="number"
                      value={presets[opt.key] ?? opt.defaultValue}
                      onChange={(e) => handlePresetSelect(opt.key, parseFloat(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  )}

                  {opt.type === "text" && (
                    <input
                      type="text"
                      value={presets[opt.key] ?? opt.defaultValue}
                      onChange={(e) => handlePresetSelect(opt.key, e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  )}

                  {opt.type === "range" && (
                    <div className="flex items-center space-x-3">
                      <input
                        type="range"
                        min={opt.min ?? 0}
                        max={opt.max ?? 100}
                        value={presets[opt.key] ?? opt.defaultValue}
                        onChange={(e) => handlePresetSelect(opt.key, e.target.value)}
                        className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                      <span className="text-xs font-mono text-slate-400 w-8 text-right">{presets[opt.key] ?? opt.defaultValue}%</span>
                    </div>
                  )}

                  {opt.type === "boolean" && (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={presets[opt.key] ?? opt.defaultValue}
                        onChange={(e) => handlePresetSelect(opt.key, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                    </label>
                  )}

                </div>
              ))}
            </div>

            <button
              onClick={triggerPipelineExecution}
              disabled={isRunning}
              className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-pink-500 to-rose-500 hover:opacity-90 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center space-x-2"
              id="workspace-execute-btn"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{isRunning ? "Computing Pipeline..." : "Execute Media Pipeline"}</span>
            </button>
          </div>

          <div className="bg-slate-900/65 border border-slate-900 rounded-3xl p-6 space-y-4">
            <h4 className="text-xs font-bold text-white flex items-center space-x-1.5 uppercase font-mono tracking-wider">
              <AlertCircle className="w-4 h-4 text-pink-400" />
              <span>Computational Limits</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Executions consume processing credits directly from your balance. Double-check parameters first.
            </p>
            <div className="pt-2 border-t border-slate-950 flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-500">Estimate Task Cost</span>
              <span className="text-white font-bold">15 credits</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
