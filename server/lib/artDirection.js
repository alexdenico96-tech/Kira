// KIRA_ART_DIRECTION_V1
// Antes: cada segmento tinha UMA receita fixa (todo restaurante = Playfair + creme + as mesmas seções).
// Agora: um catálogo de direções de arte completas (tipografia, paleta, hero, composição das seções,
// assinatura visual e movimento). A Kira sorteia entre as que combinam com o segmento, evita as que o
// usuário viu recentemente e sorteia também o tipo de hero e as composições — dois sites do mesmo
// segmento saem com linguagens visuais diferentes.
import { randomInt } from 'node:crypto';

// Fontes do Google Fonts com os pesos que EXISTEM (pedir peso inexistente faz a API responder 400
// e nenhuma fonte carrega). null = fonte de peso único.
export const FONT_WEIGHTS = {
  'Fraunces': '400;600;700', 'Instrument Serif': null, 'Instrument Sans': '400;500;600;700', 'Inter Tight': '400;500;600;700', 'Inter': '400;500;600;700',
  'Archivo': '400;500;600;700;800', 'Archivo Black': null, 'Space Grotesk': '400;500;600;700', 'Cormorant Garamond': '400;500;600;700',
  'Italiana': null, 'Jost': '400;500;600', 'Manrope': '400;500;600;700;800', 'Sora': '400;600;700', 'JetBrains Mono': '400;500',
  'Young Serif': null, 'Nunito': '400;600;700;800', 'Lora': '400;500;600', 'DM Serif Display': null, 'DM Sans': '400;500;600;700',
  'Syne': '500;600;700;800', 'Unbounded': '400;600;800', 'Shippori Mincho': '400;600;700', 'Bebas Neue': null, 'Fredoka': '400;500;600;700',
  'Outfit': '400;500;600;700', 'Poiret One': null, 'Josefin Sans': '400;600;700', 'Bricolage Grotesque': '400;600;700;800',
  'Plus Jakarta Sans': '400;500;600;700;800', 'Playfair Display': '400;600;700;800', 'Epilogue': '400;500;700;800', 'Figtree': '400;500;600;700',
  'Big Shoulders Display': '600;700;800;900', 'Space Mono': '400;700', 'Gloock': null, 'Literata': '400;500;600', 'Libre Franklin': '400;500;600;700',
  'Anton': null, 'Righteous': null, 'Marcellus': null, 'Barlow Condensed': '500;600;700', 'Bodoni Moda': '400;600;700', 'Poppins': '400;500;600;700',
  'Nunito Sans': '400;600;700', 'Source Sans 3': '400;600;700', 'Lato': '400;700', 'Syncopate': '400;700', 'Onest': '400;500;600;700'
};

export function googleFontsHref(families = []) {
  const unique = [...new Set(families.filter(Boolean))];
  const parts = unique.map(name => {
    const w = Object.prototype.hasOwnProperty.call(FONT_WEIGHTS, name) ? FONT_WEIGHTS[name] : '400;700';
    return `family=${name.replace(/ /g, '+')}${w ? `:wght@${w}` : ''}`;
  });
  return `https://fonts.googleapis.com/css2?${parts.join('&')}&display=swap`;
}

