import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type FlavourId = 'vanilla' | 'chocolate' | 'redvelvet' | 'pistachio';
type SizeId = 'small' | 'medium' | 'large';
type FrostingId = 'buttercream' | 'ganache' | 'creamcheese';
type ToppingId = 'berries' | 'goldleaf' | 'sprinkles';

const FLAVOURS: { id: FlavourId; label: string; fill: string; shade: string; add: number }[] = [
  { id: 'vanilla', label: 'Vanilla', fill: '#D9C398', shade: '#BCA274', add: 0 },
  { id: 'chocolate', label: 'Chocolate', fill: '#4A3123', shade: '#332016', add: 150 },
  { id: 'redvelvet', label: 'Red Velvet', fill: '#6E2D2A', shade: '#4D1D1B', add: 200 },
  { id: 'pistachio', label: 'Pistachio', fill: '#7D8B64', shade: '#5C6847', add: 220 },
];

const SIZES: { id: SizeId; label: string; widthScale: number; add: number }[] = [
  { id: 'small', label: '6 in', widthScale: 0.86, add: 0 },
  { id: 'medium', label: '8 in', widthScale: 1, add: 300 },
  { id: 'large', label: '10 in', widthScale: 1.12, add: 550 },
];

const FROSTINGS: { id: FrostingId; label: string; stroke: string; add: number }[] = [
  { id: 'buttercream', label: 'Buttercream', stroke: '#EFE4CE', add: 0 },
  { id: 'ganache', label: 'Ganache', stroke: '#6B4230', add: 180 },
  { id: 'creamcheese', label: 'Cream Cheese', stroke: '#E4D8C1', add: 140 },
];

const TOPPINGS: { id: ToppingId; label: string; add: number }[] = [
  { id: 'berries', label: 'Berries', add: 120 },
  { id: 'goldleaf', label: 'Bronze Leaf', add: 160 },
  { id: 'sprinkles', label: 'Choco Curls', add: 100 },
];

