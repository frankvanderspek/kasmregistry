/** @type {import('next').NextConfig} */

const nextConfig = {
  env: {
    name: 'SpekKasmRegistry',
    description: 'My KASM Regitry workspaces.',
    icon: 'https://frankvanderspek.github.io/kasmregistry/1.1/logo.svg',
    listUrl: 'https://frankvanderspek.github.io/kasmregistry/',
    contactUrl: 'https://github.com/frankvanderspek/kasregistry',
  },
  reactStrictMode: true,
  output: 'export',
  basePath: '/kasmregistry/1.1',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig
