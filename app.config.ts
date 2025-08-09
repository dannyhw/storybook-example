import { type ExpoConfig, ConfigContext } from "expo/config";

function getBundleIdentifier() {
  const isStorybook = process.env.EXPO_PUBLIC_ENVIRONMENT === "storybook";

  if (isStorybook) {
    return "com.dannyhw.expoapp.storybook";
  }

  return "com.dannyhw.expoapp";
}

function config({ config }: ConfigContext): Partial<ExpoConfig> {
  return {
    // this is the config from app.json
    ...config,
    ios: {
      ...config.ios,
      bundleIdentifier: getBundleIdentifier(),
      infoPlist: {
        ...config.ios?.infoPlist,
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      ...config.android,
      package: getBundleIdentifier(),
    },
  };
}

export default config;
