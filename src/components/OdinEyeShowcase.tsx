import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Lock, Unlock } from 'lucide-react';

const SAMPLE_TASKS = [
  { id: 't1', label: 'Review lecture notes (15 min)' },
  { id: 't2', label: 'Solve one logic problem' },
  { id: 't3', label: 'Complete focused reading block' },
];

export const OdinEyeShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const eyeBoxRef = useRef<HTMLDivElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [completed, setCompleted] = useState<string[]>(['t1']);
  const [puzzleRevealed, setPuzzleRevealed] = useState(false);

  const toggleTask = (id: string) => {
    setCompleted((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      if (next.length < SAMPLE_TASKS.length) setPuzzleRevealed(false);
      return next;
    });
  };

  const allComplete = completed.length === SAMPLE_TASKS.length;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !eyeBoxRef.current) return;
    const rect = eyeBoxRef.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setPupilOffset({
      x: Math.max(-1, Math.min(1, dx)) * 10,
      y: Math.max(-1, Math.min(1, dy)) * 6,
    });
  };

  return (
    <div
      ref={eyeBoxRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPupilOffset({ x: 0, y: 0 })}
      className="temple-frame temple-frame-gold border border-haldi/65 bg-indigo-deep p-5 sm:p-7 text-ivory yantra-grid"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-indigo-line">
        <span className="font-mono text-[10px] tracking-[0.14em] text-haldi-soft">
          Interactive Concept Preview · OdinEye Quest Flow
        </span>
        <span className="font-mono text-[10px] tracking-[0.1em] text-ivory-dim">
          Not an app screenshot
        </span>
      </div>

      {/* Interactive tracking eye emblem */}
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 280 140"
          className="w-full max-w-[260px] h-auto"
          role="img"
          aria-label="Stylised Odin's Eye emblem with moving iris"
        >
          <circle cx="140" cy="70" r="62" stroke="#DCA948" strokeOpacity="0.22" strokeDasharray="2 6" />
          <path
            d="M32 70C70 22 210 22 248 70C210 118 70 118 32 70Z"
            fill="#152E3C"
            stroke="#E4BD6F"
            strokeWidth="1.4"
          />
          <path
            d="M66 70C92 38 188 38 214 70C188 102 92 102 66 70Z"
            stroke="#C48F2E"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <motion.g
            animate={{ x: pupilOffset.x, y: pupilOffset.y }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          >
            <circle cx="140" cy="70" r="24" fill="#0E202B" stroke="#DCA948" strokeWidth="1.3" />
            <path d="M140 50L155 70L140 90L125 70Z" stroke="#F5EBD6" strokeWidth="1" fill="#8F2D22" fillOpacity="0.35" />
            <circle cx="140" cy="70" r="4.5" fill="#E4BD6F" />
          </motion.g>
          {/* Three rune progress lights */}
          {[0, 1, 2].map((i) => {
            const lit = i < completed.length;
            return (
              <rect
                key={i}
                x={114 + i * 22}
                y={124}
                width="8"
                height="8"
                transform={`rotate(45 ${118 + i * 22} 128)`}
                fill={lit ? '#DCA948' : 'transparent'}
                stroke={lit ? '#F5EBD6' : '#33586C'}
                strokeWidth="1.1"
              />
            );
          })}
        </svg>
      </div>

      {/* Mini task-gated puzzle teaser */}
      <div className="mt-4 pt-4 border-t border-indigo-line space-y-2">
        <p className="font-mono text-[10px] tracking-[0.12em] text-haldi-soft mb-2.5">
          Check all 3 sample tasks to unlock the word puzzle ({completed.length}/3)
        </p>
        {SAMPLE_TASKS.map((task) => {
          const done = completed.includes(task.id);
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleTask(task.id)}
              aria-pressed={done}
              className={`w-full min-h-[42px] px-3.5 py-2 border text-left flex items-center gap-3 text-[13px] transition-colors ${
                done
                  ? 'border-haldi/80 bg-indigo-soft text-ivory'
                  : 'border-indigo-line bg-indigo/40 text-ivory-muted hover:border-haldi/60'
              }`}
            >
              <span
                className={`w-4 h-4 shrink-0 border flex items-center justify-center ${
                  done ? 'border-haldi-bright bg-haldi text-indigo-deep' : 'border-indigo-line'
                }`}
                aria-hidden="true"
              >
                {done && <Check className="w-3 h-3" strokeWidth={2.5} />}
              </span>
              <span className={done ? 'line-through decoration-haldi/70' : ''}>{task.label}</span>
            </button>
          );
        })}
      </div>

      {/* Task-gated puzzle reveal box */}
      <div className="mt-4 border border-haldi/45 bg-indigo/60 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {allComplete ? (
            <Unlock className="w-4 h-4 text-haldi-bright shrink-0" aria-hidden="true" />
          ) : (
            <Lock className="w-4 h-4 text-ivory-dim shrink-0" aria-hidden="true" />
          )}
          <div>
            <p className="font-mono text-[10px] tracking-[0.12em] text-ivory-dim">
              {allComplete ? 'Rune Puzzle Unlocked' : 'Complete tasks to unlock puzzle'}
            </p>
            <p className="font-serif text-[20px] tracking-[0.18em] text-haldi-soft">
              {allComplete ? (puzzleRevealed ? 'WISDOM' : 'W _ S _ O M') : '· · · · · ·'}
            </p>
          </div>
        </div>
        {allComplete && (
          <button
            type="button"
            onClick={() => setPuzzleRevealed((v) => !v)}
            className="min-h-[36px] px-3.5 py-1.5 border border-haldi-bright bg-haldi text-indigo-deep text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-ivory transition-colors"
          >
            {puzzleRevealed ? 'Hide Word' : 'Reveal Word'}
          </button>
        )}
      </div>
    </div>
  );
};
