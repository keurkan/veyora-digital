import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleApiRequest } from './server/inquiryApi.mjs';

function veyoraApiPlugin(): Plugin {
  return {
    name: 'veyora-inquiry-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.startsWith('/api/')) {
          await handleApiRequest(req, res);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), veyoraApiPlugin()],
  build: {
    target: 'esnext',
  },
});