const ANY = 'any';
export const DIRECTIONS = [
  {
    id: 'editorial', name: 'Editorial de revista', fit: ANY, avoid: ['games'],
    mood: 'revista impressa de alto padrão: tipografia serifada gigante, muito respiro, fotos em recortes altos, ritmo de páginas',
    fonts: { display: 'Fraunces', body: 'Instrument Sans' }, radius: '0px',
    palettes: [
      { bg: '#f4efe6', surface: '#fbf8f2', text: '#1b1712', muted: '#6e6457', primary: '#1b1712', accent: '#c2532d' },
      { bg: '#eef0ea', surface: '#f8f9f5', text: '#14201a', muted: '#5b675f', primary: '#14201a', accent: '#b8860b' }
    ],
    hero: ['título serifado enorme (clamp até 8rem) ocupando 2/3 da largura, com foto alta recortada à direita sobrepondo levemente o texto', 'capa de revista: foto full-bleed, título enorme na base, "edição"/data e índice das seções em colunas finas'],
    layouts: ['grid assimétrico de 12 colunas (texto em 5, imagem em 7, alternando lados)', 'números de seção grandes (01, 02…) em serifa itálica como marcadores', 'lista em tabela tipográfica com linhas finas (1px) separando itens, preço/valor alinhado à direita', 'citação em destaque em serifa grande ocupando a largura toda', 'galeria em mosaico de alturas diferentes'],
    signature: ['linhas finas horizontais como divisores (1px currentColor a 20%)', 'legendas de foto em fonte pequena caixa alta com letter-spacing .12em', 'capitular (drop cap) no primeiro parágrafo', 'itálico da serifa para destacar palavras-chave nos títulos'],
    motion: ['revelar títulos linha a linha (clip-path de baixo para cima) ao entrar na tela', 'imagens com leve zoom-out (scale 1.08 → 1) ao aparecer'],
    donts: ['cards com sombra', 'ícones genéricos', 'cantos arredondados', 'gradientes']
  },
  {
    id: 'swiss', name: 'Suíço / grid internacional', fit: ANY, avoid: ['beleza', 'cafe'],
    mood: 'design suíço: grid rígido, alinhamento à esquerda, tipografia sem serifa enorme, uma única cor forte, informação como forma',
    fonts: { display: 'Inter Tight', body: 'Inter' }, radius: '0px',
    palettes: [
      { bg: '#ffffff', surface: '#f2f2f2', text: '#0a0a0a', muted: '#666666', primary: '#0a0a0a', accent: '#e30613' },
      { bg: '#f5f5f0', surface: '#ffffff', text: '#111111', muted: '#6b6b6b', primary: '#111111', accent: '#0047ff' }
    ],
    hero: ['palavra-chave gigante (até 14vw) quebrando a grade, com texto de apoio pequeno em coluna estreita e um bloco de cor sólido', 'grade de 4 colunas visível, título em 3 colunas, dados/números chave na quarta'],
    layouts: ['informações em colunas com rótulos numerados pequenos e conteúdo grande', 'tabela de serviços/produtos com tipografia como único elemento visual', 'blocos de cor sólida ocupando células inteiras da grade', 'contadores/estatísticas enormes com legenda mínima'],
    signature: ['números e setas (→) tipográficos como elementos gráficos', 'texto girado 90° na margem como rótulo de seção', 'grade sutil visível no fundo (linhas 1px a 6%)'],
    motion: ['contadores animados nas estatísticas', 'sublinhado que cresce da esquerda no hover dos links'],
    donts: ['sombras', 'gradientes', 'fotos com bordas arredondadas', 'mais de uma cor de destaque']
  },
  {
    id: 'brutal', name: 'Neo-brutalista', fit: ['saas', 'portfolio', 'educacao', 'games', 'cafe', 'geral', 'restaurante'], avoid: ['juridico', 'saude'],
    mood: 'neo-brutalismo: bordas pretas grossas, sombras sólidas deslocadas, cores chapadas vibrantes, irreverente e direto',
    fonts: { display: 'Archivo Black', body: 'Space Grotesk' }, radius: '12px',
    palettes: [
      { bg: '#fff8e7', surface: '#ffffff', text: '#111111', muted: '#3d3d3d', primary: '#ff5c35', accent: '#7dd3fc' },
      { bg: '#e9f5db', surface: '#ffffff', text: '#111111', muted: '#383838', primary: '#9d4edd', accent: '#ffd60a' }
    ],
    hero: ['título enorme em caixa alta com uma palavra dentro de um "marca-texto" de cor, botão grande com sombra sólida 6px 6px 0 #111', 'colagem de cards inclinados (-3° a 4°) com bordas 3px e sombras sólidas ao redor do título'],
    layouts: ['cards com borda 3px #111 e box-shadow 6px 6px 0 #111 que "afundam" no hover (translate 3px 3px e sombra 3px)', 'faixa marquee horizontal em loop com palavras-chave e ★', 'seções com fundos de cores chapadas diferentes, separadas por bordas pretas', 'FAQ em acordeão com caixas de borda grossa'],
    signature: ['adesivos (stickers) circulares girados com textos curtos', 'botões e inputs com borda 3px e sombra sólida', 'emoji-free: ícones SVG grossos (stroke-width 2.5)'],
    motion: ['marquee contínuo (respeitando prefers-reduced-motion)', 'botões que afundam ao clicar'],
    donts: ['sombras difusas', 'gradientes suaves', 'glassmorphism', 'tipografia fina']
  },
  {
    id: 'luxe', name: 'Luxo minimalista', fit: ['beleza', 'moda', 'juridico', 'imobiliaria', 'viagem', 'restaurante', 'automotivo', 'cafe', 'geral'], avoid: ['games', 'educacao'],
    mood: 'luxo silencioso: muito espaço vazio, serifa fina e alta, caixa alta espaçada, fotos grandes e calmas, detalhes dourados mínimos',
    fonts: { display: 'Cormorant Garamond', body: 'Jost' }, radius: '0px',
    palettes: [
      { bg: '#f7f3ee', surface: '#fffdf9', text: '#1f1a16', muted: '#7d7268', primary: '#1f1a16', accent: '#a8834a' },
      { bg: '#101010', surface: '#181818', text: '#f2ede6', muted: '#a39b91', primary: '#f2ede6', accent: '#c6a15b' }
    ],
    hero: ['foto full-bleed com véu escuro suave, título em serifa fina centralizado e um único link sublinhado', 'tela dividida: foto vertical alta à esquerda, à direita título pequeno-mas-elegante, linha fina dourada e texto curto'],
    layouts: ['itens em lista vertical espaçada com número romano (I, II, III) e linha fina dourada', 'fotos em proporção 4:5 com muito espaço entre elas', 'depoimento único grande em itálico, centralizado', 'seção de contato mínima: endereço e horário em caixa alta espaçada'],
    signature: ['rótulos em caixa alta com letter-spacing .3em e fonte pequena', 'linhas finas douradas de 1px', 'botões só com contorno fino ou link sublinhado — nada de botões cheios coloridos'],
    motion: ['fade lento (900ms) com leve subida', 'imagens que trocam suavemente no hover (crossfade)'],
    donts: ['cores saturadas', 'ícones', 'cantos arredondados', 'muitos elementos por tela']
  },
  {
    id: 'bento', name: 'Bento grid moderno', fit: ['saas', 'portfolio', 'educacao', 'fitness', 'geral', 'cafe', 'imobiliaria', 'games'], avoid: ['juridico'],
    mood: 'produto moderno estilo bento: grade de blocos de tamanhos diferentes, cada bloco uma ideia, cantos grandes, microinterações',
    fonts: { display: 'Bricolage Grotesque', body: 'Figtree' }, radius: '28px',
    palettes: [
      { bg: '#f3f4f1', surface: '#ffffff', text: '#101211', muted: '#626864', primary: '#101211', accent: '#3c7bff' },
      { bg: '#0e0f11', surface: '#18191c', text: '#f1f2f4', muted: '#9a9ea6', primary: '#f1f2f4', accent: '#c6f432' }
    ],
    hero: ['título grande à esquerda e, ao lado, um bento 2x2 com mini-cards (número, foto, depoimento curto, selo)', 'título centralizado curto + grande bloco bento logo abaixo mostrando o produto/serviço em partes'],
    layouts: ['grid bento com grid-template-areas: blocos 2x1, 1x2 e 1x1 misturados, cada um com conteúdo diferente (foto, número, lista, citação)', 'bloco de destaque com cor de acento cheia e texto grande', 'comparação de planos em blocos lado a lado com o recomendado maior', 'mini-gráficos ou barras em CSS dentro dos blocos'],
    signature: ['blocos com fundo levemente diferente entre si (surface e tons da cor de acento a 10%)', 'etiquetas (pills) pequenas no topo dos blocos', 'ícones SVG em quadradinhos arredondados'],
    motion: ['blocos aparecem em cascata (stagger 60ms)', 'leve inclinação 3D (perspective) no hover dos blocos'],
    donts: ['todos os blocos do mesmo tamanho', 'seções longas só de texto']
  },
  {
    id: 'darkglow', name: 'Tecnologia escura com luz', fit: ['saas', 'games', 'portfolio', 'automotivo', 'fitness', 'geral'], avoid: ['restaurante', 'cafe', 'saude', 'beleza'],
    mood: 'interface escura premium: gradiente de malha suave, bordas 1px luminosas, holofote que acompanha o cursor, precisão técnica',
    fonts: { display: 'Sora', body: 'Inter' }, mono: 'JetBrains Mono', radius: '16px',
    palettes: [
      { bg: '#07080c', surface: '#0f1118', text: '#eef0f6', muted: '#8a90a2', primary: '#7c5cff', accent: '#22d3ee' },
      { bg: '#060a08', surface: '#0d1411', text: '#e8f2ec', muted: '#86998e', primary: '#34d399', accent: '#a3e635' }
    ],
    hero: ['título com gradiente de texto sutil, linha de "status" em fonte mono acima, mockup do produto em CSS com brilho por trás', 'título centralizado sobre fundo com grade em perspectiva que some no horizonte e um halo de luz'],
    layouts: ['cards com borda 1px rgba(255,255,255,.08) e brilho radial que segue o mouse (variável CSS --x/--y)', 'linha do tempo vertical com pontos luminosos', 'trecho de código/terminal estilizado como prova técnica', 'logos de clientes em faixa monocromática com opacidade'],
    signature: ['textos técnicos curtos em fonte mono (versão, status, métricas)', 'gradiente de malha (vários radial-gradient) no fundo do hero', 'bordas com gradiente via mask'],
    motion: ['holofote seguindo o cursor nos cards (mousemove atualiza --x/--y)', 'brilho percorrendo a borda do card principal'],
    donts: ['roxo-azul em TUDO: use a luz só em pontos focais', 'texto de baixo contraste']
  },
  {
    id: 'organic', name: 'Orgânico e natural', fit: ['cafe', 'saude', 'beleza', 'restaurante', 'educacao', 'viagem', 'geral'], avoid: ['games', 'automotivo'],
    mood: 'orgânico e acolhedor: formas arredondadas irregulares (blobs), tons terrosos, textura de papel, sensação artesanal',
    fonts: { display: 'Young Serif', body: 'Nunito' }, radius: '32px',
    palettes: [
      { bg: '#f3ede2', surface: '#fbf7f0', text: '#2f2a22', muted: '#7a705f', primary: '#5f7a4a', accent: '#d07a4a' },
      { bg: '#eef1ea', surface: '#f9faf6', text: '#24301f', muted: '#6a7563', primary: '#a0522d', accent: '#7c9a5e' }
    ],
    hero: ['foto recortada em forma orgânica (border-radius irregular tipo 60% 40% 55% 45% / 50% 60% 40% 50%) ao lado do título', 'título sobre fundo com formas orgânicas em SVG e folhas/traços desenhados à mão'],
    layouts: ['seções separadas por ondas SVG suaves', 'cards com cantos grandes e fundos de tons terrosos alternados', 'passo a passo com ilustrações simples em linha', 'depoimentos em "bilhetes" levemente girados'],
    signature: ['textura de grão sutil sobre o fundo (SVG feTurbulence em data URI com opacidade .06)', 'sublinhados desenhados à mão (SVG path) sob palavras-chave', 'formas blob decorativas atrás das fotos'],
    motion: ['blobs que respiram devagar (morph de border-radius 8s)', 'entradas suaves com leve rotação'],
    donts: ['linhas retas duras em todo lugar', 'preto puro', 'tipografia técnica']
  },
  {
    id: 'retro70', name: 'Retrô anos 70', fit: ['cafe', 'restaurante', 'fitness', 'educacao', 'geral', 'viagem', 'portfolio'], avoid: ['juridico', 'saude'],
    mood: 'retrô anos 70: cores quentes (laranja queimado, mostarda, marrom), faixas arredondadas, sol e arco-íris, tipografia gorda',
    fonts: { display: 'DM Serif Display', body: 'DM Sans' }, radius: '999px',
    palettes: [
      { bg: '#f6ead3', surface: '#fff6e5', text: '#3a2416', muted: '#7c5d45', primary: '#d9572b', accent: '#e9a23b' },
      { bg: '#2a1a12', surface: '#3a261b', text: '#f7e7cf', muted: '#c9ad8d', primary: '#e9a23b', accent: '#d9572b' }
    ],
    hero: ['título grande sobre arcos concêntricos coloridos (faixas de arco-íris em SVG) com sol', 'foto em moldura de arco (border-radius 999px 999px 0 0) com faixas retrô ao lado'],
    layouts: ['faixas listradas horizontais (3 cores) como divisores', 'cards em formato de pílula ou arco', 'menu/lista em estilo de placa antiga com bordas duplas', 'selos circulares com texto em volta (SVG textPath)'],
    signature: ['arcos e listras em 3 cores quentes', 'texto com sombra deslocada colorida (text-shadow 3px 3px 0)', 'cantos muito arredondados'],
    motion: ['sol girando devagar', 'faixas que deslizam ao rolar'],
    donts: ['azul frio', 'minimalismo frio', 'cinza']
  },
  {
    id: 'cinematic', name: 'Cinematográfico', fit: ['automotivo', 'viagem', 'fitness', 'imobiliaria', 'games', 'restaurante', 'portfolio', 'moda', 'geral'], avoid: ['educacao'],
    mood: 'cinema: imagens em tela cheia, títulos gigantes condensados sobre as fotos, contraste dramático, narrativa ao rolar',
    fonts: { display: 'Bebas Neue', body: 'Libre Franklin' }, radius: '4px',
    palettes: [
      { bg: '#0a0a0a', surface: '#141414', text: '#f5f5f5', muted: '#a3a3a3', primary: '#f5f5f5', accent: '#ff3b30' },
      { bg: '#0b0d12', surface: '#151922', text: '#f1f3f7', muted: '#9aa3b5', primary: '#f1f3f7', accent: '#f5b700' }
    ],
    hero: ['foto full-screen (100svh) com gradiente escuro embaixo e título condensado gigante (até 16vw) saindo da base', 'faixas de cinema (letterbox) pretas em cima e embaixo, foto panorâmica e legenda tipo crédito de filme'],
    layouts: ['seções "capítulo" em tela cheia, cada uma com uma foto e um título grande', 'galeria horizontal com scroll-snap e setas', 'números grandes de estatística sobrepostos às fotos', 'texto sticky de um lado enquanto as fotos rolam do outro'],
    signature: ['títulos condensados em caixa alta', 'legendas tipo "CAP. 01" e créditos', 'overlay de grão de filme sutil'],
    motion: ['parallax leve nas fotos (transform no scroll, desativado com prefers-reduced-motion)', 'títulos que entram com escala 1.1 → 1'],
    donts: ['muitos cards pequenos', 'fundos claros', 'fotos pequenas']
  },
  {
    id: 'playful', name: 'Lúdico e ilustrado', fit: ['educacao', 'cafe', 'restaurante', 'saude', 'geral', 'fitness', 'beleza'], avoid: ['juridico', 'automotivo'],
    mood: 'alegre e amigável: cores pastel vivas, formas geométricas simples, botões gordinhos, ilustrações SVG simples',
    fonts: { display: 'Fredoka', body: 'Nunito' }, radius: '24px',
    palettes: [
      { bg: '#fff7ed', surface: '#ffffff', text: '#1e1b4b', muted: '#5b587e', primary: '#6d5dfc', accent: '#ff8fab' },
      { bg: '#ecfeff', surface: '#ffffff', text: '#0c2d48', muted: '#4c6a80', primary: '#0ea5e9', accent: '#fbbf24' }
    ],
    hero: ['título com uma palavra destacada em pílula colorida, ilustração SVG de formas geométricas (círculos, estrelas, ondas) ao redor', 'título ao lado de foto em moldura arredondada com formas coloridas "flutuando" em volta'],
    layouts: ['cards coloridos diferentes (cada um com uma cor pastel)', 'passos numerados em círculos grandes ligados por linha tracejada', 'FAQ em balões de conversa', 'faixa de depoimentos com avatares em círculos coloridos'],
    signature: ['formas SVG decorativas (estrelas, círculos, rabiscos)', 'botões gordinhos com sombra colorida embaixo', 'sublinhado ondulado nas palavras-chave'],
    motion: ['formas flutuando devagar', 'botões que pulam levemente no hover'],
    donts: ['preto e cinza dominando', 'tipografia séria/fina']
  },
  {
    id: 'mono-type', name: 'Tipográfico monocromático', fit: ['portfolio', 'moda', 'saas', 'geral', 'games', 'fitness'], avoid: ['saude', 'cafe'],
    mood: 'tipografia é a imagem: preto e branco com uma cor de impacto, palavras gigantes, texto em contorno, marquee',
    fonts: { display: 'Syne', body: 'Epilogue' }, radius: '0px',
    palettes: [
      { bg: '#0b0b0b', surface: '#161616', text: '#f4f4f4', muted: '#8f8f8f', primary: '#f4f4f4', accent: '#d4ff3a' },
      { bg: '#f1f1ef', surface: '#ffffff', text: '#0b0b0b', muted: '#6d6d6d', primary: '#0b0b0b', accent: '#ff4d00' }
    ],
    hero: ['nome/marca em letras gigantes ocupando a largura inteira (font-size em vw), uma linha em texto cheio e outra só em contorno (-webkit-text-stroke)', 'frase de impacto em 3 linhas enormes com uma palavra na cor de acento e um círculo de texto girando'],
    layouts: ['lista de projetos/serviços em linhas gigantes que revelam uma imagem flutuante no hover', 'marquee duplo em direções opostas', 'seção de números com dígitos enormes em contorno', 'contato com o e-mail em tamanho gigante como link'],
    signature: ['texto em contorno (text-stroke 1.5px) alternado com texto cheio', 'cursor personalizado (círculo que cresce sobre links), só em dispositivos com mouse', 'caixa alta e tracking apertado'],
    motion: ['marquee contínuo', 'imagem que segue o cursor no hover das linhas da lista'],
    donts: ['muitas cores', 'cards', 'ícones']
  },
  {
    id: 'split', name: 'Tela dividida', fit: ANY, avoid: [],
    mood: 'composição em duas metades: um lado fixo (sticky) e o outro rolando, blocos de cor sólida alternando por seção',
    fonts: { display: 'Outfit', body: 'Inter' }, radius: '18px',
    palettes: [
      { bg: '#fafafa', surface: '#ffffff', text: '#121212', muted: '#6b6b6b', primary: '#1f3d2b', accent: '#e8b44a' },
      { bg: '#f6f4fb', surface: '#ffffff', text: '#18122b', muted: '#6c6584', primary: '#3b2a7a', accent: '#ff7a59' }
    ],
    hero: ['metade esquerda com cor sólida forte e título; metade direita com foto ocupando toda a altura', 'metade com título e formulário/CTA; outra metade com colagem de 3 fotos'],
    layouts: ['seção com título e descrição sticky à esquerda e lista de itens rolando à direita', 'blocos 50/50 alternando lado da foto e cor de fundo', 'seção de números em duas colunas grandes', 'rodapé dividido com CTA grande de um lado'],
    signature: ['cada seção com uma cor de fundo sólida diferente da paleta', 'títulos de seção pequenos com número e traço', 'fotos sangrando até a borda da tela'],
    motion: ['o lado sticky muda de conteúdo conforme a seção ativa (IntersectionObserver)', 'fotos com clip-path revelando de baixo'],
    donts: ['tudo centralizado', 'grade de 3 cards iguais']
  },
  {
    id: 'zen', name: 'Japonês minimalista', fit: ['restaurante', 'beleza', 'saude', 'cafe', 'viagem', 'portfolio', 'imobiliaria', 'geral'], avoid: ['games', 'fitness'],
    mood: 'estética japonesa: muito vazio, assimetria calma, linhas finas, um ponto de vermelho, texto vertical decorativo',
    fonts: { display: 'Shippori Mincho', body: 'Outfit' }, radius: '2px',
    palettes: [
      { bg: '#f5f2eb', surface: '#fbf9f4', text: '#1c1c1a', muted: '#76736b', primary: '#1c1c1a', accent: '#b7312c' },
      { bg: '#1a1a18', surface: '#232320', text: '#ece8df', muted: '#a29d92', primary: '#ece8df', accent: '#c9a36a' }
    ],
    hero: ['título pequeno e elegante deslocado para a esquerda, grande área vazia, foto estreita e alta à direita, selo vermelho (hanko) circular', 'título em escrita vertical (writing-mode: vertical-rl) ao lado de uma foto horizontal calma'],
    layouts: ['itens em lista com muito espaço e linha fina entre eles', 'fotos pequenas e precisas em posições assimétricas', 'texto curto centralizado entre grandes áreas vazias', 'horários/endereço em tabela minimalista'],
    signature: ['selo circular vermelho com uma palavra', 'texto vertical decorativo na margem', 'linhas finas (1px) e muito espaço negativo'],
    motion: ['fades muito lentos', 'linha que se desenha ao entrar na tela'],
    donts: ['muitas cores', 'sombras', 'elementos amontoados']
  },
  {
    id: 'deco', name: 'Art déco', fit: ['restaurante', 'beleza', 'juridico', 'moda', 'viagem', 'imobiliaria', 'cafe'], avoid: ['saas', 'games', 'educacao'],
    mood: 'art déco: geometria simétrica, molduras e ornamentos dourados, fundos profundos (verde, azul-noite, bordô), glamour',
    fonts: { display: 'Poiret One', body: 'Josefin Sans' }, radius: '0px',
    palettes: [
      { bg: '#0f2a24', surface: '#14352e', text: '#f3ead7', muted: '#c2b597', primary: '#d4af37', accent: '#e8d5a3' },
      { bg: '#141a2e', surface: '#1b2340', text: '#f2ead8', muted: '#b8ae96', primary: '#c9a45c', accent: '#e9d7a7' }
    ],
    hero: ['título centralizado dentro de moldura dourada com cantos escalonados e leque/raios em SVG atrás', 'arco art déco com raios dourados emoldurando foto, título simétrico embaixo'],
    layouts: ['menu/serviços em duas colunas simétricas com pontilhado dourado ligando nome e preço', 'molduras com cantos chanfrados (clip-path) em fotos e cards', 'divisores ornamentais em SVG (losangos, leques)', 'seção de reserva centralizada em moldura dupla'],
    signature: ['linhas douradas duplas', 'leques e raios geométricos em SVG', 'caixa alta espaçada em todos os rótulos'],
    motion: ['raios que se abrem como leque ao entrar', 'brilho dourado percorrendo as molduras'],
    donts: ['cores pastel', 'formas orgânicas', 'tipografia arredondada']
  },
  {
    id: 'scandi', name: 'Escandinavo suave', fit: ['imobiliaria', 'saude', 'educacao', 'saas', 'cafe', 'geral', 'moda', 'beleza'], avoid: ['games'],
    mood: 'escandinavo: tons neutros quentes, muita luz, cantos generosos, sombras quase invisíveis, simplicidade funcional',
    fonts: { display: 'Plus Jakarta Sans', body: 'DM Sans' }, radius: '20px',
    palettes: [
      { bg: '#f7f5f2', surface: '#ffffff', text: '#22211f', muted: '#76726b', primary: '#3e5c50', accent: '#d9a07a' },
      { bg: '#f4f6f7', surface: '#ffffff', text: '#1d2427', muted: '#6d777c', primary: '#2f4858', accent: '#e0b65a' }
    ],
    hero: ['foto clara e ampla com cantos grandes, título curto e um cartão flutuante com informação útil sobreposto', 'título à esquerda, à direita duas fotos sobrepostas com cantos grandes e um selo'],
    layouts: ['cards claros com sombra quase invisível e muito padding', 'lista de benefícios em duas colunas com ícones de linha finos', 'seção "como funciona" em 3 passos horizontais com linha conectando', 'FAQ em acordeão limpo'],
    signature: ['fundos de seção em tons neutros alternados (bg e surface)', 'chips/etiquetas arredondadas em tom de acento claro', 'ícones de linha 1.5px'],
    motion: ['entradas suaves com leve subida', 'cards que sobem 2px no hover'],
    donts: ['cores saturadas', 'contraste dramático', 'fontes display chamativas']
  },
  {
    id: 'y2k', name: 'Y2K vibrante', fit: ['games', 'moda', 'beleza', 'portfolio', 'geral', 'fitness'], avoid: ['juridico', 'saude', 'imobiliaria'],
    mood: 'estética Y2K: gradientes iridescentes, cromado, estrelas brilhantes, tipografia larga, energia jovem',
    fonts: { display: 'Unbounded', body: 'Onest' }, radius: '22px',
    palettes: [
      { bg: '#0d0221', surface: '#1a0b3b', text: '#f8f4ff', muted: '#b9a9df', primary: '#ff3cac', accent: '#2bd2ff' },
      { bg: '#f4f0ff', surface: '#ffffff', text: '#1d0b3a', muted: '#6b5a8e', primary: '#7b2ff7', accent: '#ff6ec7' }
    ],
    hero: ['título largo com gradiente iridescente animado no texto e estrelas de 4 pontas brilhando ao redor', 'objeto 3D cromado (CSS gradientes) flutuando atrás do título com halo colorido'],
    layouts: ['cards com borda gradiente iridescente', 'faixa marquee com estrelas ✦ entre palavras', 'grade de produtos/itens com etiquetas "NEW" giradas', 'seção com fundo de gradiente cônico suave'],
    signature: ['estrelas de 4 pontas em SVG', 'gradientes iridescentes (rosa, ciano, lilás)', 'botões em pílula com brilho'],
    motion: ['gradiente do texto se movendo (background-position)', 'estrelas piscando em tempos diferentes'],
    donts: ['sobriedade corporativa', 'serifas clássicas']
  },
  {
    id: 'industrial', name: 'Industrial bold', fit: ['automotivo', 'fitness', 'games', 'geral', 'restaurante'], avoid: ['beleza', 'saude', 'cafe'],
    mood: 'industrial: tipografia condensada pesada, faixas de alerta, metal escuro, números técnicos, força',
    fonts: { display: 'Big Shoulders Display', body: 'Archivo' }, radius: '2px',
    palettes: [
      { bg: '#111214', surface: '#1b1d20', text: '#f2f2f0', muted: '#9b9d9f', primary: '#ffb000', accent: '#ff4d2e' },
      { bg: '#ecebe7', surface: '#ffffff', text: '#141414', muted: '#5f5f5c', primary: '#141414', accent: '#ff5a1f' }
    ],
    hero: ['título condensado enorme em 2 linhas, faixa diagonal de alerta (listras amarelo/preto) e foto em recorte inclinado (clip-path polygon)', 'foto escura com especificações técnicas sobrepostas em fonte mono (como ficha técnica)'],
    layouts: ['cards com cantos chanfrados (clip-path) e números de série', 'tabela de especificações técnicas', 'faixas diagonais separando seções', 'contador de estatísticas em display condensado'],
    signature: ['listras de alerta em diagonal', 'textos técnicos em mono (MOD. 01, 2026, km)', 'cortes diagonais nas seções'],
    motion: ['faixas que deslizam', 'números que contam'],
    donts: ['cantos arredondados grandes', 'cores pastel']
  }
];

