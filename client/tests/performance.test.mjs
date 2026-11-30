import test from 'node:test';
import assert from 'node:assert/strict';
import { autoLite } from '../src/lib/performance.js';

const mm = matches => q => ({ matches: matches.some(m => q.includes(m)) });
test('modo leve automático: celulares, pouca memória/CPU, economia de dados, preferências do sistema', () => {
  assert.equal(autoLite({ hardwareConcurrency: 8, deviceMemory: 8 }, mm([])), false);
  assert.equal(autoLite({ hardwareConcurrency: 8, deviceMemory: 8 }, mm(['pointer: coarse'])), true);
  assert.equal(autoLite({ hardwareConcurrency: 4 }, mm([])), true);
  assert.equal(autoLite({ deviceMemory: 2, hardwareConcurrency: 8 }, mm([])), true);
  assert.equal(autoLite({ connection: { saveData: true } }, mm([])), true);
  assert.equal(autoLite({ hardwareConcurrency: 12 }, mm(['prefers-reduced-motion'])), true);
});
