import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.join(__dirname, '..');

const required = [
  'manifest.yaml',
  'theme.css',
  'contracts/theme-interface.contract.json',
  'tokens/global.css',
  'icons/icons.css',
  'animations/keyframes.css',
  'animations/transitions.css',
  'dist/theme.css',
  'dist/tokens/global.css'
];

let hasError = false;
for (const rel of required) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    hasError = true;
    console.error('missing:', rel);
  }
}

if (!fs.existsSync(path.join(root, 'dist'))) {
  hasError = true;
  console.error('missing:', 'dist/');
}

if (hasError) {
  process.exit(1);
}
console.log('Theme project validation passed');
