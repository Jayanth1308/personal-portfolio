import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // The old hand-made resume was out of date; old links get the generated one.
      { source: "/Jayanth_GB_Resume_ATS.docx", destination: "/api/cv/docx", permanent: false },
      { source: "/work/security-command-center", destination: "/work/security-findings", permanent: true },
    ];
  },
};

export default nextConfig;
