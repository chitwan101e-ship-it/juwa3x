import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        has: [{type: "host", value: "juwa3x.vercel.app"}],
        destination: "https://www.juwa3x.com/",
        permanent: true,
      },
      {
        source: "/:path+",
        has: [{type: "host", value: "juwa3x.vercel.app"}],
        destination: "https://www.juwa3x.com/:path+",
        permanent: true,
      },
      {source: "/favicon.ico", destination: "/favicon.png", permanent: true},
      {source: "/journal/juwa777-download-guide%23android-installation", destination: "/journal/juwa777-download-guide#android-installation", permanent: true},
      {source: "/journal/juwa777-download-guide%23ios-installation", destination: "/journal/juwa777-download-guide#ios-installation", permanent: true},
      {source: "/game-worlds", destination: "/games", permanent: true},
      {source: "/journal/character-design", destination: "/journal/color-of-play", permanent: true},
      {source: "/journal/how-juwa777-can-refresh-your-mind", destination: "/faq#session-limits", permanent: true},
      {source: "/journal/reel-design", destination: "/journal/juwa-slots", permanent: true},
      {source: "/journal/underwater-worlds", destination: "/journal/juwa-fish-games", permanent: true},
      {source: "/journal/three-game-formats", destination: "/journal/juwa-777-games", permanent: true},
    ];
  },
};

export default nextConfig;
