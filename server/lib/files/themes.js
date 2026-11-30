// Temas visuais compartilhados por PDF, Word, Excel e PowerPoint (cores em hex sem #).
export const THEMES = {
  corporativo: { name: 'Corporativo', primary: '1E3A8A', accent: '3B82F6', dark: '0F172A', text: '1E293B', muted: '64748B', light: 'F1F5F9', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Calibri', bodyFont: 'Calibri', darkSlides: false },
  executivo: { name: 'Executivo', primary: '0B1020', accent: 'F59E0B', dark: '0B1020', text: '1F2937', muted: '6B7280', light: 'F5F3EE', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Georgia', bodyFont: 'Calibri', darkSlides: true },
  moderno: { name: 'Moderno', primary: '6D28D9', accent: '14B8A6', dark: '1E1B4B', text: '1F2937', muted: '6B7280', light: 'F5F3FF', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Segoe UI', bodyFont: 'Segoe UI', darkSlides: false },
  natureza: { name: 'Natureza', primary: '166534', accent: '84CC16', dark: '14281D', text: '1C2A22', muted: '5F6F65', light: 'F0FDF4', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Georgia', bodyFont: 'Calibri', darkSlides: false },
  criativo: { name: 'Criativo', primary: 'E11D48', accent: 'F59E0B', dark: '3B0A1E', text: '2A1B22', muted: '7C6A72', light: 'FFF1F2', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Trebuchet MS', bodyFont: 'Calibri', darkSlides: false },
  minimalista: { name: 'Minimalista', primary: '111827', accent: 'DC2626', dark: '111827', text: '111827', muted: '6B7280', light: 'F3F4F6', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Calibri Light', bodyFont: 'Calibri', darkSlides: false },
  oceano: { name: 'Oceano', primary: '0E7490', accent: 'F97316', dark: '083344', text: '0F2A33', muted: '5B7380', light: 'ECFEFF', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Segoe UI', bodyFont: 'Segoe UI', darkSlides: true },
  // KIRA_DOC_VARIETY_V1: mais paletas e combinações de fontes.
  grafite: { name: 'Grafite', primary: '334155', accent: 'F43F5E', dark: '0F172A', text: '1E293B', muted: '64748B', light: 'F1F5F9', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Century Gothic', bodyFont: 'Calibri', darkSlides: true },
  terracota: { name: 'Terracota', primary: '9A3412', accent: 'D97706', dark: '431407', text: '292524', muted: '78716C', light: 'FFF7ED', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Georgia', bodyFont: 'Calibri', darkSlides: false },
  safira: { name: 'Safira', primary: '1D4ED8', accent: '06B6D4', dark: '0B1F4D', text: '1E293B', muted: '64748B', light: 'EFF6FF', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Segoe UI Semibold', bodyFont: 'Segoe UI', darkSlides: true },
  lavanda: { name: 'Lavanda', primary: '7C3AED', accent: 'EC4899', dark: '2E1065', text: '1F2937', muted: '6B7280', light: 'FAF5FF', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Trebuchet MS', bodyFont: 'Calibri', darkSlides: false },
  esmeralda: { name: 'Esmeralda', primary: '047857', accent: 'F59E0B', dark: '022C22', text: '1C2A22', muted: '5F6F65', light: 'ECFDF5', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Cambria', bodyFont: 'Calibri', darkSlides: true },
  noturno: { name: 'Noturno', primary: '1E293B', accent: '22D3EE', dark: '020617', text: '0F172A', muted: '64748B', light: 'F1F5F9', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Bahnschrift', bodyFont: 'Segoe UI', darkSlides: true },
  vinho: { name: 'Vinho', primary: '881337', accent: 'C08A4B', dark: '2B0A14', text: '2A1B20', muted: '7C6A70', light: 'FDF2F4', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Garamond', bodyFont: 'Calibri', darkSlides: true },
  solar: { name: 'Solar', primary: 'EA580C', accent: '0EA5E9', dark: '1C1917', text: '1C1917', muted: '78716C', light: 'FFF7ED', surface: 'FFFFFF', bg: 'FFFFFF', headFont: 'Franklin Gothic Medium', bodyFont: 'Calibri', darkSlides: false }
};

// Famílias de temas: o servidor troca por outro da MESMA família quando o tema se repetiria.
export const THEME_GROUPS = {
  negocios: ['corporativo', 'executivo', 'grafite', 'safira', 'esmeralda', 'noturno'],
  tecnologia: ['moderno', 'safira', 'noturno', 'grafite', 'lavanda'],
  criativo: ['criativo', 'lavanda', 'solar', 'terracota', 'vinho'],
  natureza: ['natureza', 'esmeralda', 'terracota', 'oceano'],
  sobrio: ['minimalista', 'executivo', 'vinho', 'grafite'],
  viagem: ['oceano', 'solar', 'terracota', 'esmeralda']
};

// Modelos de layout (capa, títulos e cartões) — independentes da paleta.
export const DOC_STYLES = ['geometrico', 'editorial', 'minimal', 'impacto'];
export const DOC_STYLE_NAMES = { geometrico: 'Geométrico', editorial: 'Editorial', minimal: 'Minimalista', impacto: 'Impacto' };
export const styleOf = name => DOC_STYLES.includes(String(name || '').toLowerCase()) ? String(name).toLowerCase() : 'geometrico';

/** Escolhe tema e modelo evitando os últimos usados pelo usuário. */
export function varyDocDesign({ theme, style, recentThemes = [], recentStyles = [], keepTheme = false, random = Math.random } = {}) {
  const pick = list => list[Math.floor(random() * list.length) % list.length];
  let nextTheme = THEMES[theme] ? theme : 'corporativo';
  if (!keepTheme && recentThemes.slice(0, 3).includes(nextTheme)) {
    const family = Object.values(THEME_GROUPS).find(g => g.includes(nextTheme)) || Object.keys(THEMES);
    const fresh = family.filter(n => n !== nextTheme && !recentThemes.slice(0, 3).includes(n));
    if (fresh.length) nextTheme = pick(fresh);
  }
  const styles = DOC_STYLES.filter(s => !recentStyles.slice(0, 2).includes(s));
  const nextStyle = DOC_STYLES.includes(style) ? style : pick(styles.length ? styles : DOC_STYLES);
  return { theme: nextTheme, style: nextStyle };
}

export const THEME_NAMES = Object.keys(THEMES);
export const themeOf = name => THEMES[String(name || '').toLowerCase()] || THEMES.corporativo;
export const hex = c => `#${c}`;

// Tons claros derivados da cor principal (para faixas zebradas, fundos de destaque).
export function tint(color, amount = 0.88) {
  const n = parseInt(color, 16);
  const mix = v => Math.round(v + (255 - v) * amount);
  const r = mix((n >> 16) & 255), g = mix((n >> 8) & 255), b = mix(n & 255);
  return [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}
