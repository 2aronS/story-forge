import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'co.aiclient.risu',
  appName: 'Story-forge',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
