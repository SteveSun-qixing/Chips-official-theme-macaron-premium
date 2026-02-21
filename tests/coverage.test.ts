import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('theme coverage', () => {
  it('matches contract selectors and no placeholder markers', () => {
    const contractPath = path.join(__dirname, '..', 'contracts', 'theme-interface.contract.json');
    const contract = JSON.parse(fs.readFileSync(contractPath, 'utf-8'));

    for (const item of contract.components) {
      const filePath = path.join(__dirname, '..', 'components', item.file);
      const content = fs.readFileSync(filePath, 'utf-8');
      expect(content).toContain(item.baseSelector);
      for (const selector of item.requiredSelectors) {
        expect(content).toContain(selector);
      }
      for (const marker of contract.placeholderMarkers) {
        expect(content.includes(marker)).toBe(false);
      }
    }
  });
});
