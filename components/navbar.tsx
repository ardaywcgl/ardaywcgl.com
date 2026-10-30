"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Moon, Sun, Menu, X, Github, Youtube } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: `/${locale}`, label: t("common.home") },
    { href: `/${locale}/about`, label: t("common.about") },
    { href: `/${locale}/projects`, label: t("common.projects") },
    { href: `/${locale}/notes`, label: t("common.notes") },
    { href: `/${locale}/contact`, label: t("common.contact") },
  ];

  const switchLocale = (newLocale: string) => {
    const pathWithoutLocale = pathname.replace(`/${locale}`, "") || "/";
    router.push(`/${newLocale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`);
  };

  const isCurrentActive = (href: string) => {
    if (href === `/${locale}`) {
      return (
        pathname === `/${locale}` ||
        pathname === `/${locale}/` ||
        (locale === "tr" && (pathname === "/" || pathname === ""))
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-3 sm:top-5 inset-x-0 z-50 px-4 pointer-events-none">
      <div className="max-w-4xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Floating Pill Nav Dock */}
        <nav className="w-full glass-pill rounded-full px-3.5 sm:px-5 py-2 flex items-center justify-between border border-border/80 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-black/30">
          {/* Logo / Monogram */}
          <Link
            href={`/${locale}`}
            className="group flex items-center gap-2 pr-2 sm:pr-4 text-foreground font-bold tracking-tight text-sm sm:text-base hover:text-primary transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-indigo-500 flex items-center justify-center text-white font-mono text-xs font-bold shadow-sm group-hover:scale-105 transition-transform">
              YA
            </span>
            <span className="hidden sm:inline font-semibold">Yasir Arda</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const active = isCurrentActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    active
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-secondary/80 dark:bg-white/10 rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Action Icons (Language, Socials, Theme, Mobile toggle) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Quick GitHub Link */}
            <a
              href="https://github.com/ardaywcgl"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary/70 dark:hover:bg-white/10 rounded-full transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            {/* Quick YouTube Link */}
            <a
              href="https://www.youtube.com/@yasirardaayvacioglu4547"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex p-1.5 text-muted-foreground hover:text-red-500 hover:bg-secondary/70 dark:hover:bg-white/10 rounded-full transition-colors"
              aria-label="YouTube Channel"
            >
              <Youtube className="w-4 h-4" />
            </a>

            {/* Language Switcher Pill */}
            <button
              onClick={() => switchLocale(locale === "tr" ? "en" : "tr")}
              className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-secondary/70 dark:bg-white/10 text-foreground hover:bg-secondary transition-colors"
              aria-label="Switch Language"
            >
              {locale === "tr" ? "EN" : "TR"}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/70 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {mounted && theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/70 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 max-w-sm mx-auto glass-panel rounded-2xl p-4 border border-border/80 dark:border-white/10 shadow-2xl pointer-events-auto"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const active = isCurrentActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-2.5 text-sm font-medium rounded-xl transition-colors flex items-center justify-between ${
                      active
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-foreground/80 hover:bg-secondary/60"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

