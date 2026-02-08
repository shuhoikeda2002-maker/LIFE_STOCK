import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lifestock.game',
  appName: 'LIFESTOCK',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    ScreenOrientation: {
      orientation: 'landscape'
    }
  }
};

export default config;
