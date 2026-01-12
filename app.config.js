const IS_DEV = process.env.APP_VARIANT === "development";
const IS_PREVIEW = process.env.APP_VARIANT === "preview";

const getUniqueIdentifier = () => {
  if (IS_DEV) {
    return "com.sync.otaa.dev";
  }

  if (IS_PREVIEW) {
    return "com.sync.otaa.dev";
  }

  return "com.sync.otaa.dev";
};

const getAppName = () => {
  if (IS_DEV) {
    return "Otaa (Dev)";
  }

  if (IS_PREVIEW) {
    return "Otaa (Preview)";
  }

  return "Otaa: Amazeball";
};

export default ({ config }) => ({
  ...config,
  name: getAppName(),
  ios: {
    ...config.ios,
    bundleIdentifier: getUniqueIdentifier(),
  },
  android: {
    ...config.android,
    package: getUniqueIdentifier(),
  },
});
