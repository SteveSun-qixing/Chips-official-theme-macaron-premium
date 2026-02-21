import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.join(__dirname, '..');

let hasErrors = false;

function fail(message) {
  hasErrors = true;
  console.error(`ERROR: ${message}`);
}

function checkExists(relativePath) {
  const target = path.join(root, relativePath);
  if (!fs.existsSync(target)) {
    fail(`missing required file: ${relativePath}`);
    return false;
  }
  return true;
}

function loadContract() {
  const contractPath = path.join(root, 'contracts', 'theme-interface.contract.json');
  if (!checkExists('contracts/theme-interface.contract.json')) {
    return [];
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(contractPath, 'utf-8'));
    if (!Array.isArray(parsed.components) || parsed.components.length !== 24) {
      fail('theme contract must define exactly 24 components');
      return [];
    }
    return parsed.components.map((component) => component.file);
  } catch (error) {
    fail(`failed to parse contract json: ${error instanceof Error ? error.message : String(error)}`);
    return [];
  }
}

console.log('Validating Chips Macaron Premium theme...\n');

console.log('1. Checking manifest baseline...');
if (checkExists('manifest.yaml')) {
  const manifest = fs.readFileSync(path.join(root, 'manifest.yaml'), 'utf-8');
  const requiredSnippets = [
    'schemaVersion: "1.0.0"',
    'id: "chips-official.macaron-premium-theme"',
    'type: "theme"',
    'tokens: "tokens/global.css"',
    'themeCss: "theme.css"',
    'tokensVersion: "1.0.0"',
    'darkMode: false',
    'inherits: "chips-official.default-theme"',
    'host: ">=1.0.0"'
  ];
  for (const snippet of requiredSnippets) {
    if (!manifest.includes(snippet)) {
      fail(`manifest missing required snippet: ${snippet}`);
    }
  }
  if (manifest.includes('dist/')) {
    fail('manifest contains dist/ prefixed entry path');
  }
}
console.log('OK: manifest checked');

console.log('\n2. Checking token files...');
for (const token of [
  'tokens/color.json',
  'tokens/typography.json',
  'tokens/spacing.json',
  'tokens/radius.json',
  'tokens/shadow.json',
  'tokens/motion.json',
  'tokens/z-index.json',
  'tokens/breakpoint.json',
  'tokens/global.css'
]) {
  checkExists(token);
}
console.log('OK: tokens checked');

console.log('\n3. Checking component coverage...');
const contractFiles = loadContract();
const componentDir = path.join(root, 'components');
if (checkExists('components')) {
  const componentFiles = fs.readdirSync(componentDir).filter((file) => file.endsWith('.css')).sort();
  if (componentFiles.length !== 24) {
    fail(`components directory must contain 24 css files, found ${componentFiles.length}`);
  }
  const missing = contractFiles.filter((file) => !componentFiles.includes(file));
  const extras = componentFiles.filter((file) => !contractFiles.includes(file));
  for (const file of missing) {
    fail(`contract component missing: components/${file}`);
  }
  for (const file of extras) {
    fail(`unexpected component outside contract: components/${file}`);
  }
}
console.log('OK: components checked');

console.log('\n4. Checking theme imports...');
if (checkExists('theme.css')) {
  const themeContent = fs.readFileSync(path.join(root, 'theme.css'), 'utf-8');
  for (const file of contractFiles) {
    const importLine = `@import './components/${file}';`;
    if (!themeContent.includes(importLine)) {
      fail(`theme.css missing import: ${importLine}`);
    }
  }
}
console.log('OK: theme imports checked');

console.log('\n5. Checking icons and animations...');
checkExists('icons/icons.css');
checkExists('icons/svg');
checkExists('animations/transitions.css');
checkExists('animations/keyframes.css');
console.log('OK: assets checked');

console.log('\n6. Checking dist outputs...');
checkExists('dist/theme.css');
checkExists('dist/tokens/global.css');
checkExists('dist/icons/icons.css');
checkExists('dist/animations/transitions.css');
checkExists('dist/animations/keyframes.css');
checkExists('dist/components');
if (fs.existsSync(path.join(root, 'dist', 'components'))) {
  const distComponents = fs
    .readdirSync(path.join(root, 'dist', 'components'))
    .filter((file) => file.endsWith('.css'))
    .sort();
  const missing = contractFiles.filter((file) => !distComponents.includes(file));
  const extras = distComponents.filter((file) => !contractFiles.includes(file));
  for (const file of missing) {
    fail(`dist component missing: dist/components/${file}`);
  }
  for (const file of extras) {
    fail(`unexpected dist component: dist/components/${file}`);
  }
}
console.log('OK: dist outputs checked');

console.log('\n' + '='.repeat(56));
if (hasErrors) {
  console.error('Validation failed. Please fix the errors above.');
  process.exit(1);
}
console.log('All validation checks passed.');
