import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

type Line = { prompt?: boolean; text: string };

interface TerminalOverlayProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export const TerminalOverlay: React.FC<TerminalOverlayProps> = ({
  open,
  onClose,
  onOpen,
}) => {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<Line[]>([
    { text: 'Archive Terminal — type "help" to browse available commands.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) {
          onClose();
        } else {
          onOpen();
        }
      }
      if (event.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, onOpen]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const runCommand = (command: string) => {
    const value = command.trim().toLowerCase();
    if (value === 'clear') {
      setLines([]);
      return;
    }
    if (value === 'exit') {
      onClose();
      return;
    }

    const responses: Record<string, string> = {
      help: 'Commands: help, about, skills, projects, exploring, contact, clear, exit',
      about:
        'Tanushree Shirke — Computer Engineering student at Universal College of Engineering (2024–2028).',
      skills:
        'Languages: Python, C++, SQL, JavaScript | Web: HTML, CSS, React.js | AI & CV: ML fundamentals, Computer Vision, OpenCV | Tools: Arduino, VS Code, Git, GitHub',
      projects:
        '01 OdinEye (Live & GitHub) · 02 Whisk & Frost Custom Cake Builder (Live & GitHub) · 03 Visual Similar Product Finder (In Progress)',
      exploring:
        'Computer Vision, Machine Learning, Software Development and building practical projects.',
      contact:
        'Email: tanu.shirke06@gmail.com | Phone: +91-7350673572 | GitHub: github.com/Tanushirke-oss',
    };

    setLines((current) => [
      ...current,
      { prompt: true, text: command },
      {
        text:
          value === ''
            ? 'Enter a command. Type "help" for available commands.'
            : responses[value] ?? `Command not found: ${command}. Type "help" to list commands.`,
      },
    ]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.22 }}
          className="fixed z-[70] right-3 left-3 bottom-3 sm:right-6 sm:left-auto sm:bottom-6 w-auto sm:w-[460px] border border-bronze/80 bg-charcoal-deep/98 shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-label="Archive terminal"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-bronze-line/75">
            <span className="font-mono text-[11px] tracking-[0.12em] text-parchment">
              Archive Terminal · Ctrl+K
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-ivory-dim hover:text-parchment transition-colors"
              aria-label="Close terminal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div
            className="h-64 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed text-ivory-muted"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line, index) => (
              <div key={index} className={line.prompt ? 'mt-2 text-parchment' : 'text-ivory-muted'}>
                {line.prompt && <span className="mr-2 text-sandstone">archive:~$</span>}
                {line.text}
              </div>
            ))}
            <form
              className="mt-2.5 flex items-center"
              onSubmit={(event) => {
                event.preventDefault();
                runCommand(input);
                setInput('');
              }}
            >
              <label htmlFor="archive-terminal-input" className="mr-2 text-sandstone shrink-0">
                archive:~$
              </label>
              <input
                ref={inputRef}
                id="archive-terminal-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                className="min-w-0 flex-1 border-0 bg-transparent p-0 text-ivory outline-none"
                autoComplete="off"
                aria-label="Terminal command input"
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
