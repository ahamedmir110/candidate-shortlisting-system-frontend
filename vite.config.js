import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The browser talks only to Vite. Vite forwards /api to Spring Boot, so page and API share one
// origin and the HttpOnly cookie + XSRF-TOKEN cookie are first-party (no CORS needed).
// Local Spring Boot instead?  API_TARGET=http://localhost:8080 npm run dev
const API_TARGET = process.env.API_TARGET ?? 'https://candidate-shortlisting-system-backend-gklf.onrender.com';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': API_TARGET } },
  preview: { proxy: { '/api': API_TARGET } },
});
