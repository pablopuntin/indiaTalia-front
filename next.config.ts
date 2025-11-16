import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizeCss: false,  // evita Tailwind v4 runtime
    css: false,          // deshabilita el nuevo sistema CSS
    reactCompiler: false // ya lo arreglamos antes
  }
};

export default nextConfig;
