import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('theme components', () => {
  it('contains all component files from contract', () => {
    const contractPath = path.join(__dirname, '..', 'contracts', 'theme-interface.contract.json');
    const contract = JSON.parse(fs.readFileSync(contractPath, 'utf-8'));
    for (const item of contract.components) {
      const filePath = path.join(__dirname, '..', 'components', item.file);
      expect(fs.existsSync(filePath)).toBe(true);
    }
  });
});
