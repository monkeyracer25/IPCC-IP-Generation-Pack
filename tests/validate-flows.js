#!/usr/bin/env node
/**
 * IPCC BMAD Pack - Flows Validation Test
 * Validates all flow definition files
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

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

function validateFlowFile(filePath, phaseNum) {
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];

  // Check for required sections
  const requiredSections = [
    '# Phase',
    '## Prerequisites',
    '## Agents',
    '## Outputs',
    '## Success Criteria'
  ];

  for (const section of requiredSections) {
    if (!content.includes(section)) {
      issues.push(`Missing section: ${section}`);
    }
  }

  // Check phase number matches
  const phaseNumberMatch = content.match(/# Phase (\d+)/);
  if (phaseNumberMatch) {
    const declaredPhase = parseInt(phaseNumberMatch[1]);
    if (declaredPhase === phaseNum) {
      // Correct phase number
    } else {
      issues.push(`Phase number mismatch: file says ${declaredPhase}, expected ${phaseNum}`);
    }
  } else {
    issues.push('Phase number not found in content');
  }

  // Check for DEMPE references
  if (!content.includes('DEMPE') && !content.includes('Development') && !content.includes('Isle of Man')) {
    issues.push('No DEMPE or Isle of Man references');
  }

  // Check for governance mentions
  if (!content.includes('governance') && !content.includes('Governance')) {
    issues.push('No governance references');
  }

  return issues;
}

async function validateFlows() {
  log('\n🔄 IPCC BMAD Pack - Flows Validation', 'blue');
  log('━'.repeat(60), 'blue');

  const flowsDir = path.join(rootDir, 'flows');

  // Check flows directory exists
  log('\n📁 Checking flows directory...', 'blue');
  if (!fs.existsSync(flowsDir)) {
    error('flows/ directory not found');
    return false;
  }
  success('flows/ directory exists');

  // Check all 10 phase flows exist
  log('\n📄 Checking all 10 phase flows exist...', 'blue');
  for (let i = 0; i < 10; i++) {
    const phaseFile = `phase_${String(i).padStart(2, '0')}.md`;
    const phasePath = path.join(flowsDir, phaseFile);

    if (fs.existsSync(phasePath)) {
      success(`Flow exists: ${phaseFile}`);
    } else {
      error(`Flow missing: ${phaseFile}`);
    }
  }

  // Validate each flow file content
  log('\n📝 Validating flow file content...', 'blue');
  for (let i = 0; i < 10; i++) {
    const phaseFile = `phase_${String(i).padStart(2, '0')}.md`;
    const phasePath = path.join(flowsDir, phaseFile);

    if (!fs.existsSync(phasePath)) continue;

    const issues = validateFlowFile(phasePath, i);

    if (issues.length === 0) {
      success(`Flow valid: ${phaseFile}`);
    } else {
      error(`Flow has issues: ${phaseFile}`);
      issues.forEach(issue => log(`    - ${issue}`, 'red'));
    }
  }

  // Check flows are referenced in config.yaml
  log('\n🔗 Checking flows referenced in config.yaml...', 'blue');
  const configPath = path.join(rootDir, 'config.yaml');
  if (fs.existsSync(configPath)) {
    const configContent = fs.readFileSync(configPath, 'utf8');

    for (let i = 0; i < 10; i++) {
      const flowRef = `flows/phase_${String(i).padStart(2, '0')}.md`;
      if (configContent.includes(flowRef)) {
        success(`Flow referenced in config: phase_${String(i).padStart(2, '0')}`);
      } else {
        error(`Flow not referenced in config: phase_${String(i).padStart(2, '0')}`);
      }
    }
  } else {
    error('config.yaml not found');
  }

  // Check for README
  log('\n📖 Checking flows README...', 'blue');
  const readmePath = path.join(flowsDir, 'README.md');
  if (fs.existsSync(readmePath)) {
    success('flows/README.md exists');
  } else {
    warning('flows/README.md missing (recommended)');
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
    log('✅ FLOWS VALIDATION PASSED', 'green');
    return true;
  } else {
    log('❌ FLOWS VALIDATION FAILED', 'red');
    return false;
  }
}

// Run validation
validateFlows().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  log(`\n❌ FATAL ERROR: ${err.message}`, 'red');
  process.exit(1);
});
