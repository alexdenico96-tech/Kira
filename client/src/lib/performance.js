// KIRA_PERF_V1 — "Modo leve": sem efeito de vidro (desfoque do que está atrás) e com o fundo parado.
// Liga sozinho em celulares e aparelhos modestos; o usuário pode forçar em Configurações → Aparência.
const KEY = "kira_lite_mode"; // "on" | "off" | ausente (automático)

export function liteChoice() {
  try { const v = localStorage.getItem(KEY); return v === "on" || v === "off" ? v : "auto"; } catch { return "auto"; }
}

export function autoLite(nav = typeof navigator !== "undefined" ? navigator : {}, mm = typeof matchMedia === "function" ? matchMedia : null) {
  const media = q => { try { return Boolean(mm?.(q).matches); } catch { return false; } };
  if (media("(prefers-reduced-motion: reduce)") || media("(prefers-reduced-transparency: reduce)")) return true;
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) return true;
  return media("(hover: none) and (pointer: coarse)"); // celulares e tablets
}

export function isLite(choice = liteChoice()) {
  return choice === "on" ? true : choice === "off" ? false : autoLite();
}

export function applyLite(choice = liteChoice()) {
  const on = isLite(choice);
  try { document.documentElement.classList.toggle("kira-lite", on); } catch { /* sem DOM */ }
  return on;
}

export function setLiteChoice(choice) {
  try { if (choice === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, choice); } catch { /* armazenamento indisponível */ }
  return applyLite(choice);
}
