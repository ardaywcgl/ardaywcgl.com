"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface FloatingSnippet {
  id: number;
  text: string;
  lang: string;
  top: string;
  left: string;
  delay: number;
  duration: number;
  rotateZ: number;
  color: string;
}

const snippets: FloatingSnippet[] = [
  {
    id: 1,
    text: "public async Task<Result> ExecuteAsync()",
    lang: "C# / .NET",
    top: "3%",
    left: "3%",
    delay: 0,
    duration: 8,
    rotateZ: -6,
    color: "from-purple-500/20 to-indigo-500/10 border-purple-500/30 text-purple-400",
  },
  {
    id: 2,
    text: "const engine = createServer(async (req, res) => {})",
    lang: "Node.js",
    top: "22%",
    left: "78%",
    delay: 1.2,
    duration: 9,
    rotateZ: 7,
    color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400",
  },
  {
    id: 3,
    text: "cv2.CascadeClassifier(cv2.data.haarcascades)",
    lang: "OpenCV / Python",
    top: "68%",
    left: "4%",
    delay: 2.5,
    duration: 10,
    rotateZ: 4,
    color: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400",
  },
  {
    id: 4,
    text: "SELECT * FROM routes JOIN stops USING(stop_id)",
    lang: "PostgreSQL",
    top: "76%",
    left: "75%",
    delay: 0.8,
    duration: 8.5,
    rotateZ: -5,
    color: "from-blue-500/20 to-sky-500/10 border-blue-500/30 text-sky-400",
  },
  {
    id: 5,
    text: "export const dynamic = 'force-static';",
    lang: "Next.js 14",
    top: "45%",
    left: "88%",
    delay: 3,
    duration: 9.5,
    rotateZ: -8,
    color: "from-pink-500/20 to-rose-500/10 border-pink-500/30 text-pink-400",
  },
  {
    id: 6,
    text: "git commit -m 'feat: 3D neural interactive engine'",
    lang: "Git",
    top: "42%",
    left: "2%",
    delay: 1.8,
    duration: 11,
    rotateZ: 5,
    color: "from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400",
  },
];

export default function FloatingCodeSpace() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse between -1 and 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div lang="en" aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden perspective-1500 -z-5">
      <div className="relative w-full h-full preserve-3d">
        {snippets.map((snippet) => (
          <motion.div
            key={snippet.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: [0.35, 0.55, 0.35],
              y: [0, -18, 0],
              x: mousePos.x * 24,
              rotateX: mousePos.y * -16,
              rotateY: mousePos.x * 20,
              rotateZ: snippet.rotateZ,
            }}
            transition={{
              opacity: { duration: snippet.duration, repeat: Infinity, ease: "easeInOut" },
              y: { duration: snippet.duration, repeat: Infinity, ease: "easeInOut", delay: snippet.delay },
              x: { duration: 0.8, ease: "easeOut" },
              rotateX: { duration: 0.8, ease: "easeOut" },
              rotateY: { duration: 0.8, ease: "easeOut" },
            }}
            style={{
              top: snippet.top,
              left: snippet.left,
              transformStyle: "preserve-3d",
            }}
            className="absolute hidden xl:block"
          >
            <div
              className={`px-3.5 py-2 rounded-xl backdrop-blur-xl bg-gradient-to-tr ${snippet.color} border shadow-2xl transition-all duration-300 font-mono text-xs`}
              style={{
                boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                <span className="text-[10px] tracking-wider uppercase font-bold opacity-75">
                  {snippet.lang}
                </span>
              </div>
              <code className="text-foreground/90 font-semibold whitespace-nowrap">
                {snippet.text}
              </code>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
