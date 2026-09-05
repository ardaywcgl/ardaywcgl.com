"use client";

import { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Search, X, FolderGit2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard, { Project } from "@/components/project-card";
import { projects } from "@/lib/projects";
import { FadeIn } from "@/components/ui/fade-in";

const categories = ["All", "Full Stack", "AI & ML", "Backend", "Desktop & Tools", "Personal"] as const;

export default function ProjectsPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const isTR = locale === "tr";

  const categoryLabels: Record<string, string> = {
    All: t("common.all"),
    "Full Stack": t("common.fullstack"),
    "AI & ML": t("common.aiml"),
    Backend: t("common.backend"),
    "Desktop & Tools": t("common.desktoptools"),
    Personal: t("common.personal"),
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase();
      const name = (isTR ? project.name.tr : project.name.en).toLowerCase();
      const desc = (isTR ? project.description.tr : project.description.en).toLowerCase();
      const techs = project.technologies.map((tech) => tech.toLowerCase());

      return (
        name.includes(query) ||
        desc.includes(query) ||
        techs.some((tech) => tech.includes(query))
      );
    });
  }, [selectedCategory, searchQuery, isTR]);

  // Calculate counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length };
    categories.forEach((cat) => {
      if (cat !== "All") {
        counts[cat] = projects.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-dot-pattern">
      {/* PAGE HEADER */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-16 pb-14 overflow-hidden border-b border-border/60 dark:border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-gradient-to-r from-primary/10 via-indigo-500/10 to-cyan-500/10 blur-3xl rounded-full pointer-events-none -z-10" />

        <div className="mx-auto max-w-7xl">
          <FadeIn direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-4">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>{projects.length} Repositories & Solutions</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4">
              {t("projects.title")}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
              {t("projects.subtitle")}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CONTROLS (SEARCH & CATEGORIES) */}
      <section className="sticky top-16 sm:top-20 z-30 px-4 sm:px-6 lg:px-8 py-4 bg-background/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-border/60 dark:border-white/5 shadow-sm">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((category) => {
              const count = categoryCounts[category] || 0;
              if (count === 0 && category !== "All") return null;
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    active
                      ? "text-primary-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60 dark:hover:bg-white/5"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="active-filter-pill"
                      className="absolute inset-0 bg-primary rounded-xl shadow-md -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span>{categoryLabels[category] || category}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-secondary dark:bg-white/10 text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("projects.searchPlaceholder")}
              className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl border border-border/80 dark:border-white/10 bg-secondary/50 dark:bg-zinc-900/60 focus:bg-background dark:focus:bg-zinc-900 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 flex-1">
        <div className="mx-auto max-w-7xl">
          {/* Active Filter Results Info */}
          <div className="flex items-center justify-between mb-8 text-xs font-mono text-muted-foreground">
            <div>
              <span>{t("projects.showing")} </span>
              <span className="font-bold text-foreground">{filteredProjects.length}</span>{" "}
              <span>{t("projects.projectCount")}</span>
            </div>
            {(selectedCategory !== "All" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-primary hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>

          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20 glass-panel rounded-3xl p-8 max-w-md mx-auto border border-border/80 dark:border-white/10"
            >
              <div className="w-12 h-12 rounded-2xl bg-secondary/80 flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-base font-semibold text-foreground mb-2">
                {t("projects.noProjects")}
              </p>
              <p className="text-xs text-muted-foreground mb-6">
                Farklı bir arama terimi veya kategori deneyin.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
              >
                Tüm Projeleri Göster
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

