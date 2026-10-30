"use client";

import { useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Github, Linkedin, Mail, Send, CheckCircle2, Youtube, Sparkles, Clock, Check, Copy } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";

export default function ContactView() {
    const t = useTranslations();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);
    const [copiedEmail, setCopiedEmail] = useState(false);

    const emailAddress = "yasirardaayvacioglu@gmail.com";

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(emailAddress);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setFormData({ name: "", email: "", message: "" });
        setIsSubmitting(false);
        setSubmitStatus("success");

        setTimeout(() => {
            setSubmitStatus(null);
        }, 5000);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="flex flex-col relative min-h-screen overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10" />
            <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

            {/* Page Header */}
            <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-10 border-b border-border/40 relative">
                <div className="mx-auto max-w-4xl text-center">
                    <FadeIn direction="down">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono text-primary font-medium tracking-wide mb-6">
                            <Sparkles className="w-3.5 h-3.5 text-primary" />
                            <span>GET_IN_TOUCH</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground mb-4">
                            {t("contact.title")}
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            {t("contact.subtitle")}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Contact Section */}
            <section className="px-4 sm:px-6 lg:px-8 py-16 flex-1">
                <div className="mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {/* Contact Form */}
                        <FadeIn delay={0.1} className="lg:col-span-7 h-full">
                            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden h-full">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
                                
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/40">
                                    <div>
                                        <h2 className="text-2xl font-bold tracking-tight text-foreground">
                                            {t("contact.sendMessage")}
                                        </h2>
                                        <p className="text-xs font-mono text-muted-foreground mt-1">
                                            {"// direct_dispatch_form"}
                                        </p>
                                    </div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-2"
                                        >
                                            {t("contact.name")}
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-border/80 rounded-xl bg-background/60 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all backdrop-blur-sm text-sm"
                                            placeholder={t("contact.namePlaceholder")}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-2"
                                        >
                                            {t("contact.email")}
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-border/80 rounded-xl bg-background/60 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all backdrop-blur-sm text-sm"
                                            placeholder={t("contact.emailPlaceholder")}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="message"
                                            className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-2"
                                        >
                                            {t("contact.message")}
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            rows={6}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-border/80 rounded-xl bg-background/60 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all backdrop-blur-sm text-sm resize-none"
                                            placeholder={t("contact.messagePlaceholder")}
                                        />
                                    </div>

                                    {submitStatus === "success" && (
                                        <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                                            <CheckCircle2 className="h-5 w-5 shrink-0" />
                                            <p className="text-sm font-medium">
                                                {t("common.messageSent")}
                                            </p>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-xl text-primary-foreground bg-primary hover:bg-primary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0"
                                    >
                                        {isSubmitting ? (
                                            t("common.sending")
                                        ) : (
                                            <>
                                                <span>{t("common.sendMessage")}</span>
                                                <Send className="h-4 w-4" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </FadeIn>

                        {/* Social & Channel Links */}
                        <FadeIn delay={0.2} className="lg:col-span-5 flex flex-col justify-between space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">
                                    {t("contact.connectWithMe")}
                                </h2>
                                <p className="text-xs font-mono text-muted-foreground mb-6">
                                    {"// verified_social_profiles"}
                                </p>

                                <div className="space-y-3.5">
                                    {/* Email Card with quick copy */}
                                    <div className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-primary/50 transition-all group relative">
                                        <div className="flex items-center justify-between">
                                            <a
                                                href={`mailto:${emailAddress}`}
                                                className="flex items-center gap-3.5 flex-1 min-w-0"
                                            >
                                                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                                                    <Mail className="h-5 w-5" />
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="text-xs font-mono text-muted-foreground">Email</div>
                                                    <div className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                                                        {emailAddress}
                                                    </div>
                                                </div>
                                            </a>
                                            <button
                                                type="button"
                                                onClick={handleCopyEmail}
                                                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors ml-2 shrink-0"
                                                title={t("common.copyEmail")}
                                                aria-label={t("common.copyEmail")}
                                            >
                                                {copiedEmail ? (
                                                    <Check className="h-4 w-4 text-emerald-400" />
                                                ) : (
                                                    <Copy className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* GitHub */}
                                    <a
                                        href="https://www.github.com/ardaywcgl"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/[0.04] transition-all group"
                                    >
                                        <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors shrink-0">
                                            <Github className="h-5 w-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-xs font-mono text-muted-foreground">GitHub</div>
                                            <div className="text-sm font-medium text-foreground truncate group-hover:text-emerald-400 transition-colors">
                                                github.com/ardaywcgl
                                            </div>
                                        </div>
                                    </a>

                                    {/* LinkedIn */}
                                    <a
                                        href="https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel border border-white/10 hover:border-sky-500/50 hover:bg-sky-500/[0.04] transition-all group"
                                    >
                                        <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                                            <Linkedin className="h-5 w-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-xs font-mono text-muted-foreground">LinkedIn</div>
                                            <div className="text-sm font-medium text-foreground truncate group-hover:text-sky-400 transition-colors">
                                                yasir-arda-ayvacioglu
                                            </div>
                                        </div>
                                    </a>

                                    {/* YouTube */}
                                    <a
                                        href="https://www.youtube.com/@yasirardaayvacioglu4547"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel border border-white/10 hover:border-rose-500/50 hover:bg-rose-500/[0.04] transition-all group"
                                    >
                                        <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors shrink-0">
                                            <Youtube className="h-5 w-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-xs font-mono text-muted-foreground">YouTube</div>
                                            <div className="text-sm font-medium text-foreground truncate group-hover:text-rose-400 transition-colors">
                                                @yasirardaayvacioglu4547
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            {/* Response Time SLA Card */}
                            <div className="p-6 rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-md relative overflow-hidden">
                                <div className="flex items-center gap-2.5 mb-2 text-primary">
                                    <Clock className="w-4 h-4" />
                                    <h3 className="text-xs font-mono uppercase tracking-wider font-semibold">
                                        {t("common.responseTime")}
                                    </h3>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    {t("common.responseTimeDesc")}
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </div>
    );
}

