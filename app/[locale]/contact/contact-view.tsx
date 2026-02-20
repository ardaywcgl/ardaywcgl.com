"use client";

import { useState, FormEvent } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Github, Linkedin, Mail, Send, CheckCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";

export default function ContactView() {
    const t = useTranslations();
    const locale = useLocale();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        // Simulate form submission - in a real app, you'd send this to an API endpoint
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Reset form
        setFormData({ name: "", email: "", message: "" });
        setIsSubmitting(false);
        setSubmitStatus("success");

        // Reset success message after 5 seconds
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
        <div className="flex flex-col overflow-hidden bg-grid-pattern min-h-screen">
            {/* Page Header */}
            <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary/30 backdrop-blur-sm">
                <div className="mx-auto max-w-3xl text-center">
                    <FadeIn direction="down">
                        <h1 className="text-4xl font-bold text-foreground mb-4">
                            {t("contact.title")}
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {t("contact.subtitle")}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Contact Section */}
            <section className="px-4 sm:px-6 lg:px-8 py-20">
                <div className="mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <FadeIn delay={0.2} className="h-full">
                            <div className="bg-card text-card-foreground p-8 rounded-xl border border-border shadow-sm h-full">
                                <h2 className="text-2xl font-semibold mb-6">
                                    {t("contact.sendMessage")}
                                </h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-medium text-foreground mb-2"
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
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                                            placeholder={t("contact.namePlaceholder")}
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-medium text-foreground mb-2"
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
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                                            placeholder={t("contact.emailPlaceholder")}
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="message"
                                            className="block text-sm font-medium text-foreground mb-2"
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
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
                                            placeholder={t("contact.messagePlaceholder")}
                                        />
                                    </div>
                                    {submitStatus === "success" && (
                                        <div className="flex items-center gap-2 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                                            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                            <p className="text-sm text-green-700 dark:text-green-300">
                                                {t("common.messageSent")}
                                            </p>
                                        </div>
                                    )}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg text-primary-foreground bg-primary hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg hover:-translate-y-0.5 transform duration-200"
                                    >
                                        {isSubmitting ? t("common.sending") : (
                                            <>
                                                {t("common.sendMessage")}
                                                <Send className="ml-2 h-5 w-5" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </FadeIn>

                        {/* Social Links */}
                        <FadeIn delay={0.4} className="h-full">
                            <div className="flex flex-col h-full">
                                <h2 className="text-2xl font-semibold text-foreground mb-6">
                                    {t("contact.connectWithMe")}
                                </h2>
                                <div className="space-y-4">
                                    <a
                                        href="mailto:yasirardaayvacioglu@gmail.com"
                                        className="flex items-center p-4 rounded-lg border border-border bg-card text-card-foreground hover:shadow-md hover:border-primary/50 transition-all group"
                                    >
                                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors mr-4">
                                            <Mail className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-semibold">
                                                Email
                                            </h3>
                                            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                                yasirardaayvacioglu@gmail.com
                                            </p>
                                        </div>
                                    </a>
                                    <a
                                        href="https://www.github.com/ardaywcgl"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center p-4 rounded-lg border border-border bg-card text-card-foreground hover:shadow-md hover:border-primary/50 transition-all group"
                                    >
                                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors mr-4">
                                            <Github className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-semibold">
                                                GitHub
                                            </h3>
                                            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                                github.com/ardaywcgl
                                            </p>
                                        </div>
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center p-4 rounded-lg border border-border bg-card text-card-foreground hover:shadow-md hover:border-primary/50 transition-all group"
                                    >
                                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors mr-4">
                                            <Linkedin className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-semibold">
                                                LinkedIn
                                            </h3>
                                            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                                linkedin.com/in/yasir-arda-ayvacioglu-7430a328b
                                            </p>
                                        </div>
                                    </a>
                                </div>
                                <div className="mt-8 p-6 rounded-lg border border-border bg-secondary/50 backdrop-blur-sm">
                                    <h3 className="text-base font-semibold text-foreground mb-2">
                                        {t("common.responseTime")}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {t("common.responseTimeDesc")}
                                    </p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </div>
    );
}

