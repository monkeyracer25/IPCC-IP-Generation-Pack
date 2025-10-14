#!/usr/bin/env node
// Governance helper: generate cover sheets and append control register entries
// ESM compatible
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

function usage() {
  console.log(`\nUsage:\n  ipcc-governance coversheet --client-dir <dir> --doc <path> [--phase N] [--agent ID] [--reviewer NAME] [--decision PASS|CONDITIONAL|BLOCK] [--status final|draft] [--deviations TEXT] [--notes TEXT] [--evidence TEXT]\n  ipcc-governance log --client-dir <dir> --doc <path> --phase N --agent ID [--status final|draft] [--reviewer NAME] [--decision ...] [--deviations TEXT] [--notes TEXT]\n`);
}

function parseArgs(argv) {
  const args = {};
  let key = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      key = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key] = true; // boolean flag
      } else {
        args[key] = next;
        i++;
      }
    } else if (!args._) {
      args._ = [a];
    } else {
      args._.push(a);
    }
  }
  return args;
}

function fileSha256(filePath) {
  const data = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(data).digest('hex');
}

function readClientInfo(clientDir) {
  const infoPath = path.join(clientDir, '.ipcc', 'client.json');
  if (!fs.existsSync(infoPath)) return {};
  try { return JSON.parse(fs.readFileSync(infoPath, 'utf8')); } catch { return {}; }
}

function parseYamlHeader(mdPath) {
  const content = fs.readFileSync(mdPath, 'utf8');
  if (!content.startsWith('---')) return {};
  const end = content.indexOf('\n---', 3);
  if (end === -1) return {};
  const header = content.slice(3, end).trim();
  const lines = header.split(/\r?\n/);
  const meta = {};
  for (const line of lines) {
    const m = line.match(/^([A-Za-z0-9_\-]+):\s*(.*)$/);
    if (!m) continue;
    const k = m[1].trim();
    let v = m[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (/^\d+$/.test(v)) v = Number(v);
    meta[k] = v;
  }
  return meta;
}

function renderTemplate(tpl, vars) {
  return tpl.replace(/\{\{\s*([a-zA-Z0-9_\-\.]+)\s*\}\}/g, (_, k) => {
    const val = vars[k];
    return (val === undefined || val === null) ? '' : String(val);
  });
}

function csvEscape(s) {
  if (s === undefined || s === null) return '';
  const str = String(s);
  if (/[",\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function appendControlRegister(clientDir, row) {
  const csvPath = path.join(clientDir, '.ipcc', 'control_register.csv');
  const header = 'timestamp,client,phase,document,agent,status,reviewer,decision,deviations,notes,sha256\n';
  if (!fs.existsSync(csvPath)) fs.writeFileSync(csvPath, header, { encoding: 'utf8' });
  const line = [
    row.timestamp,
    row.client,
    row.phase,
    row.document,
    row.agent,
    row.status,
    row.reviewer,
    row.decision,
    row.deviations,
    row.notes,
    row.sha256
  ].map(csvEscape).join(',') + '\n';
  fs.appendFileSync(csvPath, line, { encoding: 'utf8' });
  return csvPath;
}

function ensureAbsolute(clientDir, p) {
  if (!p) return p;
  return path.isAbsolute(p) ? p : path.join(clientDir, p);
}

async function main() {
  const argv = process.argv.slice(2);
  if (!argv.length) { usage(); process.exit(1); }
  const [cmd, ...rest] = argv;
  const args = parseArgs(rest);
  const clientDir = args['client-dir'];
  if (!clientDir) { console.error('Missing --client-dir'); usage(); process.exit(1); }
  const clientInfo = readClientInfo(clientDir);

  if (cmd === 'coversheet') {
    const docArg = args.doc;
    if (!docArg) { console.error('Missing --doc'); usage(); process.exit(1); }
    const docPath = ensureAbsolute(clientDir, docArg);
    if (!fs.existsSync(docPath)) { console.error(`Doc not found: ${docPath}`); process.exit(1); }

    const meta = parseYamlHeader(docPath);
    const baseName = path.basename(docPath, path.extname(docPath));
    const documentName = meta.doc || baseName;
    const agent = args.agent || meta.agent || '';
    const phase = String(args.phase || meta.phase || '');
    const generationDate = new Date().toISOString();
    const sha256 = fileSha256(docPath);
    const sourcePath = path.relative(clientDir, docPath);
    const deviations = args.deviations || '';
    const notes = args.notes || '';
    const evidenceRefs = args.evidence || '';
    const reviewer = args.reviewer || '';
    const decision = args.decision || '';
    const status = args.status || (meta.status || 'final');

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const packRoot = path.join(__dirname, '..');
    const tplPath = path.join(packRoot, 'governance', 'governance_coversheet.md');
    if (!fs.existsSync(tplPath)) { console.error(`Template not found: ${tplPath}`); process.exit(1); }
    const tpl = fs.readFileSync(tplPath, 'utf8');
    const rendered = renderTemplate(tpl, {
      document_name: documentName,
      agent,
      phase,
      generation_date: generationDate,
      sha256,
      source_path: sourcePath,
      deviations,
      notes,
      evidence_refs: evidenceRefs
    });
    const outDir = path.dirname(docPath);
    const outPath = path.join(outDir, `${baseName}_Governance_CoverSheet.md`);
    fs.writeFileSync(outPath, rendered, { encoding: 'utf8' });

    const row = {
      timestamp: generationDate,
      client: clientInfo.name || clientInfo.slug || '',
      phase,
      document: path.relative(clientDir, docPath),
      agent,
      status,
      reviewer,
      decision,
      deviations,
      notes,
      sha256
    };
    const csvPath = appendControlRegister(clientDir, row);
    console.log(`✅ Cover sheet written: ${outPath}`);
    console.log(`🧾 Control register updated: ${csvPath}`);
    return;
  }

  if (cmd === 'log') {
    const docArg = args.doc;
    const phase = String(args.phase || '');
    const agent = args.agent || '';
    if (!docArg || !phase || !agent) { console.error('Missing required flags: --doc --phase --agent'); usage(); process.exit(1); }
    const docPath = ensureAbsolute(clientDir, docArg);
    const sha256 = fs.existsSync(docPath) ? fileSha256(docPath) : '';
    const generationDate = new Date().toISOString();
    const row = {
      timestamp: generationDate,
      client: (readClientInfo(clientDir).name || readClientInfo(clientDir).slug || ''),
      phase,
      document: path.relative(clientDir, docPath),
      agent,
      status: args.status || 'final',
      reviewer: args.reviewer || '',
      decision: args.decision || '',
      deviations: args.deviations || '',
      notes: args.notes || '',
      sha256
    };
    const csvPath = appendControlRegister(clientDir, row);
    console.log(`🧾 Control register updated: ${csvPath}`);
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  usage();
  process.exit(1);
}

main().catch(err => { console.error(err); process.exit(1); });