const SECTION_HINTS = {
  features: ['bento assimétrico', 'lista numerada grande com linhas finas', 'zigue-zague (texto/imagem alternando lados)', 'carrossel horizontal com scroll-snap', 'acordeão com imagem que muda', 'blocos sticky com rolagem lateral'],
  testimonials: ['um único depoimento gigante com troca automática', 'parede de depoimentos em colunas tipo mural', 'cartões girados levemente', 'faixa marquee de citações curtas']
};

// Nome de estilo explícito → fixa a direção.
const STYLE_TO_DIRECTION = [
  [/\bbrutalist\w*|neo-?brutal\w*/i, 'brutal'], [/\bfuturista|cyberpunk|sci-?fi/i, 'darkglow'], [/\bretr[oô]|vintage|anos ?70/i, 'retro70'],
  [/\bart ?d[eé]co\b/i, 'deco'], [/\by2k\b|anos ?2000/i, 'y2k'], [/\bjapon[eê]s|\bzen\b|japandi/i, 'zen'], [/\bescandinav\w*|n[oó]rdico/i, 'scandi'],
  [/\bsu[ií]ç[oa]\b|\bswiss\b/i, 'swiss'], [/\b(?:estilo|visual|layout) (?:de )?revista\b|\beditorial\b/i, 'editorial'], [/\bbento\b/i, 'bento'],
  [/\bcinematogr[aá]fic\w*/i, 'cinematic'], [/\bindustrial\b/i, 'industrial'], [/\btipogr[aá]fic\w*/i, 'mono-type'], [/\bglass\w*|vidro fosco/i, 'darkglow']
];
// Palavras de clima → preferência por um grupo (ainda sorteado, evitando repetir).
const MOOD_PREFERENCES = [
  [/\bluxo|luxuos[oa]|premium|sofisticad[oa]|elegante|high.?end/i, ['luxe', 'deco', 'zen', 'editorial', 'cinematic']],
  [/\bminimalista|minimal\b|clean\b|limp[oa]\b|simples\b/i, ['swiss', 'zen', 'scandi', 'luxe', 'editorial']],
  [/\bdivertid[oa]|colorid[oa]|alegre|vibrante|l[uú]dic[oa]|jovem/i, ['playful', 'y2k', 'retro70', 'brutal', 'bento']],
  [/\bartesanal|aconchegante|r[uú]stic[oa]|natural\b|org[aâ]nic[oa]|sustent[aá]vel/i, ['organic', 'editorial', 'retro70', 'zen', 'scandi']],
  [/\bmoderno|inovador|tecnol[oó]gic[oa]|startup/i, ['bento', 'darkglow', 'split', 'mono-type', 'swiss']],
  [/\bforte|impactante|ousad[oa]|agressiv[oa]|radical/i, ['industrial', 'cinematic', 'mono-type', 'brutal']]
];

