#!/usr/bin/env node
/**
 * IPCC BMAD Pack - Templates Validation Test
 * Validates all template files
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

function findTemplateFiles(dir) {
  let files = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      files = files.concat(findTemplateFiles(fullPath));
    } else if (item.endsWith('.md') && item !== 'README.md') {
      files.push(fullPath);
    }
  }

  return files;
}

function validateTemplateFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const fileName = path.basename(filePath);
  const issues = [];

  // Check for YAML front matter
  if (!content.startsWith('---')) {
    issues.push('Missing YAML front matter');
  } else {
    // Check for required YAML fields
    const yamlBlock = content.split('---')[1];
    if (yamlBlock) {
      const requiredFields = ['document_type:', 'phase:', 'client:', 'date:'];
      for (const field of requiredFields) {
        if (!yamlBlock.includes(field)) {
          issues.push(`Missing YAML field: ${field.replace(':', '')}`);
        }
      }
    }
  }

  // Check for commercial purpose section
  if (!content.includes('Commercial Purpose') && !content.includes('## Purpose')) {
    issues.push('Missing commercial purpose section');
  }

  // Check for DEMPE references
  const dempeKeywords = ['DEMPE', 'Development', 'Enhancement', 'Maintenance', 'Protection', 'Exploitation'];
  const hasDEMPE = dempeKeywords.some(keyword => content.includes(keyword));
  if (!hasDEMPE) {
    issues.push('No DEMPE references');
  }

  // Check for Isle of Man references
  if (!content.includes('Isle of Man') && !content.includes('IOM')) {
    issues.push('No Isle of Man reference');
  }

  // Check for governance/compliance sections
  if (!content.includes('Compliance') && !content.includes('Governance') && !content.includes('Risk')) {
    issues.push('No compliance/governance section');
  }

  // Check for substance evidence section
  if (!content.includes('Substance') && !content.includes('Evidence')) {
    issues.push('No substance evidence section');
  }

  // Check for placeholder fields
  const placeholders = content.match(/\[.*?\]/g);
  if (!placeholders || placeholders.length === 0) {
    issues.push('No placeholder fields found (template should have [FIELD] markers)');
  }

  return issues;
}

async function validateTemplates() {
  log('\n📋 IPCC BMAD Pack - Templates Validation', 'blue');
  log('━'.repeat(60), 'blue');

  const templatesDir = path.join(rootDir, 'templates');

  // Check templates directory exists
  log('\n📁 Checking templates directory...', 'blue');
  if (!fs.existsSync(templatesDir)) {
    error('templates/ directory not found');
    return false;
  }
  success('templates/ directory exists');

  // Check phase subdirectories exist
  log('\n📂 Checking phase subdirectories...', 'blue');
  for (let i = 0; i < 10; i++) {
    const phaseDir = `phase_${i}`;
    const phaseDirPath = path.join(templatesDir, phaseDir);

    if (fs.existsSync(phaseDirPath)) {
      success(`Phase directory exists: ${phaseDir}`);
    } else {
      error(`Phase directory missing: ${phaseDir}`);
    }
  }

  // Find all template files
  log('\n🔍 Finding template files...', 'blue');
  const templateFiles = findTemplateFiles(templatesDir);
  log(`  Found ${templateFiles.length} template files`, 'blue');

  if (templateFiles.length < 20) {
    warning(`Only ${templateFiles.length} template files found (expected 25-30+)`);
  } else {
    success(`${templateFiles.length} template files found`);
  }

  // Validate each template file
  log('\n📝 Validating template content...', 'blue');
  let validTemplates = 0;

  for (const templateFile of templateFiles) {
    const relativePath = path.relative(templatesDir, templateFile);
    const issues = validateTemplateFile(templateFile);

    if (issues.length === 0) {
      success(`Template valid: ${relativePath}`);
      validTemplates++;
    } else {
      error(`Template has issues: ${relativePath}`);
      issues.forEach(issue => log(`    - ${issue}`, 'red'));
    }
  }

  // Check template distribution across phases
  log('\n📊 Checking template distribution...', 'blue');
  for (let i = 0; i < 10; i++) {
    const phaseDir = `phase_${i}`;
    const phaseDirPath = path.join(templatesDir, phaseDir);

    if (fs.existsSync(phaseDirPath)) {
      const filesInPhase = fs.readdirSync(phaseDirPath).filter(f => f.endsWith('.md') && f !== 'README.md');
      if (filesInPhase.length > 0) {
        success(`Phase ${i} has ${filesInPhase.length} template(s)`);
      } else {
        warning(`Phase ${i} has no templates`);
      }
    }
  }

  // Check for README
  log('\n📖 Checking templates README...', 'blue');
  const readmePath = path.join(templatesDir, 'README.md');
  if (fs.existsSync(readmePath)) {
    success('templates/README.md exists');
  } else {
    warning('templates/README.md missing (recommended)');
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
    log('✅ TEMPLATES VALIDATION PASSED', 'green');
    return true;
  } else {
    log('❌ TEMPLATES VALIDATION FAILED', 'red');
    return false;
  }
}

// Run validation
validateTemplates().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  log(`\n❌ FATAL ERROR: ${err.message}`, 'red');
  process.exit(1);
});
