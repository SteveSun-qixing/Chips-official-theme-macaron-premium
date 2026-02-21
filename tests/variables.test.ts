import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('theme variable usage', () => {
  it('has enough variable refs per component', () => {
    const contractPath = path.join(__dirname, '..', 'contracts', 'theme-interface.contract.json');
    const contract = JSON.parse(fs.readFileSync(contractPath, 'utf-8'));

    for (const item of contract.components) {
      const filePath = path.join(__dirname, '..', 'components', item.file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const refs = content.match(/var\(--chips-[a-z0-9-]+(?:,\s*[^)]+)?\)/g) ?? [];
      expect(refs.length).toBeGreaterThanOrEqual(item.minVariableRefs);
    }
  });
});
