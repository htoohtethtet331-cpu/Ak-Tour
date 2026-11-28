import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { handler as telegramChannelHandler } from './netlify/functions/telegram-channel.js';

function localTelegramApiPlugin() {
  return {
    name: 'local-telegram-api',
    configureServer(server) {
      server.middlewares.use('/api/telegram-channel', async (req, res) => {
        try {
          const urlObj = new URL(req.url, 'http://localhost');
          const queryStringParameters = Object.fromEntries(urlObj.searchParams.entries());

          let body = '';
          if (req.method === 'POST') {
            body = await new Promise((resolve) => {
              let data = '';
              req.on('data', (chunk) => {
                data += chunk;
              });
              req.on('end', () => resolve(data));
            });
          }

          const response = await telegramChannelHandler({
            httpMethod: req.method,
            headers: req.headers,
            queryStringParameters,
            body
          });

          res.statusCode = response.statusCode || 200;
          if (response.headers) {
            Object.entries(response.headers).forEach(([k, v]) => res.setHeader(k, v));
          }
          res.end(response.body || '');
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), localTelegramApiPlugin()],
  server: {
    port: 5173,
    open: false
  }
});
