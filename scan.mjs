import { readFileSync, appendFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

export function buildPayload(paths, read = (p) => readFileSync(p, 'utf8')) {
  return { files: paths.map((path) => ({ path, content: read(path) })) };
}
export function shouldFail(verdict, failOn = 'BLOCK') {
  if (failOn === 'WARN') return verdict === 'WARN' || verdict === 'BLOCK';
  return verdict === 'BLOCK';
}

async function main() {
  const apiUrl = (process.env.PG_API_URL || 'https://provenancegate-api.dlddb23698pupiltaiwanese.workers.dev').replace(/\/$/, '');
  let paths = (process.env.PG_FILES || '').split(/\s+/).filter(Boolean);
  if (!paths.length) paths = execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter((p) => /\.(js|ts|tsx|jsx|py|java|go|rb|php|cs|cpp|c|h|rs|swift|kt)$/.test(p));
  if (!paths.length) { console.log('ProvenanceGate: no source files to scan, PASS'); return; }
  const headers = { 'Content-Type': 'application/json' };
  if (process.env.PG_RAPIDAPI_KEY) { headers['X-RapidAPI-Key'] = process.env.PG_RAPIDAPI_KEY; headers['X-RapidAPI-Host'] = new URL(apiUrl).host; }
  const res = await fetch(apiUrl + '/v1/scan/batch', { method: 'POST', headers, body: JSON.stringify(buildPayload(paths)) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { console.error('ProvenanceGate API error', res.status, data); process.exit(2); }
  console.log(`ProvenanceGate verdict: ${data.verdict}`, data.summary);
  for (const r of data.results || []) if (r.verdict !== 'PASS') console.log(`- ${r.path}: ${r.verdict} riskScore=${r.riskScore}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `verdict=${data.verdict}\n`);
  if (shouldFail(data.verdict, process.env.PG_FAIL_ON || 'BLOCK')) process.exit(1);
}
if (import.meta.url === `file://${process.argv[1]}`) main();
