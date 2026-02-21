import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Icons', () => {
  it('contains icon mapping css and svg files', () => {
    const iconsCssPath = path.join(__dirname, '..', 'icons', 'icons.css');
    const svgDir = path.join(__dirname, '..', 'icons', 'svg');
    expect(fs.existsSync(iconsCssPath)).toBe(true);
    expect(fs.existsSync(svgDir)).toBe(true);

    const iconsCss = fs.readFileSync(iconsCssPath, 'utf-8');
    expect(iconsCss).toContain('--chips-icon-search');
    expect(iconsCss).toContain('--chips-icon-settings');
    expect(iconsCss).toContain('--chips-icon-warning');

    const svgFiles = fs.readdirSync(svgDir).filter((file) => file.endsWith('.svg'));
    expect(svgFiles.length).toBeGreaterThanOrEqual(20);
  });
});
