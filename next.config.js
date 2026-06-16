module.exports = {
  reactStrictMode: true,
  // Adjust the timeout for long running requests
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.timeout = 60000; // 60 seconds
    }
    return config;
  },
};