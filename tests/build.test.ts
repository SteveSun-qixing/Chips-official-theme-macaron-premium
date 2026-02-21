import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { readThemeContract } from './theme-contract.utils';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Build Outputs', () => {
  const contract = readThemeContract();

  it('contains required dist outputs', () => {
    expect(fs.existsSync(path.join(__dirname, '..', 'dist', 'theme.css'))).toBe(true);
    expect(fs.existsSync(path.join(__dirname, '..', 'dist', 'tokens', 'global.css'))).toBe(true);
    expect(fs.existsSync(path.join(__dirname, '..', 'dist', 'icons', 'icons.css'))).toBe(true);
    expect(fs.existsSync(path.join(__dirname, '..', 'dist', 'animations', 'transitions.css'))).toBe(true);
    expect(fs.existsSync(path.join(__dirname, '..', 'dist', 'animations', 'keyframes.css'))).toBe(true);
  });

  it('keeps dist/components aligned with 24-component contract', () => {
    const distComponentsDir = path.join(__dirname, '..', 'dist', 'components');
    const distComponents = fs.readdirSync(distComponentsDir).filter((file) => file.endsWith('.css')).sort();
    const expected = contract.components.map((component) => component.file).sort();
    expect(distComponents).toEqual(expected);
  });
});
