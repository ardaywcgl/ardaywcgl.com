import type { Config } from 'tailwindcss';

// Tailwind yalnızca yazılar ve 404 sayfasında kullanılır; vapurlu dünyanın stili kendi modülündedir.
const config: Config = {
  content: ['./components/**/*.tsx', './app/**/*.tsx'],
  theme: {
    extend: {
      colors: { ink: '#12343b', soft: '#3f5f65', paper: '#fbfaf5', mist: '#d3e5e1', line: '#c9d6d3', erguvan: '#a8326f' },
    },
  },
};
export default config;
