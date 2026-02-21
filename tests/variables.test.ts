import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { readThemeContract } from './theme-contract.utils';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Variables', () => {
  const contract = readThemeContract();

  it('uses enough --chips-* variable refs in each component stylesheet', () => {
    contract.components.forEach((component) => {
      const filePath = path.join(__dirname, '..', 'components', component.file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const refs = content.match(/var\(--chips-[a-z0-9-]+(?:,\s*[^)]+)?\)/g) ?? [];
      expect(refs.length, `${component.file} should contain enough token refs`).toBeGreaterThanOrEqual(
        component.minVariableRefs
      );
    });
  });

  it('keeps theme entry and token output on chips variable namespace', () => {
    const themeCss = fs.readFileSync(path.join(__dirname, '..', 'theme.css'), 'utf-8');
    const tokenCss = fs.readFileSync(path.join(__dirname, '..', 'tokens', 'global.css'), 'utf-8');
    expect(themeCss.includes('--chips-')).toBe(true);
    expect(tokenCss.includes('--chips-')).toBe(true);
  });
});
