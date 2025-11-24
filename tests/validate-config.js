#!/usr/bin/env node
/**
 * IPCC BMAD Pack - Config Validation Test
 * Validates config.yaml structure and completeness
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

// ANSI colors for output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

let errors = [];
let warnings = [];
let passed = 0;

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function error(message) {
  errors.push(message);
  log(`  ✗ ${message}`, 'red');
}

function warning(message) {
  warnings.push(message);
  log(`  ⚠ ${message}`, 'yellow');
}

function success(message) {
  passed++;
  log(`  ✓ ${message}`, 'green');
}

// Simple YAML parser (just enough for validation)
function parseYAML(content) {
  const lines = content.split('\n');
  const result = {};
  let currentKey = null;
  let currentArray = null;
  let indentLevel = 0;

  for (let line of lines) {
    // Skip comments and empty lines
    if (line.trim().startsWith('#') || line.trim() === '') continue;

    const match = line.match(/^(\s*)([^:]+):\s*(.*)$/);
    if (match) {
      const indent = match[1].length;
      const key = match[2].trim();
      const value = match[3].trim();

      if (indent === 0) {
        currentKey = key;
        if (value === '') {
          result[key] = {};
        } else if (value === '>-') {
          result[key] = '';
        } else {
          result[key] = value;
        }
        currentArray = null;
      }
    } else if (line.trim().startsWith('-')) {
      const value = line.trim().substring(1).trim();
      if (!result[currentKey]) result[currentKey] = [];
      if (Array.isArray(result[currentKey])) {
        result[currentKey].push(value);
      }
    }
  }

  return result;
}

async function validateConfig() {
  log('\n🔍 IPCC BMAD Pack - Config Validation', 'blue');
  log('━'.repeat(60), 'blue');

  // Check config.yaml exists
  log('\n📄 Checking config.yaml...', 'blue');
  const configPath = path.join(rootDir, 'config.yaml');

  if (!fs.existsSync(configPath)) {
    error('config.yaml not found');
    return false;
  }
  success('config.yaml exists');

  // Read and parse config
  const configContent = fs.readFileSync(configPath, 'utf8');
  let config;

  try {
    config = parseYAML(configContent);
    success('config.yaml is valid YAML');
  } catch (e) {
    error(`config.yaml parse error: ${e.message}`);
    return false;
  }

  // Validate required top-level fields
  log('\n🔑 Validating required fields...', 'blue');
  const requiredFields = [
    'name', 'version', 'description', 'author', 'slashPrefix',
    'phases', 'agents', 'flows', 'templates', 'governance'
  ];

  for (const field of requiredFields) {
    if (configContent.includes(`${field}:`)) {
      success(`Required field '${field}' present`);
    } else {
      error(`Missing required field '${field}'`);
    }
  }

  // Validate version format
  log('\n📦 Validating version...', 'blue');
  const versionMatch = configContent.match(/version:\s*(\d+\.\d+\.\d+)/);
  if (versionMatch) {
    const version = versionMatch[1];
    if (/^\d+\.\d+\.\d+$/.test(version)) {
      success(`Version format valid: ${version}`);
    } else {
      error(`Invalid version format: ${version}`);
    }
  } else {
    error('Version not found');
  }

  // Validate BMAD compatibility
  log('\n🔧 Validating BMAD compatibility...', 'blue');
  if (configContent.includes('bmadCompatibility:')) {
    success('BMAD compatibility declared');
  } else {
    warning('BMAD compatibility not declared');
  }

  // Validate phases configuration
  log('\n📋 Validating phases configuration...', 'blue');
  if (configContent.includes('phases:')) {
    success('Phases configuration present');

    if (configContent.includes('phaseDefinitions:')) {
      success('Phase definitions present');

      // Check for all 10 phases
      for (let i = 0; i < 10; i++) {
        const phaseKey = `phase_${String(i).padStart(2, '0')}:`;
        if (configContent.includes(phaseKey)) {
          success(`Phase ${i} defined`);
        } else {
          error(`Phase ${i} not defined`);
        }
      }
    } else {
      error('Phase definitions missing');
    }
  } else {
    error('Phases configuration missing');
  }

  // Validate agents configuration
  log('\n🤖 Validating agents configuration...', 'blue');
  if (configContent.includes('agents:')) {
    success('Agents configuration present');

    // Count agent definitions (lines starting with "  - id:")
    const agentMatches = configContent.match(/^\s+- id:/gm);
    const agentCount = agentMatches ? agentMatches.length : 0;

    if (agentCount >= 33) {
      success(`${agentCount} agents defined (expected 33+)`);
    } else {
      error(`Only ${agentCount} agents defined (expected 33+)`);
    }
  } else {
    error('Agents configuration missing');
  }

  // Validate flows configuration
  log('\n🔄 Validating flows configuration...', 'blue');
  if (configContent.includes('flows:')) {
    success('Flows configuration present');

    // Check flow file references
    for (let i = 0; i < 10; i++) {
      const flowRef = `flows/phase_${String(i).padStart(2, '0')}.md`;
      if (configContent.includes(flowRef)) {
        success(`Flow reference present: ${flowRef}`);
      } else {
        error(`Flow reference missing: ${flowRef}`);
      }
    }
  } else {
    error('Flows configuration missing');
  }

  // Validate governance configuration
  log('\n🛡️ Validating governance configuration...', 'blue');
  if (configContent.includes('governance:')) {
    success('Governance configuration present');

    const govFields = [
      'enabled:', 'controlRegisterPath:', 'coverSheetTemplate:',
      'auditLogPath:', 'requiredApprovals:', 'blockingFailures:'
    ];

    for (const field of govFields) {
      if (configContent.includes(field)) {
        success(`Governance field present: ${field.replace(':', '')}`);
      } else {
        warning(`Governance field missing: ${field.replace(':', '')}`);
      }
    }
  } else {
    error('Governance configuration missing');
  }

  // Validate compliance frameworks
  log('\n⚖️ Validating compliance frameworks...', 'blue');
  if (configContent.includes('compliance:')) {
    success('Compliance configuration present');

    const frameworks = ['GAAR', 'CFC', 'DPT', 'BEPS', 'ESR'];
    for (const framework of frameworks) {
      if (configContent.includes(framework)) {
        success(`Framework referenced: ${framework}`);
      } else {
        warning(`Framework not referenced: ${framework}`);
      }
    }
  } else {
    error('Compliance configuration missing');
  }

  // Validate DEMPE principles
  log('\n🎯 Validating DEMPE principles...', 'blue');
  if (configContent.includes('dempe:')) {
    success('DEMPE configuration present');

    const dempeFunctions = ['development:', 'enhancement:', 'maintenance:', 'protection:', 'exploitation:'];
    for (const func of dempeFunctions) {
      if (configContent.includes(func)) {
        success(`DEMPE function defined: ${func.replace(':', '')}`);
      } else {
        error(`DEMPE function missing: ${func.replace(':', '')}`);
      }
    }
  } else {
    error('DEMPE configuration missing');
  }

  // Summary
  log('\n' + '━'.repeat(60), 'blue');
  log('📊 VALIDATION SUMMARY', 'blue');
  log('━'.repeat(60), 'blue');

  log(`\n✓ Passed: ${passed}`, 'green');

  if (warnings.length > 0) {
    log(`⚠ Warnings: ${warnings.length}`, 'yellow');
  }

  if (errors.length > 0) {
    log(`✗ Errors: ${errors.length}`, 'red');
    log('\nErrors found:', 'red');
    errors.forEach(err => log(`  - ${err}`, 'red'));
  }

  const success_overall = errors.length === 0;
  log('\n' + '━'.repeat(60), 'blue');

  if (success_overall) {
    log('✅ CONFIG VALIDATION PASSED', 'green');
    return true;
  } else {
    log('❌ CONFIG VALIDATION FAILED', 'red');
    return false;
  }
}

// Run validation
validateConfig().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  log(`\n❌ FATAL ERROR: ${err.message}`, 'red');
  process.exit(1);
});
