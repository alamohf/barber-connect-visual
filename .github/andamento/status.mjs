#!/usr/bin/env node
// Coleta o estado do repositório e imprime UM JSON no stdout. Somente leitura (GET).
// No Actions usa o GITHUB_TOKEN (variável GH_TOKEN); localmente usa o login do `gh`.
// Uso: node .github/andamento/status.mjs > status.json
//
// SEGURANÇA: este script só lê a API do GitHub. Nunca faz checkout nem executa código de PR
// (o workflow usa pull_request_target; por isso nada aqui pode rodar código vindo de um PR).

import { execFileSync } from 'node:child_process';

const REPO = process.env.GITHUB_REPOSITORY || 'alamohf/barber-connect-visual';
const MAIN_REF = 'develop';

/** Roda `gh` e devolve { ok, out }. Nunca lança; stderr é descartado. */
function gh(args) {
  try {
    const out = execFileSync('gh', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: 64 * 1024 * 1024,
    });
    return { ok: true, out };
  } catch {
    return { ok: false, out: '' };
  }
}

const json = (args, fallback) => {
  const r = gh(args);
  if (!r.ok) return fallback;
  try {
    return JSON.parse(r.out);
  } catch {
    return fallback;
  }
};
const api = (path, fallback = null) => json(['api', path], fallback);
const decode = (file) =>
  file && file.content ? Buffer.from(file.content, 'base64').toString('utf8') : '';

// --- PRs, issues, branches -------------------------------------------------
const prs = json(
  ['pr', 'list', '--repo', REPO, '--state', 'all', '--limit', '100',
   '--json', 'number,title,state,baseRefName,headRefName,mergedAt,author'],
  [],
).map((p) => ({
  number: p.number,
  title: p.title,
  state: p.state, // OPEN | MERGED | CLOSED
  base: p.baseRefName,
  head: p.headRefName,
  author: p.author?.login ?? null,
  mergedAt: p.mergedAt ?? null,
}));

const issues = json(
  ['issue', 'list', '--repo', REPO, '--state', 'all', '--limit', '200',
   '--json', 'number,title,state,assignees'],
  [],
).map((i) => ({
  number: i.number,
  title: i.title,
  state: i.state, // OPEN | CLOSED
  assignees: (i.assignees ?? []).map((a) => a.login),
}));

const branchesRaw = api(`repos/${REPO}/branches?per_page=100`, []);
const branches = branchesRaw.map((b) => ({
  name: b.name,
  sha: b.commit?.sha ?? null,
  protected: b.protected === true, // campo legível sem permissão de admin
}));
const branchNames = branches.map((b) => b.name);
const protectedOf = (name) => branches.find((b) => b.name === name)?.protected === true;

// --- CI e README ------------------------------------------------------------
const workflows = api(`repos/${REPO}/contents/.github/workflows?ref=${MAIN_REF}`, []);
// O próprio painel (andamento.yml) não conta como CI de lint/test.
const ci = Array.isArray(workflows) &&
  workflows.some((f) => /\.ya?ml$/.test(f.name) && f.name !== 'andamento.yml');

const readme = decode(api(`repos/${REPO}/contents/README.md?ref=${MAIN_REF}`));
const readmeLovable = /lovable/i.test(readme);

// --- Por branch: pastas e dependências --------------------------------------
const refs = [];
for (const b of branches) {
  if (b.name === 'main' || !b.sha) continue;
  const tree = api(`repos/${REPO}/git/trees/${b.sha}?recursive=1`, { tree: [] });
  const paths = (tree.tree ?? []).map((t) => t.path);
  const has = (re) => paths.some((p) => re.test(p));

  let deps = {};
  try {
    const pkg = JSON.parse(decode(api(`repos/${REPO}/contents/package.json?ref=${b.sha}`)));
    deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };
  } catch {
    /* package.json ausente ou ilegível */
  }

  refs.push({
    name: b.name,
    domain: has(/^src\/domain\//),
    infraNeon: has(/^src\/infra\/neon\//),
    api: has(/^api\//),
    features: [...new Set(paths.map((p) => /^src\/features\/([^/]+)\//.exec(p)?.[1]).filter(Boolean))],
    lateralPhotos: paths.filter((p) => /^public\/images\/haircuts\/.+-lateral\.jpg$/.test(p)).length,
    deps: {
      neonServerless: '@neondatabase/serverless' in deps,
      leaflet: 'leaflet' in deps,
      reactLeaflet: 'react-leaflet' in deps,
      pg: 'pg' in deps,
      dotenv: 'dotenv' in deps,
    },
  });
}

process.stdout.write(JSON.stringify({
  repo: REPO,
  generatedAt: new Date().toISOString(),
  prs,
  issues,
  branches: branchNames,
  protected: { main: protectedOf('main'), develop: protectedOf('develop') },
  ci,
  readmeLovable,
  refs,
}));
