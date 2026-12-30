/** @type {import('next').NextConfig} */

const nextConfig = {
  env: {
    name: 'Spek KASM Registry',
    description: 'My KASM Regitry workspaces.',
    icon: 'https://frankvanderspek.github.io/kasmregistry/1.0/logo.svg',
    listUrl: 'https://frankvanderspek.github.io/kasmregistry/',
    contactUrl: 'https://github.com/frankvanderspek/kasregistry',
  },
  reactStrictMode: true,
  swcMinify: true,
  basePath: '/kasmregistry/1.0',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig
