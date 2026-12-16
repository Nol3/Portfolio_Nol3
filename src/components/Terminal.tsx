import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { useLang } from '../i18n/LanguageContext';
import { fadeUp, inView, prefersReducedMotion } from '../motion';

type Kind = 'in' | 'out' | 'ok' | 'err';

interface Line {
  id: number;
  kind: Kind;
  text: string;
}

const COLOR: Record<Kind, string> = {
  in: 'text-slate-200',
  out: 'text-slate-400',
  ok: 'text-emerald-300',
  err: 'text-rose-400',
};

/** Renders a line, turning any bare URL into a real link. */
const LineText = ({ text }: { text: string }) => {
  const parts = text.split(/(https?:\/\/\S+)/g);
  return (
    <>
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-300 underline decoration-blue-500/40 underline-offset-2 hover:text-blue-200"
          >
            {part}
          </a>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
};

/**
 * Interactive terminal: a real command parser (history with arrows,
 * Tab autocompletion, clear, unknown-command handling) wired to the CV data.
 */
const Terminal = () => {
  const { t, lang } = useLang();
  const tc = t.terminal;

  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [ready, setReady] = useState(false);

  const idRef = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  const push = (kind: Kind, text: string) =>
    setLines((prev) => [...prev, { id: idRef.current++, kind, text }]);

  /* Reset + type out the welcome banner whenever the language changes. */
  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    idRef.current = 0;
    setLines([]);
    setReady(false);
    const reduced = prefersReducedMotion();
    tc.welcome.forEach((text, i) => {
      if (reduced) {
        setLines((prev) => [...prev, { id: idRef.current++, kind: 'out', text }]);
        if (i === tc.welcome.length - 1) setReady(true);
        return;
      }
      const id = window.setTimeout(() => {
        setLines((prev) => [...prev, { id: idRef.current++, kind: 'out', text }]);
        if (i === tc.welcome.length - 1) setReady(true);
      }, 160 * i);
      timers.current.push(id);
    });
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  /* Keep the newest line in view. */
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const outputs: Record<string, readonly string[]> = {
    whoami: tc.whoami,
    'cat perfil.txt': tc.profile,
    'ls proyectos/': tc.projects,
    'cat skills.json': tc.skills,
    'cat experiencia.log': tc.experience,
    contact: tc.contact,
    cv: tc.cv,
    'sudo hire-me': tc.hire,
  };

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    push('in', `${tc.prompt} ${cmd}`);
    setHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    const key = cmd.toLowerCase();

    if (key === 'clear') {
      setLines([]);
      return;
    }

    if (key === 'help' || key === '?') {
      push('ok', tc.helpHeader);
      tc.commands.forEach(({ cmd: c, desc }) => push('out', `  ${c.padEnd(22)}${desc}`));
      push('out', tc.helpFooter);
      return;
    }

    if (key === 'open f1-steward') {
      window.open('/demos/f1-steward/', '_blank', 'noopener,noreferrer');
      tc.openDemo.forEach((line) => push('out', line));
      return;
    }

    const out = outputs[key];
    if (out) {
      out.forEach((line) =>
        push(line.startsWith('#') ? 'out' : 'out', line)
      );
      return;
    }

    push('err', `${tc.unknown}: ${cmd}`);
    push('out', tc.unknownHint);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(value);
      setValue('');
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setValue(history[next]);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setValue('');
      } else {
        setHistoryIndex(next);
        setValue(history[next]);
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const pool = tc.commands.map((c) => c.cmd);
      const match = pool.find((c) => c.startsWith(value.toLowerCase()) && value.length > 0);
      if (match) setValue(match);
    }
  };

  const CV_URL =
    lang === 'es' ? '/CV_Alejandro_Cardenas_ES.pdf' : '/CV_Alejandro_Cardenas_EN.pdf';

  return (
    <section id="terminal" className="py-24 bg-deep relative">
      <div className="section-divider" />

      {/* Ambient orb */}
      <div className="absolute top-10 -left-24 w-[380px] h-[380px] bg-blue-600/[0.05] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative">
        <SectionTitle section={tc.section} title={tc.title} subtitle={tc.subtitle} />

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={inView}>
          {/* Window */}
          <div
            className="relative rounded-2xl border border-white/[0.09] overflow-hidden shadow-2xl shadow-blue-500/[0.07]"
            style={{ background: 'linear-gradient(180deg, #0a1020 0%, #070c19 100%)' }}
          >
            {/* Title bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]/80" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]/80" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]/80" />
              </div>
              <p className="text-slate-500 text-xs font-mono">{tc.windowTitle}</p>
              <span className="ml-auto text-[10px] font-mono text-slate-600 hidden sm:block">
                {tc.hint}
              </span>
            </div>

            {/* Body */}
            <div
              ref={bodyRef}
              role="log"
              aria-live="polite"
              onClick={() => inputRef.current?.focus()}
              className="terminal-shell terminal-scroll relative h-[340px] overflow-y-auto px-4 py-4 text-[13px] leading-relaxed font-mono cursor-text"
            >
              {/* Sweeping scanline */}
              <div className="scanline animate-scanline" aria-hidden="true" />

              {lines.map((line) => (
                <div key={line.id} className={`whitespace-pre-wrap break-words ${COLOR[line.kind]}`}>
                  <LineText text={line.text} />
                </div>
              ))}

              {/* Prompt */}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-emerald-400 select-none">{tc.prompt}</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  aria-label={tc.title}
                  placeholder={lines.length <= tc.welcome.length ? tc.placeholder : ''}
                  className="flex-1 bg-transparent text-slate-200 outline-none placeholder:text-slate-600 font-mono text-[13px]"
                />
                <span
                  className="w-[7px] h-4 bg-blue-400/80 animate-cursor-blink"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Quick commands */}
            <div className="flex flex-wrap gap-2 px-4 py-3 border-t border-white/[0.07] bg-white/[0.015]">
              {tc.commands.slice(0, 6).map(({ cmd }) => (
                <button
                  key={cmd}
                  onClick={() => {
                    run(cmd);
                    inputRef.current?.focus();
                  }}
                  className="px-2.5 py-1 rounded-md border border-white/[0.08] bg-white/[0.03] text-[11px] font-mono text-slate-400 hover:text-blue-300 hover:border-blue-500/30 hover:bg-blue-500/[0.06] transition-all duration-200"
                >
                  {cmd}
                </button>
              ))}
              <span
                className={`ml-auto self-center text-[11px] font-mono transition-opacity duration-500 ${
                  ready ? 'text-emerald-400/80 opacity-100' : 'opacity-0'
                }`}
              >
                {tc.statusOk}
              </span>
            </div>
          </div>

          {/* Direct links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://github.com/Nol3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-white/15 text-slate-300 hover:text-white rounded-lg text-sm transition-all duration-200"
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/alejandro-cardenas-parejo/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-white/15 text-slate-300 hover:text-white rounded-lg text-sm transition-all duration-200"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <a
              href="mailto:alejandrocp.dev@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-white/15 text-slate-300 hover:text-white rounded-lg text-sm transition-all duration-200"
            >
              <Mail size={15} /> Email
            </a>
            <a
              href={CV_URL}
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 hover:border-cyan-400/40 text-cyan-300 hover:text-cyan-200 rounded-lg text-sm font-medium transition-all duration-200"
            >
              <Download size={15} /> CV {lang === 'es' ? 'ES' : 'EN'}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Terminal;
