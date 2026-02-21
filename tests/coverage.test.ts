import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { readThemeContract } from './theme-contract.utils';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Contract Coverage', () => {
  const contract = readThemeContract();

  it('covers required selectors and strips placeholder markers', () => {
    contract.components.forEach((component) => {
      const filePath = path.join(__dirname, '..', 'components', component.file);
      const content = fs.readFileSync(filePath, 'utf-8');

      expect(content).toContain(component.baseSelector);
      component.requiredSelectors.forEach((selector) => {
        expect(content, `${component.file} missing selector: ${selector}`).toContain(selector);
      });

      contract.placeholderMarkers.forEach((marker) => {
        expect(content.includes(marker), `${component.file} contains placeholder marker`).toBe(false);
      });
    });
  });
});
