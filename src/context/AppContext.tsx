import React, { createContext, useContext, useState, useEffect } from "react";
import { User, ToolkitFile, ActivityLog, ToastMessage } from "../types";

interface AppContextType {
  user: User | null;
  files: ToolkitFile[];
  activities: ActivityLog[];
  toasts: ToastMessage[];
  theme: "dark" | "light";
  activeTab: "landing" | "dashboard" | "workspace" | "files" | "trash" | "admin" | "billing" | "settings" | "auth";
  selectedToolId: string | null;
  otpRequired: boolean;
  otpEmail: string;
  isLoading: boolean;
  setTheme: (t: "dark" | "light") => void;
  setActiveTab: (tab: any) => void;
  setSelectedToolId: (toolId: string | null) => void;
  addToast: (text: string, type?: "success" | "error" | "info" | "warning") => void;
  removeToast: (id: string) => void;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<string | null>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (name: string, email: string, plan?: string) => Promise<boolean>;
  refreshData: () => Promise<void>;
  uploadFile: (name: string, size: number, type: string, folder: string, base64Data?: string) => Promise<ToolkitFile | null>;
  fileAction: (fileId: string, action: "favorite" | "delete" | "restore" | "permanent-delete") => Promise<void>;
  executeTool: (toolId: string, options: any, activeFile: ToolkitFile | null, customText?: string) => Promise<{ success: boolean; result?: string; logs?: string[]; outputName?: string; outputSize?: number }>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [files, setFiles] = useState<ToolkitFile[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [theme, setThemeState] = useState<"dark" | "light">("dark");
  const [activeTab, setActiveTab] = useState<AppContextType["activeTab"]>("landing");
  const [selectedToolId, setSelectedToolIdState] = useState<string | null>(null);
  const [otpRequired, setOtpRequired] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Sync theme to root element for Tailwind v4 support
  const setTheme = (newTheme: "dark" | "light") => {
    setThemeState(newTheme);
    const root = window.document.documentElement;
    if (newTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  };

  const addToast = (text: string, type: ToastMessage["type"] = "success") => {
    const id = "toast-" + Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Run initial state loading on start
  useEffect(() => {
    // Autoload first mock user "Rishabh" to make the applet immediate and high-performance
    const token = localStorage.getItem("mediaforge_token") || "dummy-jwt-token-pro-user-1";
    if (token) {
      localStorage.setItem("mediaforge_token", token);
      fetchProfile(token);
    }
    setTheme("dark");
  }, []);

  const fetchProfile = async (token: string) => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          await loadFilesAndActivities(token);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadFilesAndActivities = async (token: string) => {
    try {
      const authHeader = { Authorization: `Bearer ${token}` };
      const [filesRes, activitiesRes] = await Promise.all([
        fetch("/api/files", { headers: authHeader }),
        fetch("/api/activities", { headers: authHeader })
      ]);

      if (filesRes.ok) {
        const fileData = await filesRes.json();
        setFiles(fileData.files);
      }
      if (activitiesRes.ok) {
        const actData = await activitiesRes.json();
        setActivities(actData.activities);
      }
    } catch (err) {
      console.error("Failed loading files/activities:", err);
    }
  };

  const refreshData = async () => {
    const token = localStorage.getItem("mediaforge_token");
    if (token) {
      await loadFilesAndActivities(token);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Login Failed", "error");
        return false;
      }

      localStorage.setItem("mediaforge_token", data.token);
      setUser(data.user);
      await loadFilesAndActivities(data.token);
      addToast(`Welcome back, ${data.user.name}!`, "success");
      setActiveTab("dashboard");
      return true;
    } catch (err) {
      addToast("Network credentials connectivity failure.", "error");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<string | null> => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Registration Failure", "error");
        return null;
      }

      localStorage.setItem("mediaforge_token", data.token);
      setUser(data.user);
      setOtpRequired(true);
      setOtpEmail(data.user.email);
      addToast(data.message, "info");
      return data.otp; // Return the generated OTP so we can auto-fill for perfect test flow!
    } catch (err) {
      addToast("Failed to create modern SaaS profile.", "error");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (otp: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp, userId: user?.id })
      });

      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "OTP verification failed.", "error");
        return false;
      }

      setOtpRequired(false);
      if (user) {
        setUser({ ...user, verified: true });
      }
      addToast("Account verified successfully!", "success");
      setActiveTab("dashboard");
      return true;
    } catch (err) {
      addToast("Error authenticating security OTP.", "error");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("mediaforge_token");
    setUser(null);
    setFiles([]);
    setActivities([]);
    addToast("Logged out successfully.", "info");
    setActiveTab("landing");
  };

  const updateProfile = async (name: string, email: string, plan?: string): Promise<boolean> => {
    try {
      const token = localStorage.getItem("mediaforge_token");
      const res = await fetch("/api/auth/update-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, email, plan })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        addToast("Profile metrics synchronized.", "success");
        return true;
      }
      addToast(data.error || "Profile revision failed.", "error");
      return false;
    } catch (err) {
      addToast("An error occurred.", "error");
      return false;
    }
  };

  const uploadFile = async (name: string, size: number, type: string, folder: string, base64Data?: string): Promise<ToolkitFile | null> => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem("mediaforge_token");
      const res = await fetch("/api/files/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, size, type, folder, dataBase64: base64Data })
      });

      const data = await res.json();
      if (res.ok) {
        setFiles((prev) => [...prev, data.file]);
        if (data.activity) {
          setActivities((prev) => [data.activity, ...prev]);
        }
        if (user) {
          setUser({ ...user, storageUsed: user.storageUsed + size });
        }
        addToast(`Uploaded ${name} successfully!`, "success");
        return data.file;
      }
      addToast(data.error || "Upload failed.", "error");
      return null;
    } catch (err) {
      addToast("File transport error.", "error");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const fileAction = async (fileId: string, action: "favorite" | "delete" | "restore" | "permanent-delete") => {
    try {
      const token = localStorage.getItem("mediaforge_token");
      const file = files.find(f => f.id === fileId);
      const res = await fetch("/api/files/actions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ fileId, action })
      });

      if (res.ok) {
        if (action === "permanent-delete") {
          setFiles((prev) => prev.filter(f => f.id !== fileId));
          addToast("Media deleted permanently.", "info");
        } else {
          const result = await res.json();
          // Update in local state
          setFiles((prev) => prev.map(f => f.id === fileId ? result.file : f));
          
          if (action === "delete") {
            addToast(`Moved '${file?.name}' to Archival Trash.`, "info");
            if (user && file) {
              setUser({ ...user, storageUsed: Math.max(0, user.storageUsed - file.size) });
            }
          } else if (action === "restore") {
            addToast(`Restored '${file?.name}' from trash.`, "success");
            if (user && file) {
              setUser({ ...user, storageUsed: user.storageUsed + file.size });
            }
          } else if (action === "favorite") {
             addToast(result.file.isFavorite ? "Saved to Favorites" : "Removed from Favorites", "success");
          }
        }
        await loadFilesAndActivities(token || "");
      }
    } catch (err) {
      addToast("Action transmission error.", "error");
    }
  };

  const executeTool = async (
    toolId: string,
    options: any,
    activeFile: ToolkitFile | null,
    customText?: string
  ): Promise<{ success: boolean; result?: string; logs?: string[]; outputName?: string; outputSize?: number }> => {
    const token = localStorage.getItem("mediaforge_token");
    const authHeader = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    };

    try {
      // Check if it is a real AI task calling the Gemini server proxies
      if (toolId === "aiImageCaption" || toolId === "aiImageDesc" || toolId === "ocrText") {
        if (!activeFile || !activeFile.processedUrl || activeFile.processedUrl === "#") {
          return { success: false, result: "Please select/upload a valid image file to process." };
        }
        // Send base64 to server proxy
        const promptText = toolId === "ocrText" ? "Perform OCR. Extract all written language and readable text from this image precisely. Do not summarize or format unless requested." : "Describe this image in beautiful, precise detail. Write down what you see, the mood, visual composition, and identify text if there is any.";
        addToast("Activating Gemini-3.5-Flash pipeline...", "info");
        
        const res = await fetch("/api/ai/describe", {
          method: "POST",
          headers: authHeader,
          body: JSON.stringify({
            dataBase64: activeFile.processedUrl,
            mimeType: activeFile.type,
            prompt: promptText
          })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          if (user) setUser({ ...user, credits: data.creditsLeft });
          // Add AI generation activity
          const aiActivity: ActivityLog = {
            id: "ai-act-" + Date.now(),
            userId: user?.id || "",
            type: "ai_generation",
            title: toolId === "ocrText" ? "OCR Extracted" : "AI Image Described",
            description: `Gemini analyzed '${activeFile.name}' successfully.`,
            timestamp: new Date().toISOString(),
            status: "completed"
          };
          setActivities(prev => [aiActivity, ...prev]);
          addToast("Gemini analysis successful!", "success");
          return { success: true, result: data.result };
        } else {
          return { success: false, result: data.error || "Gemini processing failed." };
        }
      }

      // Summarizer or translations or content creation templates
      if (toolId === "aiAudioSummary" || toolId === "aiDocSummary" || toolId === "aiTranslation" || toolId === "aiContentGen") {
        const textToAnalyze = customText || "Raw transcripts output or standard notes to convert...";
        let url = "/api/ai/summary";
        let body: any = { text: textToAnalyze, length: "medium" };

        if (toolId === "aiTranslation") {
          url = "/api/ai/translate";
          body = { text: textToAnalyze, targetLanguage: options.targetLanguage || "Spanish" };
        } else if (toolId === "aiContentGen") {
          url = "/api/ai/generate-content";
          body = { prompt: textToAnalyze, contextType: options.strategy || "Creative Campaign" };
        }

        addToast("Coaxing Gemini neural grids...", "info");
        const res = await fetch(url, {
          method: "POST",
          headers: authHeader,
          body: JSON.stringify(body)
        });

        const data = await res.json();
        if (res.ok && data.success) {
          if (user) setUser({ ...user, credits: data.creditsLeft });
          const aiActivity: ActivityLog = {
            id: "ai-act-" + Date.now(),
            userId: user?.id || "",
            type: "ai_generation",
            title: toolId === "aiTranslation" ? "Neural Translation" : "AI Copy Drafted",
            description: `Transmitted prompt chunk using neural transformers.`,
            timestamp: new Date().toISOString(),
            status: "completed"
          };
          setActivities(prev => [aiActivity, ...prev]);
          addToast("Content synthesized!", "success");
          return { success: true, result: data.result };
        } else {
          return { success: false, result: data.error || "Synthesis pipeline failed." };
        }
      }

      // Hard or direct simulated files processor
      const fileName = activeFile ? activeFile.name : `draft_${toolId}.media`;
      const fileSize = activeFile ? activeFile.size : 5000000;

      const res = await fetch("/api/process/pipeline", {
        method: "POST",
        headers: authHeader,
        body: JSON.stringify({
          toolId,
          options,
          fileName,
          fileSize
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        if (user) setUser({ ...user, credits: data.creditsLeft });
        setActivities((prev) => [data.activity, ...prev]);
        return {
          success: true,
          logs: data.logs,
          outputName: data.outputName,
          outputSize: data.outputSize
        };
      } else {
        return { success: false, result: data.error || "Media processor failed." };
      }
    } catch (err: any) {
      addToast(err.message || "An exception occurred.", "error");
      return { success: false, result: err.message };
    }
  };

  const setSelectedToolId = (toolId: string | null) => {
    setSelectedToolIdState(toolId);
    if (toolId) {
      setActiveTab("workspace");
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        files,
        activities,
        toasts,
        theme,
        activeTab,
        selectedToolId,
        otpRequired,
        otpEmail,
        isLoading,
        setTheme,
        setActiveTab,
        setSelectedToolId,
        addToast,
        removeToast,
        login,
        signup,
        verifyOtp,
        logout,
        updateProfile,
        refreshData,
        uploadFile,
        fileAction,
        executeTool
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider.");
  }
  return context;
};
