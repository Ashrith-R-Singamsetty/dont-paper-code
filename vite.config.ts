import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { executeCodeOnCloud } from './src/services/codeExecution/serverProxyCore';

function dpcCloudCodeRunnerPlugin(): Plugin {
  return {
    name: 'dpc-cloud-code-runner',
    configureServer(server) {
      server.middlewares.use('/api/code/execute', (req, res, next) => {
        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }
        if (req.method !== 'POST') {
          next();
          return;
        }

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk.toString();
          if (rawBody.length > 65536) {
            req.destroy();
          }
        });
        req.on('end', async () => {
          try {
            const parsed = JSON.parse(rawBody || '{}');
            const result = await executeCodeOnCloud(parsed, {
              provider: process.env.CODE_RUNNER_PROVIDER,
              apiKey: process.env.CODE_RUNNER_API_KEY,
              apiUrl: process.env.CODE_RUNNER_URL,
              rapidApiHost: process.env.CODE_RUNNER_HOST,
            });
            res.statusCode = result.ok ? 200 : 502;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
          } catch (err) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: false,
                provider: 'dev-proxy',
                stdout: '',
                stderr: '',
                compileError: '',
                exitCode: -1,
                transportError: err instanceof Error ? err.message : 'Invalid JSON payload',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), dpcCloudCodeRunnerPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    chunkSizeWarningLimit: 2500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('components/coder') ||
            id.includes('services/codeExecution') ||
            id.includes('data/codingChallenges') ||
            id.includes('node_modules/@codemirror') ||
            id.includes('node_modules/@lezer')
          ) {
            return 'studio-coder';
          }
          if (id.includes('components/foundations/FoundationsView') || id.includes('components/foundations/playgrounds')) {
            return 'studio-foundations';
          }
          if (id.includes('foundationsProblems') || id.includes('data/foundations')) {
            return 'curriculum-foundations';
          }
          if (id.includes('dsaProblems')) {
            return 'curriculum-dsa';
          }
          if (id.includes('systemDesignLessons')) {
            return 'curriculum-system-design';
          }
          if (id.includes('aptitudeData')) {
            return 'curriculum-aptitude';
          }
          if (id.includes('gfgCurriculum') || id.includes('RoadmapView')) {
            return 'curriculum-gfg';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
});
