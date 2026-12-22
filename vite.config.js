import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// host: true → same Wi-Fi par phone se bhi "Network" URL open kar sakte ho
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173, open: true },
});
