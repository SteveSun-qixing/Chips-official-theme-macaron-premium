import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { readThemeContract } from './theme-contract.utils';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Components', () => {
  const componentsDir = path.join(__dirname, '..', 'components');
  const contract = readThemeContract();
  const requiredComponents = contract.components.map((component) => component.file);

  it('matches the 24-component contract files exactly', () => {
    const componentFiles = fs.readdirSync(componentsDir).filter((file) => file.endsWith('.css')).sort();
    expect(requiredComponents.length).toBe(24);
    expect(componentFiles).toEqual([...requiredComponents].sort());
  });

  it('keeps each component stylesheet non-trivial', () => {
    requiredComponents.forEach((file) => {
      const filePath = path.join(componentsDir, file);
      const content = fs.readFileSync(filePath, 'utf-8').trim();
      const lines = content.split('\n').map((line) => line.trim()).filter(Boolean);
      expect(lines.length, `${file} should have enough style rules`).toBeGreaterThanOrEqual(12);
    });
  });
});
