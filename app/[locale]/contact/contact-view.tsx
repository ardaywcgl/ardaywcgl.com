"use client";

import { useState, FormEvent } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Github, Linkedin, Mail, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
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
        <div className="flex flex-col">
            {/* Page Header */}
            <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                        {t("contact.title")}
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400">
                        {t("contact.subtitle")}
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="px-4 sm:px-6 lg:px-8 py-16">
                <div className="mx-auto max-w-3xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                                {t("contact.sendMessage")}
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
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
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent transition-colors"
                                        placeholder={t("contact.namePlaceholder")}
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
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
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent transition-colors"
                                        placeholder={t("contact.emailPlaceholder")}
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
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
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent transition-colors resize-none"
                                        placeholder={t("contact.messagePlaceholder")}
                                    />
                                </div>
                                {submitStatus === "success" && (
                                    <div className="flex items-center gap-2 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                        <p className="text-sm text-green-700 dark:text-green-300">
                                            {t("common.messageSent")}
                                        </p>
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg text-white bg-gray-900 dark:bg-gray-100 dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

                        {/* Social Links */}
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                                {t("contact.connectWithMe")}
                            </h2>
                            <div className="space-y-4">
                                <a
                                    href="mailto:yasirardaayvaciioglu@gmail.com"
                                    className="flex items-center p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:shadow-lg transition-all group"
                                >
                                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors mr-4">
                                        <Mail className="h-6 w-6 text-gray-900 dark:text-gray-100" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                                            Email
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            yasirardaayvaciioglu@gmail.com
                                        </p>
                                    </div>
                                </a>
                                <a
                                    href="https://www.github.com/ardaywcgl"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:shadow-lg transition-all group"
                                >
                                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors mr-4">
                                        <Github className="h-6 w-6 text-gray-900 dark:text-gray-100" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                                            GitHub
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            github.com/ardaywcgl
                                        </p>
                                    </div>
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:shadow-lg transition-all group"
                                >
                                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors mr-4">
                                        <Linkedin className="h-6 w-6 text-gray-900 dark:text-gray-100" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                                            LinkedIn
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            linkedin.com/in/yasir-arda-ayvacioglu-7430a328b
                                        </p>
                                    </div>
                                </a>
                            </div>
                            <div className="mt-8 p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
                                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                    {t("common.responseTime")}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {t("common.responseTimeDesc")}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
