/**
 * Stateless Zero-Docker Serverless Execution Proxy (Vercel / Netlify / Node-compatible)
 *
 * Route: POST /api/code/execute
 * Body:  { language: 'cpp' | 'java' | 'python', code: string, stdin?: string }
 *
 * Environment Variables (optional — defaults to open Wandbox cloud with zero keys):
 *   CODE_RUNNER_PROVIDER = 'wandbox' | 'onlinecompiler' | 'judge0'
 *   CODE_RUNNER_API_KEY  = '<your provider key>'
 *   CODE_RUNNER_URL      = '<custom Judge0/OnlineCompiler base URL>'
 *   CODE_RUNNER_HOST     = '<RapidAPI host header if using RapidAPI>'
 */
import { executeCodeOnCloud } from '../../src/services/codeExecution/serverProxyCore';

interface MinimalRequest {
  method?: string;
  body?: unknown;
}

interface MinimalResponse {
  status: (code: number) => MinimalResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: unknown) => void;
  end: () => void;
}

export default async function handler(req: MinimalRequest, res: MinimalResponse): Promise<void> {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, transportError: 'Method Not Allowed. Use POST.' });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const result = await executeCodeOnCloud(body as never, {
    provider: process.env.CODE_RUNNER_PROVIDER,
    apiKey: process.env.CODE_RUNNER_API_KEY,
    apiUrl: process.env.CODE_RUNNER_URL,
    rapidApiHost: process.env.CODE_RUNNER_HOST,
  });

  res.status(result.ok ? 200 : 502).json(result);
}
