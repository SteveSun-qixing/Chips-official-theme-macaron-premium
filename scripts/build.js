import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function cleanDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyFile(source, target) {
  ensureDir(path.dirname(target));
  fs.copyFileSync(source, target);
}

function loadContractFiles() {
  const contractPath = path.join(root, 'contracts', 'theme-interface.contract.json');
  const raw = fs.readFileSync(contractPath, 'utf-8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.components) || parsed.components.length === 0) {
    throw new Error('invalid theme contract: components is empty');
  }
  return parsed.components.map((component) => component.file);
}

console.log('Building Chips Macaron Premium theme...\n');

console.log('Step 1: Building tokens...');
execSync('npm run build:tokens', { stdio: 'inherit' });
console.log('OK: tokens built\n');

console.log('Step 2: Syncing token entry...');
const distTokenCss = path.join(dist, 'tokens', 'global.css');
const runtimeTokenCss = path.join(root, 'tokens', 'global.css');
if (!fs.existsSync(distTokenCss)) {
  throw new Error('missing dist/tokens/global.css after token build');
}
copyFile(distTokenCss, runtimeTokenCss);
console.log('OK: tokens/global.css synced\n');

console.log('Step 3: Preparing dist directories...');
ensureDir(dist);
cleanDir(path.join(dist, 'components'));
cleanDir(path.join(dist, 'icons'));
cleanDir(path.join(dist, 'animations'));
copyFile(path.join(root, 'theme.css'), path.join(dist, 'theme.css'));
console.log('OK: dist directories ready\n');

console.log('Step 4: Copying contract components...');
for (const file of loadContractFiles()) {
  const source = path.join(root, 'components', file);
  if (!fs.existsSync(source)) {
    throw new Error(`missing component style from contract: ${file}`);
  }
  copyFile(source, path.join(dist, 'components', file));
}
console.log('OK: contract components copied\n');

console.log('Step 5: Copying icon assets...');
copyFile(path.join(root, 'icons', 'icons.css'), path.join(dist, 'icons', 'icons.css'));
const sourceSvgDir = path.join(root, 'icons', 'svg');
const targetSvgDir = path.join(dist, 'icons', 'svg');
if (fs.existsSync(sourceSvgDir)) {
  ensureDir(targetSvgDir);
  const svgFiles = fs.readdirSync(sourceSvgDir).filter((file) => file.endsWith('.svg'));
  for (const file of svgFiles) {
    copyFile(path.join(sourceSvgDir, file), path.join(targetSvgDir, file));
  }
}
console.log('OK: icon assets copied\n');

console.log('Step 6: Copying animations...');
for (const file of ['transitions.css', 'keyframes.css']) {
  copyFile(path.join(root, 'animations', file), path.join(dist, 'animations', file));
}
console.log('OK: animations copied\n');

console.log('Build complete. Output: dist/');
