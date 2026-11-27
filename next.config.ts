import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/anniversary/rsvp", destination: "/anniversary", permanent: false },
      { source: "/login", destination: "/", permanent: false },
      { source: "/dashboard", destination: "/", permanent: false },
      { source: "/directory", destination: "/", permanent: false },
      { source: "/privacy", destination: "/", permanent: false },
      { source: "/terms", destination: "/", permanent: false },
      { source: "/news/1", destination: "/news", permanent: false },
      { source: "/news/2", destination: "/news", permanent: false },
      { source: "/news/3", destination: "/news", permanent: false },
      { source: "/news/scholarship-fund-launch", destination: "/news", permanent: false },
      { source: "/news/thanksgiving-service-recap", destination: "/news", permanent: false },
      { source: "/news/mentorship-programme-launch", destination: "/news", permanent: false },
      { source: "/news/cultural-showcase-highlights", destination: "/news", permanent: false },
    ];
  },
};

export default nextConfig;
