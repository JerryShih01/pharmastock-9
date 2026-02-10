import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, '.', '');

  // Default to the provided key if env.API_KEY is not set
  // WARNING: Hardcoding API keys is not recommended for production security.
  const apiKey = env.API_KEY || 'AIzaSyCmiaPrPzCoCwa7YqPaIG6CGkO-FXUGO5Q';

  return {
    plugins: [react()],
    define: {
      // Define process.env.API_KEY safely for the browser environment
      // Use JSON.stringify to ensure it's a string literal in the build output
      'process.env.API_KEY': JSON.stringify(apiKey),
    },
  };
});