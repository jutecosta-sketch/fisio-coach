import type { NextConfig } from 'next';

// BASE_PATH serve solo per pubblicare in una sottocartella (GitHub Pages).
const basePath = process.env.BASE_PATH ?? '';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