const pick = list => list[randomInt(list.length)];
const sample = (list, n) => { const copy = [...list]; const out = []; while (copy.length && out.length < n) out.push(copy.splice(randomInt(copy.length), 1)[0]); return out; };

/**
 * Escolhe a direção de arte do projeto.
 * @param {object} o
 * @param {string} o.domain      segmento detectado (restaurante, saas...)
 * @param {string} o.message     pedido do usuário
 * @param {string[]} o.recent    ids das direções usadas recentemente por este usuário (mais recente primeiro)
 * @param {boolean} o.dark/light preferência de tema pedida
 */
export function chooseArtDirection({ domain = 'geral', message = '', recent = [], dark = false, light = false } = {}) {
  const forced = STYLE_TO_DIRECTION.find(([re]) => re.test(message))?.[1];
  let direction = forced && DIRECTIONS.find(d => d.id === forced);
  if (!direction) {
    const fits = DIRECTIONS.filter(d => (d.fit === ANY || d.fit.includes(domain)) && !d.avoid.includes(domain));
    const preferred = MOOD_PREFERENCES.filter(([re]) => re.test(message)).flatMap(([, ids]) => ids);
    const favoredAll = preferred.length ? DIRECTIONS.filter(d => preferred.includes(d.id) && !d.avoid.includes(domain)) : [];
    const favored = favoredAll.filter(d => fits.includes(d)).length ? favoredAll.filter(d => fits.includes(d)) : favoredAll;
    const pool = favored.length ? favored : fits;
    const fresh = pool.filter(d => !recent.slice(0, 5).includes(d.id));
    direction = pick(fresh.length ? fresh : pool.length ? pool : DIRECTIONS);
  }
  const isDark = p => { const c = p.bg.replace('#', ''); const [r, g, b] = [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); return 0.2126 * r + 0.7152 * g + 0.0722 * b < 90; };
  let palettes = direction.palettes;
  if (dark) palettes = palettes.filter(isDark).length ? palettes.filter(isDark) : palettes;
  if (light) palettes = palettes.filter(p => !isDark(p)).length ? palettes.filter(p => !isDark(p)) : palettes;
  return {
    id: direction.id, name: direction.name, mood: direction.mood, fonts: { ...direction.fonts }, mono: direction.mono || null, radius: direction.radius,
    palette: { ...pick(palettes) }, hero: pick(direction.hero), layouts: sample(direction.layouts, 3), signature: direction.signature, motion: direction.motion,
    donts: direction.donts, featureHint: pick(SECTION_HINTS.features), testimonialHint: pick(SECTION_HINTS.testimonials), forced: Boolean(forced)
  };
}

