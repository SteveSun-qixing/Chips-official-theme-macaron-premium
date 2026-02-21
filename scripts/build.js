import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

execSync('npm run build:tokens', { stdio: 'inherit' });

const builtToken = path.join(dist, 'tokens', 'global.css');
const runtimeToken = path.join(root, 'tokens', 'global.css');
if (!fs.existsSync(path.dirname(runtimeToken))) {
  fs.mkdirSync(path.dirname(runtimeToken), { recursive: true });
}
if (fs.existsSync(builtToken)) {
  fs.copyFileSync(builtToken, runtimeToken);
}

for (const dir of ['components', 'icons', 'animations']) {
  const distDir = path.join(dist, dir);
  fs.mkdirSync(distDir, { recursive: true });
  const sourceDir = path.join(root, dir);
  const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.css'));
  for (const file of files) {
    fs.copyFileSync(path.join(sourceDir, file), path.join(distDir, file));
  }
}

fs.copyFileSync(path.join(root, 'theme.css'), path.join(dist, 'theme.css'));
console.log('Theme build complete');
