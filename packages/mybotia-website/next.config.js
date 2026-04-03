/** @type {import('next').NextConfig} */
const withLinaria = require('next-with-linaria');

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/user-guide',
        destination: 'https://docs.mybotia.com/user-guide/introduction',
        permanent: true,
      },
      {
        source: '/user-guide/section/:folder/:slug*',
        destination: 'https://docs.mybotia.com/user-guide/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/user-guide/:folder/:slug*',
        destination: 'https://docs.mybotia.com/user-guide/:folder/:slug*',
        permanent: true,
      },

      {
        source: '/developers',
        destination: 'https://docs.mybotia.com/developers/introduction',
        permanent: true,
      },
      {
        source: '/developers/section/:folder/:slug*',
        destination: 'https://docs.mybotia.com/developers/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/developers/:folder/:slug*',
        destination: 'https://docs.mybotia.com/developers/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/developers/:slug',
        destination: 'https://docs.mybotia.com/developers/:slug',
        permanent: true,
      },

      {
        source: '/mybotia-ui',
        destination: 'https://docs.mybotia.com/mybotia-ui/introduction',
        permanent: true,
      },
      {
        source: '/mybotia-ui/section/:folder/:slug*',
        destination: 'https://docs.mybotia.com/mybotia-ui/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/mybotia-ui/:folder/:slug*',
        destination: 'https://docs.mybotia.com/mybotia-ui/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/mybotia-ui/:slug',
        destination: 'https://docs.mybotia.com/mybotia-ui/:slug',
        permanent: true,
      },
    ];
  },
};

module.exports = withLinaria(nextConfig);
