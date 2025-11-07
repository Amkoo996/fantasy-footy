const { withExpo } = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await withExpo(env, argv);
  // Enable WebAssembly for expo-sqlite web worker
  config.experiments = {
    ...(config.experiments || {}),
    asyncWebAssembly: true,
    topLevelAwait: true,
  };
  // Ensure .wasm files are emitted and resolvable
  config.module = config.module || { rules: [] };
  config.module.rules = config.module.rules || [];
  config.module.rules.push({
    test: /\.wasm$/,
    type: 'asset/resource',
  });
  return config;
};
