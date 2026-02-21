import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Manifest', () => {
  const manifestPath = path.join(__dirname, '..', 'manifest.yaml');
  const manifest = fs.readFileSync(manifestPath, 'utf-8');

  it('matches stage10 baseline fields', () => {
    expect(manifest).toContain('schemaVersion: "1.0.0"');
    expect(manifest).toContain('id: "chips-official.macaron-premium-theme"');
    expect(manifest).toContain('type: "theme"');
    expect(manifest).toContain('tokens: "tokens/global.css"');
    expect(manifest).toContain('themeCss: "theme.css"');
    expect(manifest).toContain('tokensVersion: "1.0.0"');
    expect(manifest).toContain('inherits: "chips-official.default-theme"');
    expect(manifest).toContain('darkMode: false');
  });

  it('keeps entry paths package-root relative', () => {
    expect(manifest.includes('dist/')).toBe(false);
  });
});
