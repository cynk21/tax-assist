import { ExpoRoot } from "expo-router";
import { registerRootComponent } from "expo";

// The context should be the 'src/app' directory
const ctx = require.context("./src/app");

export function App() {
  return <ExpoRoot context={ctx} />;
}

registerRootComponent(App);
