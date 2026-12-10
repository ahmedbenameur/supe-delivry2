import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.koulni.customer",
  appName: "koulni",
  webDir: "dist",
  server: {
    url: "https://supe-delivry2.onrender.com/customer/login",
  },
};

export default config;
