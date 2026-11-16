import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
  appId: "com.example.practice",
  appName: "Practice",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
}

export default config
