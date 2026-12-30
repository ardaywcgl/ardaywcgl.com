"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Youtube, ArrowUpRight, Heart } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/80 dark:border-white/10 bg-secondary/30 dark:bg-zinc-950/80 backdrop-blur-xl mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand & Mission */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-indigo-500 flex items-center justify-center text-white font-mono text-xs font-bold">
                YA
              </span>
              <span className="font-bold text-foreground tracking-tight">
                {t("common.name")}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {t("common.tagline")}
            </p>
            {/* Live Operational Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{t("common.openToWork")}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 lang="en" className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={`/${locale}`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("common.home")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("common.about")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/projects`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("common.projects")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("common.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Presence */}
          <div className="space-y-3">
            <h4 lang="en" className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
              Connect & Socials
            </h4>
            <div className="flex flex-col space-y-2 text-sm">
              <a
                href="https://github.com/ardaywcgl"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Github className="w-4 h-4 text-foreground/70 group-hover:text-foreground" />
                <span>github.com/ardaywcgl</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Linkedin className="w-4 h-4 text-blue-500/80 group-hover:text-blue-500" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="https://www.youtube.com/@yasirardaayvacioglu4547"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Youtube className="w-4 h-4 text-red-500/80 group-hover:text-red-500" />
                <span>YouTube Channel</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="mailto:yasirardaayvacioglu@gmail.com"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Mail className="w-4 h-4 text-primary/80 group-hover:text-primary" />
                <span>yasirardaayvacioglu@gmail.com</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/60 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p suppressHydrationWarning>© {currentYear} {t("common.name")}. Built with Next.js 14, Tailwind & TypeScript.</p>
          <div className="flex items-center gap-4 font-mono">
            <span>Türkiye (UTC+3)</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Engineered with <Heart className="w-3 h-3 text-red-500 inline fill-red-500" /> & Passion
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

