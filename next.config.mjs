/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Migration 2026-12 : anciens slugs des lieux
      { source: "/lieux/aetheria", destination: "/lieux/eukosmia", permanent: true },
      { source: "/lieux/aethergard", destination: "/lieux/alethia", permanent: true },
      { source: "/lieux/academie-aethergard", destination: "/lieux/academie-dalethia", permanent: true },
      { source: "/lieux/fabrica", destination: "/lieux/talos", permanent: true },
      { source: "/lieux/veridian", destination: "/lieux/amadrys", permanent: true },
      { source: "/lieux/hydros", destination: "/lieux/hansemar", permanent: true },
      { source: "/lieux/gaya", destination: "/lieux/emblaronne", permanent: true },
      { source: "/lieux/orynx", destination: "/lieux/nishiki", permanent: true },
    ];
  },
};

export default nextConfig;
