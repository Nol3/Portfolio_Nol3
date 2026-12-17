import { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PISCINA_CASE_URL, PISCINA_URL } from '../config/links';

/**
 * Acceso lateral fijo a la Piscina de Ciberseguridad 42.
 * Escritorio: pestaña en el borde derecho que despliega un panel tipo terminal
 * al pasar el ratón o al recibir el foco. Móvil: píldora compacta abajo a la
 * izquierda (el botón de volver arriba vive abajo a la derecha).
 */
export default function CyberRail() {
  const { t } = useLang();
  const r = t.piscinaRail;
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside
        aria-label={r.label}
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={(e) => {
          if (!e.currentTarget.contains(document.activeElement)) setOpen(false);
        }}
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
        }}
      >
        <div className="flex flex-row-reverse items-stretch">
          {/* La pestaña va primero en el DOM: el foco la abre y Tab entra al panel */}
          <a
            href={PISCINA_URL}
            aria-label={`${r.tab} — ${r.label}`}
            className="group flex w-11 flex-col items-center gap-3 rounded-l-xl border border-r-0 border-cyan-400/25 bg-[#070d1b]/95 py-4 text-cyan-200 backdrop-blur-md transition-colors hover:border-cyan-300/50 hover:bg-[#0a1426]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="rotate-180 font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-200/85 [writing-mode:vertical-rl] group-hover:text-cyan-100">
              {r.tab}
            </span>
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="text-cyan-300/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <div
            id="piscina-rail-panel"
            aria-hidden={!open}
            className={`relative overflow-hidden rounded-l-2xl border border-r-0 border-cyan-400/25 bg-[#060b16]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all duration-300 ease-out ${
              open ? 'w-[300px] opacity-100' : 'pointer-events-none w-0 opacity-0'
            }`}
          >
            <span className="scanline animate-scanline" aria-hidden="true" />
            <div className="relative p-4 font-mono">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-2.5">
                <span className="inline-flex items-center gap-2 text-[11px] text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  {r.panelTitle} · {r.status}
                </span>
                <ShieldCheck size={14} className="text-cyan-300/80" aria-hidden="true" />
              </div>

              <p className="mt-3 text-[11px] text-slate-500">
                <span className="text-cyan-400">alcarden@42</span>
                <span className="text-blue-400">:~</span>$ {r.command}
              </p>
              <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-300">
                {r.modules.map((m) => (
                  <li key={m} className="truncate">
                    <span className="text-slate-600">├─</span> {m}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-emerald-300/85">→ {r.summary}</p>

              {open && (
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={PISCINA_URL}
                    className="group inline-flex items-center justify-between gap-2 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                  >
                    {r.open}
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                  <a
                    href={PISCINA_CASE_URL}
                    className="inline-flex items-center justify-between gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    {r.case}
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      <a
        href={PISCINA_URL}
        aria-label={`./${r.mobile} — ${r.label}`}
        className="fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-[#060b16]/90 px-3 py-2 font-mono text-[11px] text-cyan-200 backdrop-blur-md transition-colors hover:border-cyan-400/60 hover:text-cyan-100 lg:hidden"
      >
        <ShieldCheck size={13} className="text-cyan-300" aria-hidden="true" />
        <span>./{r.mobile}</span>
        <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    </>
  );
}
