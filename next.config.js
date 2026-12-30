/** @type {import('next').NextConfig} */
const withNextIntl = require('next-intl/plugin')('./i18n.ts');

const nextConfig = {
  reactStrictMode: true,
  // Hakkımda ve İletişim artık ana sayfada; eski bağlantılar oraya gider.
  async redirects() {
    return ['about', 'contact'].flatMap((page) => [
      { source: `/${page}`, destination: '/', permanent: true },
      { source: `/tr/${page}`, destination: '/', permanent: true },
      { source: `/en/${page}`, destination: '/en', permanent: true },
    ]);
  },
};

module.exports = withNextIntl(nextConfig);
