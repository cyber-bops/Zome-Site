import type { NextConfig } from 'next'

// Plain static pages: nothing runs on a server, so there is nothing to attack and
// nothing to scale. nginx serves the out/ folder (Dockerfile).
const config: NextConfig = {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
}
export default config
