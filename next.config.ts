import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // One address for search engines: www answered with a full copy of the site.
    async redirects() {
        return [
            {
                source: "/:path*",
                has: [{ type: "host", value: "www.masazesara.cz" }],
                destination: "https://masazesara.cz/:path*",
                permanent: true,
            },
            // Haircuts and nails are no longer offered, old links lead to the massages.
            { source: "/:service(kadernictvi|nehty)", destination: "/", permanent: true },
        ];
    },
};

export default nextConfig;
