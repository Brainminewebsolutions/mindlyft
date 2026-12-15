import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const cspReportOnly = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "https://www.googletagmanager.com https://*.googletagmanager.com",
    "https://www.google-analytics.com https://*.google-analytics.com https://ssl.google-analytics.com",
    "https://tagmanager.google.com https://www.google.com https://www.gstatic.com",
    "https://www.googleadservices.com https://googleads.g.doubleclick.net",
    "https://www.clarity.ms https://*.clarity.ms",
    "https://connect.facebook.net",
    "https://checkout.razorpay.com",
  ].join(" "),
  [
    "script-src-elem 'self' 'unsafe-inline'",
    "https://www.googletagmanager.com https://*.googletagmanager.com",
    "https://www.google-analytics.com https://*.google-analytics.com https://ssl.google-analytics.com",
    "https://tagmanager.google.com https://www.google.com https://www.gstatic.com",
    "https://www.googleadservices.com https://googleads.g.doubleclick.net",
    "https://www.clarity.ms https://*.clarity.ms",
    "https://connect.facebook.net",
    "https://checkout.razorpay.com",
  ].join(" "),
  [
    "style-src 'self' 'unsafe-inline'",
    "https://tagmanager.google.com https://fonts.googleapis.com",
  ].join(" "),
  [
    "img-src 'self' data: blob:",
    "https://www.googletagmanager.com https://*.googletagmanager.com",
    "https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com",
    "https://www.google.com https://www.google.co.in https://ssl.gstatic.com https://www.gstatic.com",
    "https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.g.doubleclick.net",
    "https://*.clarity.ms https://c.bing.com",
    "https://www.facebook.com https://connect.facebook.net",
    "https://apimindlyftai.mindlyftai.com https://images.unsplash.com",
    "https://i.vimeocdn.com https://checkout.razorpay.com https://cdn.razorpay.com",
  ].join(" "),
  [
    "connect-src 'self'",
    "https://www.googletagmanager.com https://*.googletagmanager.com",
    "https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com",
    "https://stats.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://www.google.co.in https://www.googleadservices.com https://pagead2.googlesyndication.com",
    "https://*.clarity.ms https://c.bing.com",
    "https://www.facebook.com https://connect.facebook.net",
    "https://apimindlyftai.mindlyftai.com wss://apimindlyftai.mindlyftai.com",
    "https://script.google.com https://script.googleusercontent.com",
    "https://api.razorpay.com https://lumberjack.razorpay.com https://checkout.razorpay.com",
    "https://vimeo.com https://player.vimeo.com https://*.vimeocdn.com",
  ].join(" "),
  [
    "frame-src 'self'",
    "https://www.googletagmanager.com https://tagmanager.google.com https://tagassistant.google.com",
    "https://td.doubleclick.net https://bid.g.doubleclick.net",
    "https://www.google.com https://maps.google.com",
    "https://www.facebook.com",
    "https://player.vimeo.com https://vimeo.com",
    "https://api.razorpay.com https://checkout.razorpay.com",
  ].join(" "),
  "font-src 'self' data: https://fonts.gstatic.com",
  "media-src 'self' blob: https://*.vimeocdn.com https://apimindlyftai.mindlyftai.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join("; ");

const STATIC_LANDING_PAGES = [
  "agentic-ai",
  "ai-security",
  "cloud-computing",
  "cybersecurity-advanced-60-hour-course",
  "cybersecurity-beginner-40-hour-course",
  "cybersecurity-complete-100-hours-course",
  "cybersecurity-complete-100-hours-course-v2",
  "data-analytics",
  "deep-learning",
] as const;

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.31.218'],
  poweredByHeader: false,
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  images: {
    unoptimized: !isProd,
    remotePatterns: [
      { protocol: "https", hostname: "localhost", port: "7039", pathname: "/uploads/**" },
       { protocol: "https", hostname: "apimindlyftai.mindlyftai.com", pathname: "/uploads/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },

  compiler: {
    removeConsole: isProd ? { exclude: ["error", "warn"] } : false,
  },

  async redirects() {
    return [
      { source: "/iit", destination: "/iit-kanpur-cyber-security-course", permanent: true },
      { source: "/workshops", destination: "/ai-workshops", permanent: true },
      { source: "/workshops/:slug", destination: "/ai-workshops/:slug", permanent: true },
      { source: "/ethical-hacking", destination: "/cybersecurity-beginner-40-hour-course", permanent: true },
      { source: "/ethical-hacking/thank-you", destination: "/cybersecurity-beginner-40-hour-course/thank-you", permanent: true },
      { source: "/soc-analyst", destination: "/cybersecurity-advanced-60-hour-course", permanent: true },
      { source: "/soc-analyst/thank-you", destination: "/cybersecurity-advanced-60-hour-course/thank-you", permanent: true },
      { source: "/fullstack-cyber", destination: "/cybersecurity-complete-100-hours-course", permanent: true },
      { source: "/fullstack-cyber/thank-you", destination: "/cybersecurity-complete-100-hours-course/thank-you", permanent: true },
    ];
  },

  async rewrites() {
    return STATIC_LANDING_PAGES.flatMap((slug) => [
      { source: `/${slug}`, destination: `/${slug}/index.html` },
      { source: `/${slug}.html`, destination: `/${slug}/index.html` },
      { source: `/${slug}/thank-you`, destination: `/${slug}/thank-you.html` },
    ]);
  },

  async headers() {
    if (!isProd) return [];

    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",    value: "nosniff" },
          { key: "X-Frame-Options",           value: "DENY" },
          { key: "X-XSS-Protection",          value: "0" },          // disabled intentionally
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
        ],
      },
    ];
  },
};

export default nextConfig;