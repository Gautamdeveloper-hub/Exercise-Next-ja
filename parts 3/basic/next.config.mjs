/** @type {import('next').NextConfig} */
images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
        search: '',
      },
    ],
};
  export default nextConfig;
