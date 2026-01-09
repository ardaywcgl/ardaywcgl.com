"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/projects";

const categories = ["All", "Backend", "Full Stack", "School", "Personal"] as const;

export default function ProjectsPage() {
    const t = useTranslations();
    const locale = useLocale();
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProjects =
        selectedCategory === "All"
            ? projects
            : projects.filter((project) => project.category === selectedCategory);

    return (
        <div className="flex flex-col">
            {/* Page Header */}
            <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                        {t("projects.title")}
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
                        {t("projects.subtitle")}
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="px-4 sm:px-6 lg:px-8 py-8 border-b border-gray-200 dark:border-gray-800">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-wrap gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${selectedCategory === category
                                        ? "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900"
                                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                                    }`}
                            >
                                {category === 'All' ? t('common.all') : t(`common.${category.toLowerCase().replace(' ', '')}`)}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="px-4 sm:px-6 lg:px-8 py-16">
                <div className="mx-auto max-w-7xl">
                    {filteredProjects.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-lg text-gray-600 dark:text-gray-400">
                                {t("projects.noProjects")}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
