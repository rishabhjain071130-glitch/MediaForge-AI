import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  FolderOpen,
  Search,
  ArrowUpDown,
  FileCode,
  Star,
  Trash2,
  RefreshCw,
  FolderPlus,
  X,
  Download,
  Video,
  Music,
  Image as ImageIcon,
  FileText
} from "lucide-react";
import { ToolkitFile } from "../types";

export default function FileExplorer() {
  const {
    files,
    uploadFile,
    fileAction,
    addToast
  } = useApp();

  const [activeFolder, setActiveFolder] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFormat, setSelectedFormat] = useState<"all" | "video" | "audio" | "image" | "document">("all");
  const [sortKey, setSortKey] = useState<"name" | "size" | "date">("date");
  const [previewFile, setPreviewFile] = useState<ToolkitFile | null>(null);
  
  // Folders list
  const [folders, setFolders] = useState<string[]>(["All", "Campaigns", "Resources", "Interviews", "Home", "Trash"]);
  const [newFolderName, setNewFolderName] = useState("");
  const [showFolderModal, setShowFolderModal] = useState(false);

  // Filter & sort files
  const filteredFiles = files.filter((f) => {
    // Trash tab
    if (activeFolder === "Trash") {
      return f.isDeleted;
    }
    // Normal folder tabs
    if (f.isDeleted) return false;
    
    const matchesFolder = activeFolder === "All" || f.folder === activeFolder;
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesFormat = true;
    if (selectedFormat === "video") matchesFormat = f.type.startsWith("video/");
    else if (selectedFormat === "audio") matchesFormat = f.type.startsWith("audio/");
    else if (selectedFormat === "image") matchesFormat = f.type.startsWith("image/");
    else if (selectedFormat === "document") matchesFormat = f.type.startsWith("application/pdf") || f.type.startsWith("text/");

    return matchesFolder && matchesSearch && matchesFormat;
  });

  // Sort logic
  const sortedFiles = [...filteredFiles].sort((a, b) => {
    if (sortKey === "name") {
      return a.name.localeCompare(b.name);
    }
    if (sortKey === "size") {
      return b.size - a.size;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName) return;
    if (folders.includes(newFolderName)) {
      addToast("Folder already exists.", "warning");
      return;
    }
    setFolders([...folders.filter(fo => fo !== "Trash"), newFolderName, "Trash"]);
    setNewFolderName("");
    setShowFolderModal(false);
    addToast(`Directory folder '${newFolderName}' created.`, "success");
  };

  const handleFileUploadSimulated = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const isSelected = e.target.files[0];
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        await uploadFile(
          isSelected.name,
          isSelected.size,
          isSelected.type,
          activeFolder === "All" || activeFolder === "Trash" ? "Home" : activeFolder,
          base64
        );
      };
      reader.readAsDataURL(isSelected);
    }
  };

  // Convert size
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const downloadFile = (file: ToolkitFile) => {
    addToast(`Downloading ${file.name}...`, "success");
    const blob = new Blob([file.processedUrl || "MediaForge Isolate Buffer"], { type: file.type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-8 animate-fade-in relative">
      
      {/* File Explorer Header with CTAs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-white flex items-center space-x-2.5">
            <FolderOpen className="text-indigo-400 w-6 h-6" />
            <span>Encrypted Assets Vault</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Isolate, search and preview your media conversion projects securely.</p>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={() => setShowFolderModal(true)}
            className="p-3 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 hover:border-slate-700 transition text-slate-300"
            title="Create Custom Folder"
            id="create-folder-btn"
          >
            <FolderPlus className="w-4 h-4" />
          </button>
          
          {/* Real Select Uploader Button */}
          <div className="relative shrink-0 flex-1 sm:flex-initial">
            <input
              type="file"
              onChange={handleFileUploadSimulated}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              id="explorer-multi-uploader"
            />
            <button className="w-full px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition">
              Upload New Content
            </button>
          </div>
        </div>
      </div>

      {/* Directory Folders tabs */}
      <div className="flex overflow-x-auto border-b border-slate-800/80 pb-2 gap-1.5 scrollbar-thin">
        {folders.map((fo) => (
          <button
            key={fo}
            onClick={() => setActiveFolder(fo)}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center space-x-2 shrink-0 border ${activeFolder === fo ? "bg-slate-900 text-white border-slate-800 shadow-sm" : "border-transparent text-slate-400 hover:text-white hover:bg-slate-900/30"}`}
          >
            {fo === "Trash" ? <Trash2 className="w-3.5 h-3.5 text-rose-500" /> : <FolderOpen className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{fo}</span>
          </button>
        ))}
      </div>

      {/* Search Sort Sifters */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        
        {/* Search */}
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search vault files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:ring-1 focus:ring-indigo-500 outline-none"
            id="explorer-search"
          />
        </div>

        {/* Format Filter */}
        <div className="sm:col-span-3">
          <select
            value={selectedFormat}
            onChange={(e) => setSelectedFormat(e.target.value as any)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
            id="explorer-format-filter"
          >
            <option value="all">All Formats</option>
            <option value="video">MP4 Videos</option>
            <option value="audio">WAV/MP3 Audio</option>
            <option value="image">PNG/JPG Images</option>
            <option value="document">PDF Documents</option>
          </select>
        </div>

        {/* Sort */}
        <div className="sm:col-span-3">
          <button
            onClick={() => {
              setSortKey(sortKey === "name" ? "size" : sortKey === "size" ? "date" : "name");
              addToast(`Sorted list by ${sortKey === "name" ? "size" : sortKey === "size" ? "date" : "name"}`, "info");
            }}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white transition flex items-center justify-between"
            id="explorer-sort-btn"
          >
            <span className="capitalize">Sorting: {sortKey}</span>
            <ArrowUpDown className="w-4 h-4 text-indigo-400" />
          </button>
        </div>

      </div>

      {/* Files Display Listing */}
      {sortedFiles.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-20 text-center text-slate-500 text-xs">
          🏞 No files captured inside '{activeFolder}' with current query properties. Upload models above to test.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="explorer-files-grid">
          {sortedFiles.map((file) => {
            let IconComp = FileCode;
            let iconColor = "text-indigo-400";
            
            if (file.type.startsWith("video/")) {
              IconComp = Video;
              iconColor = "text-blue-400";
            } else if (file.type.startsWith("audio/")) {
              IconComp = Music;
              iconColor = "text-violet-400";
            } else if (file.type.startsWith("image/")) {
              IconComp = ImageIcon;
              iconColor = "text-pink-400";
            } else if (file.type.startsWith("application/pdf")) {
              IconComp = FileText;
              iconColor = "text-cyan-400";
            }

            return (
              <div
                key={file.id}
                className="bg-slate-900 hover:bg-slate-850/60 rounded-3xl border border-slate-800 hover:border-slate-700 p-5 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] group relative"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900" onClick={() => setPreviewFile(file)}>
                      <IconComp className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    
                    {/* Action Hotkeys row */}
                    <div className="flex items-center space-x-1.5 opacity-80 group-hover:opacity-100 transition">
                      <button
                        onClick={() => fileAction(file.id, "favorite")}
                        className={`p-2 rounded-lg bg-slate-950/60 hover:bg-slate-950 text-slate-400 transition ${file.isFavorite ? "text-amber-400 bg-amber-500/5 border border-amber-500/20" : ""}`}
                        title="Favorite"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                      
                      {file.isDeleted ? (
                        <>
                          <button
                            onClick={() => fileAction(file.id, "restore")}
                            className="p-2 rounded-lg bg-slate-950/60 hover:bg-emerald-500/10 text-emerald-400 hover:text-white transition"
                            title="Restore"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => fileAction(file.id, "permanent-delete")}
                            className="p-2 rounded-lg bg-slate-950/60 hover:bg-rose-500/10 text-rose-500 hover:text-white transition"
                            title="Permanently Delete File"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => fileAction(file.id, "delete")}
                          className="p-2 rounded-lg bg-slate-950/60 hover:bg-rose-500/10 text-rose-400 hover:text-slate-100 transition"
                          title="Trash"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xs font-bold text-white truncate hover:text-indigo-400 cursor-pointer" onClick={() => setPreviewFile(file)}>
                    {file.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono mt-1 w-full truncate">
                    <span>{formatBytes(file.size)}</span>
                    <span>•</span>
                    <span className="truncate">{file.folder} folder</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-950/50 mt-5 pt-3.5 text-[10px] text-slate-400">
                  <span className="font-mono text-slate-500">{new Date(file.createdAt).toLocaleDateString()}</span>
                  {!file.isDeleted && (
                    <button
                      onClick={() => downloadFile(file)}
                      className="text-xs p-1 h-7 text-indigo-400 hover:text-white transition flex items-center space-x-1 font-semibold uppercase"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Preview Modal Popup */}
      {previewFile && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-6 shadow-2xl relative animate-scale-up">
            
            <button
              onClick={() => setPreviewFile(null)}
              className="p-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:text-white rounded-xl text-slate-400 absolute right-4 top-4 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-4">
              <h3 className="text-base font-black text-white pr-8 truncate">
                {previewFile.name}
              </h3>
              
              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 border border-slate-900 rounded-2.5xl font-mono text-[11px] text-slate-400">
                <div>
                  <span className="text-slate-500 block mb-0.5">Asset Mime Type</span>
                  <span className="text-white font-bold">{previewFile.type}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">File Format Size</span>
                  <span className="text-white font-bold">{formatBytes(previewFile.size)}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Assigned Target Folder</span>
                  <span className="text-indigo-400 font-bold">{previewFile.folder}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Time Logged</span>
                  <span className="text-white font-bold">{new Date(previewFile.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Render dynamic base64 images inside previewer for great user experience */}
              {previewFile.type.startsWith("image/") && previewFile.processedUrl && previewFile.processedUrl !== "#" ? (
                <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/70 p-1 flex items-center justify-center h-48 max-h-48">
                  <img src={previewFile.processedUrl} className="max-w-full max-h-full object-contain rounded-xl" alt="Preview Image" referrerPolicy="no-referrer" />
                </div>
              ) : (
                <div className="border border-dashed border-slate-800 rounded-2xl bg-slate-950 p-12 text-center text-xs text-slate-500 font-mono">
                  📊 Direct sandbox viewer currently unavailable for heavy rendering container files.
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => { downloadFile(previewFile); setPreviewFile(null); }}
                className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 transition text-white rounded-xl font-bold text-xs uppercase cursor-pointer flex items-center justify-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Local Copy</span>
              </button>
              <button
                onClick={() => setPreviewFile(null)}
                className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold text-xs"
              >
                Close View
              </button>
            </div>

          </div>
        </div>
      )}

      {/* New Folder Modal */}
      {showFolderModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateFolder} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-6 shadow-2xl relative animate-scale-up">
            
            <button
              type="button"
              onClick={() => setShowFolderModal(false)}
              className="p-2 hover:bg-slate-850 rounded-xl text-slate-400 absolute right-4 top-4 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Create Directory Folder</h3>
              <p className="text-[10px] text-slate-400">Folders separate pipeline workspace groups, allowing automated processing configurations.</p>
              
              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Folder Name</label>
                <input
                  type="text"
                  required
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="e.g. Media Marketing"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase rounded-xl transition"
              >
                Create Folder
              </button>
              <button
                type="button"
                onClick={() => setShowFolderModal(false)}
                className="px-5 py-3 bg-slate-850 hover:bg-slate-800 text-slate-400 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
}