/** Confere se o código gerado seguiu a direção sorteada (fontes, tokens). */
export function artDirectionIssues(files = [], direction = null) {
  if (!direction) return [];
  if (!(files || []).some(f => /\.(?:html?|css|scss)$/i.test(f?.path || ''))) return []; // projeto sem interface web
  const text = (files || []).filter(f => /\.(?:html?|css|scss|jsx?|tsx?)$/i.test(f?.path || '')).map(f => f.content || '').join('\n');
  if (!text.trim()) return [];
  const issues = [];
  for (const font of [direction.fonts.display, direction.fonts.body]) {
    if (!text.includes(font) && !text.includes(font.replace(/ /g, '+'))) issues.push(`direção de arte "${direction.name}": a fonte ${font} não está carregada nem usada (use o link do Google Fonts informado e font-family)`);
  }
  if (!/--bg\s*:/.test(text) || !/--accent\s*:/.test(text)) issues.push(`direção de arte "${direction.name}": declare os tokens de cor em :root (--bg, --surface, --text, --muted, --primary, --accent) com os valores informados`);
  else if (!text.toLowerCase().includes(direction.palette.accent.toLowerCase()) && !text.toLowerCase().includes(direction.palette.bg.toLowerCase())) issues.push(`direção de arte "${direction.name}": a paleta informada (fundo ${direction.palette.bg}, destaque ${direction.palette.accent}) não foi usada`);
  return issues;
}
