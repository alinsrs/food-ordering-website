/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'http',             // match your protocol
                hostname: '192.168.1.4',      // local IP (no port)
                port: '',                     // empty since not specified
                pathname: '/food-ordering/restaurants/menus/image/**',  // must match path
            },
        ],
        unoptimized: process.env.NODE_ENV === 'development', // optional: disable optimization locally
    },
};

export default nextConfig;
