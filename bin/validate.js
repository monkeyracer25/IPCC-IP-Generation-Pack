#!/usr/bin/env node
// Simple validation tool for IPCC BMAD Pack
import fs from 'fs';
import path from 'path';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const key = argv[i].slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        args[key] = next;
        i++;
      } else {
        args[key] = true;
      }
    }
  }
  return args;
}

function validateClientWorkspace(clientDir) {
  console.log(`\n🔍 Validating client workspace: ${clientDir}\n`);

  const checks = [
    { path: '.ipcc', type: 'dir', name: '.ipcc directory' },
    { path: '.ipcc/client.json', type: 'file', name: 'client.json' },
    { path: '.ipcc/control_register.csv', type: 'file', name: 'control register' },
    { path: 'User Uploads', type: 'dir', name: 'User Uploads directory' },
    { path: 'Documentation/IN PROCESS', type: 'dir', name: 'IN PROCESS directory' },
    { path: 'Documentation/COMPLETED', type: 'dir', name: 'COMPLETED directory' }
  ];

  let passed = 0;
  let failed = 0;

  for (const check of checks) {
    const fullPath = path.join(clientDir, check.path);
    const exists = fs.existsSync(fullPath);

    if (exists) {
      const stat = fs.statSync(fullPath);
      const correctType = (check.type === 'dir' && stat.isDirectory()) ||
                         (check.type === 'file' && stat.isFile());

      if (correctType) {
        console.log(`✅ ${check.name}`);
        passed++;
      } else {
        console.log(`❌ ${check.name} (wrong type)`);
        failed++;
      }
    } else {
      console.log(`❌ ${check.name} (not found)`);
      failed++;
    }
  }

  // Validate client.json content
  const clientJsonPath = path.join(clientDir, '.ipcc/client.json');
  if (fs.existsSync(clientJsonPath)) {
    try {
      const clientJson = JSON.parse(fs.readFileSync(clientJsonPath, 'utf8'));
      if (clientJson.slug && clientJson.name) {
        console.log(`✅ client.json has required fields (slug, name)`);
        passed++;
      } else {
        console.log(`❌ client.json missing required fields`);
        failed++;
      }
    } catch (err) {
      console.log(`❌ client.json is invalid JSON: ${err.message}`);
      failed++;
    }
  }

  console.log(`\n📊 Results: ${passed} passed, ${failed} failed\n`);

  if (failed > 0) {
    console.log(`⚠️  Workspace validation failed. Run 'ipcc-install' to fix issues.\n`);
    process.exit(1);
  } else {
    console.log(`✅ Workspace is valid!\n`);
    process.exit(0);
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const clientDir = args['client-dir'] || process.cwd();

  if (!fs.existsSync(clientDir)) {
    console.error(`❌ Directory not found: ${clientDir}`);
    process.exit(1);
  }

  validateClientWorkspace(clientDir);
}

main();
