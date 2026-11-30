const test = require('node:test');
const assert = require('node:assert/strict');
const themes = import('../lib/files/themes.js');
const files = import('../lib/files/index.js');

test('documentos: tema repetido é trocado por outro da mesma família; modelo evita os 2 últimos', async () => {
  const { varyDocDesign, THEME_GROUPS } = await themes;
  for (let i = 0; i < 30; i++) {
    const r = varyDocDesign({ theme: 'corporativo', recentThemes: ['corporativo', 'grafite'], recentStyles: ['geometrico', 'editorial'] });
    assert.ok(THEME_GROUPS.negocios.includes(r.theme) && !['corporativo', 'grafite'].includes(r.theme), r.theme);
    assert.ok(['minimal', 'impacto'].includes(r.style), r.style);
  }
  assert.equal(varyDocDesign({ theme: 'corporativo', recentThemes: ['corporativo'], keepTheme: true }).theme, 'corporativo');
  assert.equal(varyDocDesign({ theme: 'natureza', style: 'impacto', recentStyles: ['impacto'] }).style, 'impacto');
});

test('os 4 modelos geram PDF, Word e PowerPoint válidos', async () => {
  const { renderFile } = await files;
  for (const style of ['geometrico', 'editorial', 'minimal', 'impacto']) {
    const pdf = await renderFile({ title: 'Relatório', subtitle: 'Teste', theme: 'terracota', style, blocks: [{ type: 'heading', level: 1, text: 'Seção' }, { type: 'paragraph', text: 'Texto de exemplo com acentuação: ção, ã, é.' }] }, 'pdf', { lang: 'pt' });
    assert.equal(pdf.buffer.subarray(0, 5).toString(), '%PDF-');
    assert.equal(pdf.spec.style, style);
    const docx = await renderFile({ title: 'Relatório', theme: 'vinho', style, blocks: [{ type: 'heading', level: 1, text: 'Seção' }, { type: 'paragraph', text: 'Texto' }] }, 'docx', { lang: 'pt' });
    assert.equal(docx.buffer.subarray(0, 2).toString(), 'PK');
    const pptx = await renderFile({ title: 'Deck', theme: 'safira', style, slides: [{ layout: 'title', title: 'Deck' }, { layout: 'section', title: 'Parte 1' }, { layout: 'stats', title: 'Números', stats: [{ value: '10', label: 'lojas' }] }] }, 'pptx', { lang: 'pt' });
    assert.equal(pptx.buffer.subarray(0, 2).toString(), 'PK');
  }
});
