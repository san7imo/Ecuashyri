import type { NextConfig } from "next";

const outputMode = process.env.NEXT_OUTPUT_MODE;
const isStaticExport = outputMode === "export";
const isStandalone = outputMode === "standalone";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : isStandalone ? "standalone" : undefined,
  images: {
    unoptimized: isStaticExport,
  },
  poweredByHeader: false,
};

export default nextConfig;
