const test = require('node:test');
const assert = require('node:assert/strict');
const art = import('../lib/artDirection.js');
const design = import('../lib/designDirection.js');

test('variedade: o mesmo pedido gera direções diferentes e respeita o segmento', async () => {
  const { chooseArtDirection } = await art;
  const ids = new Set(Array.from({ length: 50 }, () => chooseArtDirection({ domain: 'restaurante', message: 'site para pizzaria artesanal' }).id));
  assert.ok(ids.size >= 3, [...ids].join(','));
  for (let i = 0; i < 40; i++) {
    const id = chooseArtDirection({ domain: 'juridico', message: 'site elegante para escritório de advocacia' }).id;
    assert.ok(['luxe', 'deco', 'editorial'].includes(id), id);
    assert.notEqual(chooseArtDirection({ domain: 'saude', message: 'site de clínica' }).id, 'brutal');
  }
});

test('anti-repetição: as 5 últimas direções do usuário não voltam', async () => {
  const { chooseArtDirection } = await art;
  const recent = ['editorial', 'luxe', 'split', 'zen', 'deco'];
  for (let i = 0; i < 40; i++) assert.ok(!recent.includes(chooseArtDirection({ domain: 'restaurante', message: 'site de restaurante', recent }).id));
});

test('estilo pedido pelo usuário fixa a direção; tema escuro escolhe paleta escura', async () => {
  const { chooseArtDirection } = await art;
  assert.equal(chooseArtDirection({ domain: 'moda', message: 'loja estilo Y2K' }).id, 'y2k');
  assert.equal(chooseArtDirection({ domain: 'restaurante', message: 'site brutalista' }).id, 'brutal');
  const d = chooseArtDirection({ domain: 'restaurante', message: 'site art déco escuro', dark: true });
  assert.equal(d.id, 'deco');
  assert.ok(['#0f2a24', '#141a2e'].includes(d.palette.bg));
});

test('link do Google Fonts só pede pesos que existem (fonte de peso único sem wght)', async () => {
  const { googleFontsHref } = await art;
  assert.equal(googleFontsHref(['Anton', 'Inter']), 'https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&display=swap');
  assert.match(googleFontsHref(['Young Serif', 'Nunito']), /family=Young\+Serif&family=Nunito:wght@400;600;700;800/);
});

test('conferência da direção: fontes e tokens precisam aparecer no código', async () => {
  const { chooseArtDirection, artDirectionIssues } = await art;
  const d = chooseArtDirection({ domain: 'moda', message: 'estilo Y2K' });
  const bad = [{ path: 'index.html', content: '<h1>Oi</h1>' }, { path: 'style.css', content: 'body{font-family:Arial}' }];
  assert.equal(artDirectionIssues(bad, d).length, 3);
  const good = [{ path: 'index.html', content: `<link href="https://fonts.googleapis.com/css2?family=Unbounded&family=Onest">` },
    { path: 'style.css', content: `:root{--bg:${d.palette.bg};--accent:${d.palette.accent}} h1{font-family:'Unbounded'} body{font-family:'Onest'}` }];
  assert.deepEqual(artDirectionIssues(good, d), []);
  assert.deepEqual(artDirectionIssues([{ path: 'server.js', content: 'x' }], d), []);
});

test('prompt usa a direção definida para o pedido (a mesma em todas as passadas)', async () => {
  const { designBriefPrompt, setArtDirectionResolver } = await design;
  const { chooseArtDirection } = await art;
  const d = chooseArtDirection({ domain: 'cafe', message: 'cafeteria estilo zen' });
  setArtDirectionResolver(() => d);
  try {
    const a = designBriefPrompt('site para cafeteria zen'), b = designBriefPrompt('site para cafeteria zen');
    assert.equal(a, b);
    assert.match(a, /DIREÇÃO DE ARTE SORTEADA: "Japonês minimalista"/);
    assert.match(a, /family=Shippori\+Mincho/);
  } finally { setArtDirectionResolver(null); }
});
