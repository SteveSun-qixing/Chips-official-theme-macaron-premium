import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Theme Animations', () => {
  it('contains required animation files and keyframes', () => {
    const keyframesPath = path.join(__dirname, '..', 'animations', 'keyframes.css');
    const transitionsPath = path.join(__dirname, '..', 'animations', 'transitions.css');
    expect(fs.existsSync(keyframesPath)).toBe(true);
    expect(fs.existsSync(transitionsPath)).toBe(true);

    const keyframes = fs.readFileSync(keyframesPath, 'utf-8');
    const transitions = fs.readFileSync(transitionsPath, 'utf-8');
    expect(keyframes).toContain('@keyframes chips-fade-in');
    expect(keyframes).toContain('@keyframes chips-slide-in-up');
    expect(transitions).toContain('.chips-transition-fade');
    expect(transitions).toContain('.chips-transition-scale');
  });
});
