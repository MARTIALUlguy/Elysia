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
      // Migration 2026-12 : anciens slugs des personnages et de la chronologie
      { source: "/personnages/kaelen", destination: "/personnages/karn", permanent: true },
      { source: "/personnages/laura", destination: "/personnages/kara", permanent: true },
      { source: "/personnages/pere-de-kaelen", destination: "/personnages/klaus", permanent: true },
      { source: "/personnages/valerius", destination: "/personnages/solon-tirel", permanent: true },
      { source: "/chronologie/invocation-de-kaelen", destination: "/chronologie/invocation-de-karn", permanent: true },
      { source: "/glossaire/matiere-stellaire", destination: "/glossaire/anankrithe", permanent: true },
      { source: "/lieux/sideria", destination: "/lieux/talos", permanent: true },
      { source: "/personnages/archimage-de-sideria", destination: "/lieux/talos", permanent: true },
      { source: "/personnages/valerius-sylvar", destination: "/personnages/solon-tirel", permanent: true },
      { source: "/personnages/conseiller-dorynx", destination: "/personnages/caeris", permanent: true },
    ];
  },
};

export default nextConfig;
