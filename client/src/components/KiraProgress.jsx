import { useEffect, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { formatSeconds } from "../lib/progress.js";
import { Favicon } from "./SourcesBar.jsx";

const iconSource = domain => ({ domain, favicon: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64` });

function StepIcons({ icons }) {
  if (!icons?.length) return null;
  return (
    <span className="kira-step__icons">
      {icons.map(domain => <Favicon key={domain} source={iconSource(domain)} size={16} />)}
    </span>
  );
}

export { mergeProgress, modeFromStep, formatSeconds } from "../lib/progress.js";

const TITLES = {
  project: "Kira está construindo",
  edit: "Kira está editando o projeto",
  image: "Kira está criando sua imagem",
  vision: "Kira está analisando a imagem",
  audio: "Kira está ouvindo",
  search: "Kira está pesquisando na web",
  file: "Kira está criando seu arquivo",
  chat: "Kira está pensando"
};

const FIRST_STEP = {
  project: "Entendendo o pedido",
  edit: "Lendo os arquivos do projeto",
  image: "Interpretando a cena",
  vision: "Analisando a imagem",
  audio: "Transcrevendo o áudio",
  search: "Pesquisando na web",
  file: "Planejando o conteúdo",
  chat: "Pensando na resposta"
};

// KIRA_PROGRESS_COMPACT_V1: o processo fica recolhido numa linha (etapa atual + tempo);
// a setinha mostra todas as fases. A escolha do usuário é lembrada.
const OPEN_KEY = "kira_progress_open";
const readOpen = () => { try { return localStorage.getItem(OPEN_KEY) === "1"; } catch { return false; } };
const saveOpen = value => { try { localStorage.setItem(OPEN_KEY, value ? "1" : "0"); } catch { /* armazenamento indisponível */ } };

export default function KiraProgress({ steps = [], mode = "chat", startedAt = Date.now() }) {
  const [now, setNow] = useState(Date.now());
  const [open, setOpen] = useState(readOpen);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsed = Math.max(0, Math.floor((now - startedAt) / 1000));
  const visible = steps.length ? steps : [{ id: "start", label: FIRST_STEP[mode] || FIRST_STEP.chat, state: "active" }];
  const done = visible.filter(step => step.state === "done").length;
  const current = [...visible].reverse().find(step => step.state !== "done") || visible[visible.length - 1];
  const currentLabel = String(current?.label || TITLES[mode] || TITLES.chat).replace(/[.…]+$/, "");
  const toggle = () => setOpen(value => { saveOpen(!value); return !value; });

  return (
    <div className={`kira-progress kira-progress--compact kira-glow-border${open ? " is-open" : ""}`} role="status" aria-live="polite">
      <button type="button" className="kira-progress__toggle" onClick={toggle} aria-expanded={open}
        title={open ? "Ocultar o processo" : "Ver o processo"} aria-label={`${TITLES[mode] || TITLES.chat}: ${currentLabel}. ${open ? "Ocultar" : "Ver"} as etapas`}>
        <span className="kira-progress__orb" />
        <span className="kira-progress__now">
          <span key={currentLabel} className="kira-progress__current kira-shimmer">{currentLabel}…</span>
          <span className="kira-progress__meta">
            {done ? `${done} ${done === 1 ? "fase" : "fases"} · ` : ""}{formatSeconds(elapsed)}
          </span>
        </span>
        <ChevronDown size={15} className={`kira-progress__chevron${open ? " is-open" : ""}`} />
      </button>

      {open && (
        <ol className="kira-steps kira-progress__steps">
          {visible.map(step => (
            <li key={step.id} className={`kira-step kira-step--${step.state}`}>
              <span className="kira-step__icon">
                {step.state === "done" ? <Check size={11} strokeWidth={3.2} /> : <span className="kira-step__spinner" />}
              </span>
              <div className="min-w-0">
                <p className="kira-step__label">{step.label}</p>
                {step.detail && <p className="kira-step__detail">{step.detail}</p>}
                <StepIcons icons={step.icons} />
              </div>
            </li>
          ))}
        </ol>
      )}

      <div className="kira-progress__bar"><span /></div>
    </div>
  );
}

// Resumo compacto das fases, preso à resposta da Kira (clique para ver tudo).
export function KiraTrace({ trace }) {
  const [open, setOpen] = useState(false);
  if (!trace?.steps?.length) return null;
  const done = trace.steps.filter(step => step.state === "done").length;
  const icons = trace.steps.flatMap(step => step.icons || []).slice(0, 4);
  return (
    <div>
      <button type="button" className="kira-trace" onClick={() => setOpen(value => !value)} aria-expanded={open} title={open ? "Ocultar o processo" : "Ver o processo"}>
        <span className="kira-trace__check"><Check size={10} strokeWidth={3.2} /></span>
        {icons.length > 0 && (
          <span className="kira-favicon-stack">
            {icons.map(domain => <Favicon key={domain} source={iconSource(domain)} size={15} />)}
          </span>
        )}
        Concluído em {formatSeconds(trace.seconds)} · {done} {done === 1 ? "fase" : "fases"}
        <ChevronDown size={13} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ol className="kira-steps mb-3 ml-1">
          {trace.steps.map(step => (
            <li key={step.id} className="kira-step kira-step--done">
              <span className="kira-step__icon"><Check size={11} strokeWidth={3.2} /></span>
              <div className="min-w-0">
                <p className="kira-step__label">{step.label}</p>
                {step.detail && <p className="kira-step__detail">{step.detail}</p>}
                <StepIcons icons={step.icons} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
