import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Checked after static routes, so /llms.txt, /llms-full.txt and /robots.txt still win.
  async rewrites() {
    return [
      // The IndexNow key file: an IndexNow key is 8 to 128 letters, digits or dashes.
      { source: "/:key([A-Za-z0-9-]{8,128}).txt", destination: "/indexnow/:key" },
    ];
  },
};

export default nextConfig;
