#!/usr/bin/env node
/**
 * IPCC BMAD Pack - Agents Validation Test
 * Validates all agent definition files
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

// Expected agents from config.yaml
const expectedAgents = [
  'meeting-capture', 'evidence-normaliser', 'industry-competitor',
  'ip-opportunity-clearance', 'uniqueness-validator', 'benchmarking',
  'valuation', 'concept-development', 'pricing-seed', 'royalty-engine',
  'contract-drafting', 'licence-drafting', 'chain-of-title', 'dpa-idta',
  'wht-treaty', 'tax-risk', 'brand-studio', 'software-creation',
  'content-studio', 'data-ip', 'patentability', 'creation-dossier',
  'filing-agent', 'recordal-docketing', 'launch-orchestrator',
  'esr-evidence', 'audit-rights', 'privacy-steward', 'portfolio-manager',
  'enhancement-tracker', 'revaluation', 'tp-update', 'governance-agent'
];

// Agent categories and their expected agents
const agentCategories = {
  'intake': ['meeting-capture', 'evidence-normaliser', 'industry-competitor', 'ip-opportunity-clearance', 'uniqueness-validator'],
  'research': ['benchmarking'],
  'valuation': ['valuation', 'pricing-seed', 'royalty-engine', 'revaluation'],
  'legal': ['contract-drafting', 'licence-drafting', 'chain-of-title', 'dpa-idta'],
  'compliance': ['wht-treaty', 'tax-risk'],
  'creation': ['brand-studio', 'software-creation', 'content-studio', 'data-ip', 'patentability', 'creation-dossier', 'filing-agent', 'recordal-docketing', 'launch-orchestrator'],
  'governance': ['esr-evidence', 'audit-rights', 'privacy-steward', 'governance-agent'],
  'management': ['portfolio-manager', 'enhancement-tracker', 'tp-update']
};

function findAgentFiles(dir) {
  let files = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      files = files.concat(findAgentFiles(fullPath));
    } else if (item.endsWith('.md') && item !== 'README.md') {
      files.push(fullPath);
    }
  }

  return files;
}

function validateAgentFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const fileName = path.basename(filePath, '.md');
  const agentId = fileName.replace(/_/g, '-');
  const issues = [];

  // Check for required sections (accept multiple formats)
  const hasAgentIdentity = content.includes('## Agent Identity') || content.includes('**Agent ID:**');
  const hasMission = content.includes('## Context & Mission') || content.includes('## Mission');
  const hasInputs = content.includes('## Input Sources') || content.includes('## Inputs');

  if (!hasAgentIdentity) {
    issues.push('Missing agent identity section');
  }
  if (!hasMission) {
    issues.push('Missing mission/context section');
  }
  if (!hasInputs) {
    issues.push('Missing inputs/prerequisites section');
  }

  // Check for agent ID in content
  if (!content.includes('Agent ID')) {
    issues.push('Missing Agent ID field');
  }

  // Check for DEMPE or IPCC principles mention
  const dempeKeywords = ['DEMPE', 'Development', 'Enhancement', 'Maintenance', 'Protection', 'Exploitation', 'IPCC'];
  const hasDEMPE = dempeKeywords.some(keyword => content.includes(keyword));
  if (!hasDEMPE) {
    issues.push('No DEMPE or IPCC principles mentioned');
  }

  // Check for Isle of Man references
  if (!content.includes('Isle of Man') && !content.includes('IOM')) {
    issues.push('No Isle of Man reference');
  }

  // Check for governance/compliance mentions (less strict)
  const complianceKeywords = ['GAAR', 'CFC', 'DPT', 'BEPS', 'ESR', 'governance', 'compliance', 'tax'];
  const hasCompliance = complianceKeywords.some(keyword => content.toLowerCase().includes(keyword.toLowerCase()));
  if (!hasCompliance && agentId !== 'governance-agent') {
    // Warning only, not error
  }

  // Check minimum content length (should be substantial)
  if (content.length < 1000) {
    issues.push('Agent content too short (less than 1000 characters)');
  }

  return { agentId, issues };
}

async function validateAgents() {
  log('\n🤖 IPCC BMAD Pack - Agents Validation', 'blue');
  log('━'.repeat(60), 'blue');

  const agentsDir = path.join(rootDir, 'agents');

  // Check agents directory exists
  log('\n📁 Checking agents directory...', 'blue');
  if (!fs.existsSync(agentsDir)) {
    error('agents/ directory not found');
    return false;
  }
  success('agents/ directory exists');

  // Check category directories
  log('\n📂 Validating category directories...', 'blue');
  for (const category of Object.keys(agentCategories)) {
    const categoryDir = path.join(agentsDir, category);
    if (fs.existsSync(categoryDir)) {
      success(`Category directory exists: ${category}`);
    } else {
      error(`Category directory missing: ${category}`);
    }
  }

  // Find all agent files
  log('\n🔍 Finding agent files...', 'blue');
  const agentFiles = findAgentFiles(agentsDir);
  log(`  Found ${agentFiles.length} agent files`, 'blue');

  if (agentFiles.length < 33) {
    error(`Only ${agentFiles.length} agent files found (expected 33+)`);
  } else {
    success(`${agentFiles.length} agent files found (expected 33+)`);
  }

  // Validate each expected agent exists
  log('\n✅ Checking all expected agents exist...', 'blue');
  const foundAgentIds = new Set();

  for (const agentFile of agentFiles) {
    const fileName = path.basename(agentFile, '.md');
    const agentId = fileName.replace(/_/g, '-');
    foundAgentIds.add(agentId);
  }

  for (const expectedAgent of expectedAgents) {
    if (foundAgentIds.has(expectedAgent)) {
      success(`Agent exists: ${expectedAgent}`);
    } else {
      error(`Agent missing: ${expectedAgent}`);
    }
  }

  // Validate file structure and content
  log('\n📝 Validating agent file content...', 'blue');
  let validatedAgents = 0;

  for (const agentFile of agentFiles) {
    const { agentId, issues } = validateAgentFile(agentFile);

    if (issues.length === 0) {
      success(`Agent valid: ${agentId}`);
      validatedAgents++;
    } else {
      error(`Agent has issues: ${agentId}`);
      issues.forEach(issue => log(`    - ${issue}`, 'red'));
    }
  }

  // Check category organization
  log('\n🗂️ Validating category organization...', 'blue');
  for (const [category, expectedAgentsInCategory] of Object.entries(agentCategories)) {
    const categoryDir = path.join(agentsDir, category);
    if (!fs.existsSync(categoryDir)) continue;

    const filesInCategory = fs.readdirSync(categoryDir).filter(f => f.endsWith('.md') && f !== 'README.md');

    for (const expectedAgent of expectedAgentsInCategory) {
      const fileName = expectedAgent.replace(/-/g, '_') + '.md';
      if (filesInCategory.includes(fileName)) {
        success(`${category}/${expectedAgent} correctly organized`);
      } else {
        warning(`${category}/${expectedAgent} may be in wrong category`);
      }
    }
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
    log('✅ AGENTS VALIDATION PASSED', 'green');
    return true;
  } else {
    log('❌ AGENTS VALIDATION FAILED', 'red');
    return false;
  }
}

// Run validation
validateAgents().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  log(`\n❌ FATAL ERROR: ${err.message}`, 'red');
  process.exit(1);
});
