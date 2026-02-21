import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('theme tokens', () => {
  it('contains required token files', () => {
    for (const file of ['color.json', 'spacing.json', 'typography.json', 'global.css']) {
      expect(fs.existsSync(path.join(__dirname, '..', 'tokens', file))).toBe(true);
    }
  });
});