export const WhiskFrostShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [flavour, setFlavour] = useState<FlavourId>('chocolate');
  const [size, setSize] = useState<SizeId>('medium');
  const [tiers, setTiers] = useState<1 | 2 | 3>(2);
  const [frosting, setFrosting] = useState<FrostingId>('buttercream');
  const [selectedToppings, setSelectedToppings] = useState<ToppingId[]>(['berries']);

  const toggleTopping = (id: ToppingId) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeFlavour = FLAVOURS.find((f) => f.id === flavour) ?? FLAVOURS[0];
  const activeSize = SIZES.find((s) => s.id === size) ?? SIZES[1];
  const activeFrosting = FROSTINGS.find((f) => f.id === frosting) ?? FROSTINGS[0];

  const toppingsCost = selectedToppings.reduce((sum, id) => {
    const found = TOPPINGS.find((t) => t.id === id);
    return sum + (found?.add ?? 0);
  }, 0);

  // Illustrative price demonstration reflecting how selections change price dynamically
  const basePrice = 850;
  const tierCost = (tiers - 1) * 650;
  const illustrativeTotal =
    basePrice + activeFlavour.add + activeSize.add + tierCost + activeFrosting.add + toppingsCost;

  // Dynamic tier geometry for the illustrative SVG cake diagram
  const baseY = 212;
  const cx = 160;
  const baseW = 148 * activeSize.widthScale;
  const tierConfigs = [
    { w: baseW, h: 48, y: baseY - 48 },
    { w: baseW * 0.74, h: 42, y: baseY - 48 - 42 },
    { w: baseW * 0.5, h: 36, y: baseY - 48 - 42 - 36 },
  ].slice(0, tiers);

  const topTier = tierConfigs[tierConfigs.length - 1];

  const buildDripPath = (x: number, y: number, w: number) => {
    const segments = 6;
    const step = w / segments;
    let d = `M ${x} ${y + 9}`;
    for (let i = 0; i < segments; i++) {
      const sx = x + i * step;
      const mid = sx + step / 2;
      const depth = i % 2 === 0 ? 15 : 10;
      d += ` Q ${mid} ${y + depth} ${sx + step} ${y + 9}`;
    }
    return d;
  };

  return (
    <div className="chola-frame border border-bronze/65 bg-charcoal-deep/85 p-5 sm:p-8">
      {/* Header strip noting illustrative nature clearly */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-bronze-line/70">
        <p className="font-mono text-[11px] tracking-[0.14em] text-parchment">
          Design Your Custom Cake · Interactive Concept Diagram
        </p>
        <p className="font-mono text-[10px] tracking-[0.1em] text-ivory-dim">
          Illustrative diagram — not an app screenshot
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Live illustrative SVG Cake Preview */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full aspect-[4/3] max-w-[340px] border border-bronze-line/65 bg-walnut/45 coordinate-grid flex flex-col items-center justify-center relative p-4">
            <svg
              viewBox="0 0 320 245"
              className="w-full h-auto"
              role="img"
              aria-label={`Illustrative ${tiers}-tier ${activeFlavour.label} cake diagram with ${activeFrosting.label} frosting`}
            >
              {/* Subtle cake stand plinth */}
              <path d="M46 218H274" stroke="#A47B4B" strokeOpacity="0.65" strokeWidth="1.2" />
              <path d="M126 218L138 232H182L194 218" stroke="#A47B4B" strokeOpacity="0.55" strokeWidth="1" fill="#2A2119" />
              <line x1="92" y1="234" x2="228" y2="234" stroke="#7E5E38" strokeWidth="1" />

              {/* Tiers rendered bottom-up */}
              {tierConfigs.map((tier, idx) => {
                const x = cx - tier.w / 2;
                return (
                  <motion.g
                    key={idx}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Sponge body */}
                    <rect
                      x={x}
                      y={tier.y}
                      width={tier.w}
                      height={tier.h}
                      fill={activeFlavour.fill}
                      stroke="#A47B4B"
                      strokeOpacity="0.85"
                      strokeWidth="1"
                    />
                    {/* Internal sponge shadow band */}
                    <rect
                      x={x}
                      y={tier.y + tier.h * 0.56}
                      width={tier.w}
                      height={tier.h * 0.44}
                      fill={activeFlavour.shade}
                      fillOpacity="0.5"
                    />
                    {/* Filling line */}
                    <line
                      x1={x + 1}
                      y1={tier.y + tier.h * 0.52}
                      x2={x + tier.w - 1}
                      y2={tier.y + tier.h * 0.52}
                      stroke={activeFrosting.stroke}
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                    {/* Top frosting layer */}
                    <path
                      d={buildDripPath(x, tier.y, tier.w)}
                      fill={activeFrosting.stroke}
                      fillOpacity="0.95"
                      stroke={activeFrosting.stroke}
                      strokeWidth="1"
                    />
                    <rect
                      x={x}
                      y={tier.y}
                      width={tier.w}
                      height="9"
                      fill={activeFrosting.stroke}
                    />
                  </motion.g>
                );
              })}

              {/* Optional toppings on the top tier */}
              {selectedToppings.includes('berries') && (
                <g>
                  <circle cx={cx - 14} cy={topTier.y - 4} r="5" fill="#8C3330" stroke="#D6C4A1" strokeWidth="0.6" />
                  <circle cx={cx} cy={topTier.y - 7} r="5.5" fill="#6B2624" stroke="#D6C4A1" strokeWidth="0.6" />
                  <circle cx={cx + 14} cy={topTier.y - 4} r="5" fill="#8C3330" stroke="#D6C4A1" strokeWidth="0.6" />
                </g>
              )}

              {selectedToppings.includes('goldleaf') && (
                <g fill="#D6B57A" fillOpacity="0.9">
                  <polygon points={`${cx - topTier.w * 0.34},${topTier.y + 18} ${cx - topTier.w * 0.25},${topTier.y + 14} ${cx - topTier.w * 0.22},${topTier.y + 23}`} />
                  <polygon points={`${cx + topTier.w * 0.24},${topTier.y + 22} ${cx + topTier.w * 0.35},${topTier.y + 17} ${cx + topTier.w * 0.3},${topTier.y + 28}`} />
                </g>
              )}

              {selectedToppings.includes('sprinkles') && (
                <g stroke="#E8DDC6" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85">
                  <line x1={cx - 22} y1={topTier.y - 12} x2={cx - 17} y2={topTier.y - 8} />
                  <line x1={cx - 6} y1={topTier.y - 16} x2={cx - 1} y2={topTier.y - 13} />
                  <line x1={cx + 9} y1={topTier.y - 14} x2={cx + 14} y2={topTier.y - 10} />
                  <line x1={cx + 22} y1={topTier.y - 9} x2={cx + 26} y2={topTier.y - 13} />
                </g>
              )}
            </svg>
          </div>

          {/* Dynamic illustrative price bar */}
          <div className="mt-4 w-full max-w-[340px] flex items-baseline justify-between gap-4 border-t border-bronze-line/70 pt-3.5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone">
                Sample Estimate
              </p>
              <p className="text-[12px] text-ivory-dim mt-0.5">
                {tiers} {tiers === 1 ? 'tier' : 'tiers'} · {activeSize.label} · {activeFlavour.label}
              </p>
            </div>
            <p className="font-serif text-[28px] leading-none text-parchment tabular-nums">
              ₹{illustrativeTotal.toLocaleString('en-IN')}
            </p>
          </div>
          <p className="mt-1.5 text-[11px] text-ivory-dim max-w-[340px] w-full">
            Illustrative price example demonstrating responsive pricing — see live rates in the deployed app.
          </p>
        </div>

        {/* Right: Interactive cake customisation controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Flavour */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone mb-2">
              01 · Flavour
            </p>
            <div className="flex flex-wrap gap-2">
              {FLAVOURS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFlavour(item.id)}
                  aria-pressed={flavour === item.id}
                  className={`min-h-[40px] px-3.5 py-2 border text-[13px] transition-colors duration-200 flex items-center gap-2 ${
                    flavour === item.id
                      ? 'border-parchment bg-bronze text-charcoal-deep font-medium'
                      : 'border-bronze-line bg-walnut/40 text-ivory-muted hover:border-bronze hover:text-ivory'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 border border-charcoal-deep/40 shrink-0"
                    style={{ backgroundColor: item.fill }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size & Tiers row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone mb-2">
                02 · Size
              </p>
              <div className="flex gap-2">
                {SIZES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSize(item.id)}
                    aria-pressed={size === item.id}
                    className={`flex-1 min-h-[40px] px-3 py-2 border text-[13px] tabular-nums transition-colors duration-200 ${
                      size === item.id
                        ? 'border-parchment bg-bronze text-charcoal-deep font-medium'
                        : 'border-bronze-line bg-walnut/40 text-ivory-muted hover:border-bronze hover:text-ivory'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone mb-2">
                03 · Tiers
              </p>
              <div className="flex gap-2">
                {([1, 2, 3] as const).map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setTiers(count)}
                    aria-pressed={tiers === count}
                    className={`flex-1 min-h-[40px] px-3 py-2 border text-[13px] tabular-nums transition-colors duration-200 ${
                      tiers === count
                        ? 'border-parchment bg-bronze text-charcoal-deep font-medium'
                        : 'border-bronze-line bg-walnut/40 text-ivory-muted hover:border-bronze hover:text-ivory'
                    }`}
                  >
                    {count} {count === 1 ? 'Tier' : 'Tiers'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Frosting */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone mb-2">
              04 · Frosting
            </p>
            <div className="flex flex-wrap gap-2">
              {FROSTINGS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFrosting(item.id)}
                  aria-pressed={frosting === item.id}
                  className={`min-h-[40px] px-3.5 py-2 border text-[13px] transition-colors duration-200 ${
                    frosting === item.id
                      ? 'border-parchment bg-bronze text-charcoal-deep font-medium'
                      : 'border-bronze-line bg-walnut/40 text-ivory-muted hover:border-bronze hover:text-ivory'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Toppings (multi-select) */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone mb-2">
              05 · Toppings (toggle multiple)
            </p>
            <div className="flex flex-wrap gap-2">
              {TOPPINGS.map((item) => {
                const active = selectedToppings.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleTopping(item.id)}
                    aria-pressed={active}
                    className={`min-h-[40px] px-3.5 py-2 border text-[13px] transition-colors duration-200 ${
                      active
                        ? 'border-parchment bg-walnut-light text-parchment'
                        : 'border-bronze-line bg-walnut/30 text-ivory-muted hover:border-bronze hover:text-ivory'
                    }`}
                  >
                    {active ? '✓ ' : ''}
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
