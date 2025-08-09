import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {process.env.EXPO_PUBLIC_ENVIRONMENT === "storybook" ? (
        <Link href="/storybook">Open Storybook</Link>
      ) : (
        <Text>App is not running storybook</Text>
      )}
    </View>
  );
}
