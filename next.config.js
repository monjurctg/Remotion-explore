/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Temporarily commented out to allow external assets (Unsplash/Remotion) to load
  // These headers are normally required for SharedArrayBuffer (ffmpeg.wasm)
  // but they block images without CORP headers.
  /*
  headers: async () => {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "require-corp",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
        ],
      },
    ];
  },
  */
};

module.exports = nextConfig;
