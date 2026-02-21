import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Tokens', () => {
  const requiredTokens = [
    'color.json',
    'typography.json',
    'spacing.json',
    'radius.json',
    'shadow.json',
    'motion.json',
    'z-index.json',
    'breakpoint.json'
  ];

  it('contains all required token files', () => {
    requiredTokens.forEach((file) => {
      expect(fs.existsSync(path.join(__dirname, '..', 'tokens', file)), `${file} should exist`).toBe(true);
    });
  });

  it('keeps token json files parseable', () => {
    requiredTokens.forEach((file) => {
      const content = fs.readFileSync(path.join(__dirname, '..', 'tokens', file), 'utf-8');
      expect(() => JSON.parse(content)).not.toThrow();
    });
  });
});
