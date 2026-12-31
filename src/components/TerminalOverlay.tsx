import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';

type Line = { prompt?: boolean; text: string };

export const TerminalOverlay: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<Line[]>([
    { text: 'Portfolio terminal — type "help" for available commands.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const runCommand = (command: string) => {
    const value = command.trim().toLowerCase();
    if (value === 'clear') {
      setLines([]);
      return;
    }
    if (value === 'exit') {
      setOpen(false);
      return;
    }

    const responses: Record<string, string> = {
      help: 'Available commands: help, about, skills, projects, contact, clear, exit',
      about: 'Tanushree Shirke — Computer Engineering student, developer and technology explorer.',
      skills: 'Python, C++, JavaScript, React.js, HTML, CSS, SQL, OpenCV, Machine Learning fundamentals and Arduino.',
      projects: '01 OdinEye — live and GitHub. 02 Whisk & Frost — live and GitHub. 03 Visual Similar Product Finder — in progress.',
      contact: 'Email: tanu.shirke06@gmail.com | GitHub: github.com/Tanushirke-oss',
    };
    setLines((current) => [
      ...current,
      { prompt: true, text: command },
      { text: value === '' ? 'Enter a command.' : responses[value] ?? `Command not found: ${command}. Type "help" for available commands.` },
    ]);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed right-5 bottom-20 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 border border-gold-line/70 bg-obsidian/92 text-gold-soft shadow-lg backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.16em] hover:border-gold"
        aria-label="Open portfolio terminal"
      >
        <Terminal className="w-4 h-4" />
        <span className="hidden sm:inline">Terminal</span>
        <span className="hidden md:inline text-ivory-dim">Ctrl K</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            className="fixed z-[70] right-3 left-3 bottom-3 sm:right-6 sm:left-auto sm:bottom-6 w-auto sm:w-[440px] border border-gold-line/80 bg-[#0b0a08]/98 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio terminal"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gold-line/60">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-soft">Portfolio Terminal</span>
              <button type="button" onClick={() => setOpen(false)} className="p-1 text-ivory-dim hover:text-gold" aria-label="Close terminal">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-64 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed text-ivory-muted" onClick={() => inputRef.current?.focus()}>
              {lines.map((line, index) => (
                <div key={index} className={line.prompt ? 'mt-2 text-gold-soft' : 'text-ivory-muted'}>
                  {line.prompt && <span className="mr-2 text-gold">tanushree@portfolio:~$</span>}
                  {line.text}
                </div>
              ))}
              <form
                className="mt-2 flex items-center"
                onSubmit={(event) => {
                  event.preventDefault();
                  runCommand(input);
                  setInput('');
                }}
              >
                <label htmlFor="terminal-input" className="mr-2 text-gold">tanushree@portfolio:~$</label>
                <input
                  ref={inputRef}
                  id="terminal-input"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  className="min-w-0 flex-1 border-0 bg-transparent p-0 text-ivory outline-none"
                  autoComplete="off"
                  aria-label="Terminal command"
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
