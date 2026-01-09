# Yasir Arda Ayvacıoğlu - Personal Website

A modern, bilingual (Turkish/English) autobiographical personal website built with Next.js, TypeScript, Tailwind CSS, and next-intl.

## Features

- **Modern Stack**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Internationalization**: Full Turkish (default) and English support with next-intl
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **SEO Optimized**: Proper metadata and semantic HTML for both languages
- **Fast Loading**: Optimized for performance
- **Accessible**: Built with accessibility in mind

## Pages

- **Home** (`/tr` or `/en`): Hero section, about preview, featured projects, skills, and CTA
- **About** (`/tr/about` or `/en/about`): Long-form autobiography, timeline, and personal values
- **Projects** (`/tr/projects` or `/en/projects`): Project gallery with filtering by category (Backend, Full Stack, School, Personal)
- **Notes** (`/tr/notes` or `/en/notes`): Blog/notes section for study notes and technical articles
- **Contact** (`/tr/contact` or `/en/contact`): Contact form and social links

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser. The default language is Turkish, but you can access English via `/en`.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
.
├── app/
│   ├── [locale]/           # Internationalized pages
│   │   ├── about/          # About page
│   │   ├── projects/       # Projects page
│   │   ├── notes/          # Notes/Blog pages
│   │   │   └── [slug]/     # Individual note pages
│   │   ├── contact/        # Contact page
│   │   ├── layout.tsx      # Locale layout with i18n
│   │   └── page.tsx        # Home page
│   ├── layout.tsx          # Root layout (redirects to locale)
│   ├── page.tsx            # Root page (redirects to default locale)
│   └── globals.css         # Global styles
├── components/             # Reusable components
│   ├── navbar.tsx         # Navigation bar with language switcher
│   ├── footer.tsx         # Footer
│   ├── project-card.tsx   # Project card component
│   └── theme-provider.tsx # Theme provider
├── lib/                   # Utility functions and data
│   └── projects.ts        # Project data (bilingual)
├── messages/              # Translation files
│   ├── tr.json           # Turkish translations
│   └── en.json           # English translations
├── i18n.ts               # Internationalization configuration
├── middleware.ts         # Next.js middleware for locale routing
└── public/               # Static assets
```

## Customization

- Update personal information in `app/[locale]/layout.tsx` (metadata)
- Modify project data in `lib/projects.ts` (bilingual format)
- Edit page content in individual page files under `app/[locale]/`
- Update translations in `messages/tr.json` and `messages/en.json`
- Customize colors in `tailwind.config.ts` and `app/globals.css`

## Content Structure

All content is written in both Turkish and English. The default language is Turkish, but users can switch between languages using the language switcher in the navbar.

- Projects include Problem, Solution, Outcome, and What I Learned sections in both languages
- Notes/Blog posts are available in both languages
- All UI text is internationalized

## License

MIT
