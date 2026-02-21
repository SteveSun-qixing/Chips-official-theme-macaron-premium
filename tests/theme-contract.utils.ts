import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface ThemeContractComponent {
  name: string;
  file: string;
  baseSelector: string;
  requiredSelectors: string[];
  minVariableRefs: number;
}

export interface ThemeContract {
  version: string;
  placeholderMarkers: string[];
  components: ThemeContractComponent[];
}

export function readThemeContract(): ThemeContract {
  const contractPath = path.join(__dirname, '..', 'contracts', 'theme-interface.contract.json');
  return JSON.parse(fs.readFileSync(contractPath, 'utf-8')) as ThemeContract;
}
