"use client";

import { useState } from "react";
import { Terminal, Code2, Layers, Check, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DeveloperTerminal() {
  const [activeTab, setActiveTab] = useState<"code" | "json" | "bash">("code");
  const [copied, setCopied] = useState(false);

  const codeSnippet = `// developer.ts
interface SoftwareEngineer {
  name: string;
  university: string;
  major: string;
  specialization: string[];
  status: string;
  openToWork: boolean;
}

export const engineer: SoftwareEngineer = {
  name: "Yasir Arda Ayvacıoğlu",
  university: "Fırat Üniversitesi",
  major: "Software Engineering",
  specialization: [
    "Full-Stack Web (Next.js, Node.js)",
    "Desktop & Systems (C#, .NET, DevExpress)",
    "AI & Computer Vision (Python, OpenCV)",
    "High-Performance Database Architectures"
  ],
  status: "Crafting modern solutions & open source tools",
  openToWork: true
};`;

  const jsonSnippet = `{
  "github": "https://github.com/ardaywcgl",
  "totalRepositories": 28,
  "featuredProjects": [
    "BudgetTracker",
    "smartparkingmlsystem",
    "istanbultransportationassistant",
    "JaRv-s",
    "allgaming",
    "LlmChatbot"
  ],
  "location": "Türkiye",
  "languages": ["Turkish (Native)", "English"]
}`;

  const bashSnippet = `$ whoami
yasirarda

$ curl -s https://api.github.com/users/ardaywcgl | jq '.public_repos'
28 repositories

$ git status
On branch main
Your portfolio is up to date with origin/master.
All services operational. Ready for collaboration!`;

  const getActiveContent = () => {
    switch (activeTab) {
      case "code":
        return codeSnippet;
      case "json":
        return jsonSnippet;
      case "bash":
        return bashSnippet;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-zinc-950/80 backdrop-blur-2xl shadow-2xl overflow-hidden font-mono text-left">
      {/* Window Title Bar */}
      <div className="px-4 py-3 bg-secondary/50 dark:bg-zinc-900/80 border-b border-border/60 dark:border-white/5 flex items-center justify-between">
        {/* macOS Traffic Lights */}
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block border border-red-600/30" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block border border-amber-600/30" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block border border-emerald-600/30" />
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center space-x-1 sm:space-x-2 bg-secondary/80 dark:bg-zinc-950/60 p-1 rounded-lg border border-border/50 dark:border-white/5">
          <button
            onClick={() => setActiveTab("code")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              activeTab === "code"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">developer.ts</span>
          </button>
          <button
            onClick={() => setActiveTab("json")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              activeTab === "json"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">profile.json</span>
          </button>
          <button
            onClick={() => setActiveTab("bash")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              activeTab === "bash"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">terminal.sh</span>
          </button>
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/70 dark:hover:bg-white/5 transition-colors text-xs flex items-center gap-1"
          aria-label="Copy snippet"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline text-emerald-500">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Viewer */}
      <div className="p-4 sm:p-6 overflow-x-auto text-xs sm:text-sm leading-relaxed max-h-[380px] scrollbar-thin">
        <AnimatePresence mode="wait">
          <motion.pre
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="text-foreground/90 font-mono"
          >
            <code>{getActiveContent()}</code>
          </motion.pre>
        </AnimatePresence>
      </div>
    </div>
  );
}
