const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static-assets-prod.fnp.qa",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
