import React, { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';

type ModeId = 'custom' | 'signature';
type FlavourId = 'vanilla' | 'chocolate' | 'redvelvet' | 'pistachio';
type SizeId = 'small' | 'medium' | 'large';
type FrostingId = 'buttercream' | 'ganache' | 'creamcheese';
type ToppingId = 'berries' | 'goldleaf' | 'sprinkles';

const FLAVOURS: { id: FlavourId; label: string; fill: string; shade: string; add: number }[] = [
  { id: 'vanilla', label: 'Vanilla', fill: '#E7CFA1', shade: '#C9AE7A', add: 0 },
  { id: 'chocolate', label: 'Chocolate', fill: '#5B3725', shade: '#3E2316', add: 150 },
  { id: 'redvelvet', label: 'Red Velvet', fill: '#8F2D22', shade: '#681D15', add: 200 },
  { id: 'pistachio', label: 'Pistachio', fill: '#7C8E60', shade: '#5A6943', add: 220 },
];

const SIZES: { id: SizeId; label: string; widthScale: number; add: number }[] = [
  { id: 'small', label: '6 in', widthScale: 0.85, add: 0 },
  { id: 'medium', label: '8 in', widthScale: 1, add: 300 },
  { id: 'large', label: '10 in', widthScale: 1.13, add: 550 },
];

const FROSTINGS: { id: FrostingId; label: string; stroke: string; add: number }[] = [
  { id: 'buttercream', label: 'Buttercream', stroke: '#F9F1E2', add: 0 },
  { id: 'ganache', label: 'Dark Ganache', stroke: '#3B2217', add: 180 },
  { id: 'creamcheese', label: 'Cream Cheese', stroke: '#EFE4D0', add: 140 },
];

const TOPPINGS: { id: ToppingId; label: string; add: number }[] = [
  { id: 'berries', label: 'Berries', add: 120 },
  { id: 'goldleaf', label: 'Gold Leaf', add: 160 },
  { id: 'sprinkles', label: 'Choco Curls', add: 100 },
];

const SIGNATURE_EXAMPLES = [
  {
    name: 'Belgian Truffle',
    note: 'Rich cocoa layers finished with dark ganache glaze.',
    fill: '#5B3725',
    frost: '#3B2217',
  },
  {
    name: 'Rose & Pistachio',
    note: 'Nutty green sponge paired with light cream cheese frosting.',
    fill: '#7C8E60',
    frost: '#F9F1E2',
  },
  {
    name: 'Royal Red Velvet',
    note: 'Crimson crumb layered softly with vanilla buttercream.',
    fill: '#8F2D22',
    frost: '#EFE4D0',
  },
];

export const WhiskFrostShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<ModeId>('custom');
  const [flavour, setFlavour] = useState<FlavourId>('redvelvet');
  const [size, setSize] = useState<SizeId>('medium');
  const [tiers, setTiers] = useState<1 | 2 | 3>(2);
  const [frosting, setFrosting] = useState<FrostingId>('buttercream');
  const [selectedToppings, setSelectedToppings] = useState<ToppingId[]>(['berries', 'goldleaf']);

  const toggleTopping = (id: ToppingId) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeFlavour = FLAVOURS.find((f) => f.id === flavour) ?? FLAVOURS[0];
  const activeSize = SIZES.find((s) => s.id === size) ?? SIZES[1];
  const activeFrosting = FROSTINGS.find((f) => f.id === frosting) ?? FROSTINGS[0];

  const toppingsCost = selectedToppings.reduce(
    (sum, id) => sum + (TOPPINGS.find((t) => t.id === id)?.add ?? 0),
    0
  );
  const illustrativeTotal =
    850 + activeFlavour.add + activeSize.add + (tiers - 1) * 650 + activeFrosting.add + toppingsCost;

  const baseY = 206;
  const cx = 160;
  const baseW = 150 * activeSize.widthScale;
  const tierConfigs = [
    { w: baseW, h: 48, y: baseY - 48 },
    { w: baseW * 0.74, h: 42, y: baseY - 48 - 42 },
    { w: baseW * 0.5, h: 36, y: baseY - 48 - 42 - 36 },
  ].slice(0, tiers);
  const topTier = tierConfigs[tierConfigs.length - 1];

  const buildDripPath = (x: number, y: number, w: number) => {
    const segs = 6;
    const step = w / segs;
    let d = `M ${x} ${y + 9}`;
    for (let i = 0; i < segs; i++) {
      const sx = x + i * step;
      d += ` Q ${sx + step / 2} ${y + (i % 2 === 0 ? 17 : 11)} ${sx + step} ${y + 9}`;
    }
    return d;
  };

  return (
    <div className="temple-frame border border-brass bg-sand-light p-5 sm:p-8 text-kajal folio-shadow">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-brass-line">
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor font-medium">
            Illustrative Concept Studio · Not an App Screenshot
          </p>
          <p className="text-[13px] text-clay mt-0.5">
            Try switching between custom creation and ready-made signature cakes.
          </p>
        </div>

        {/* Interactive mode toggle */}
        <div className="flex items-center gap-1 p-1 border border-brass-line bg-sand">
          <button
            type="button"
            onClick={() => setMode('custom')}
            className={`px-3.5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap ${
              mode === 'custom'
                ? 'bg-sindoor text-ivory'
                : 'text-kajal-soft hover:text-sindoor'
            }`}
          >
            Custom Cake Builder
          </button>
          <button
            type="button"
            onClick={() => setMode('signature')}
            className={`px-3.5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap ${
              mode === 'signature'
                ? 'bg-sindoor text-ivory'
                : 'text-kajal-soft hover:text-sindoor'
            }`}
          >
            Signature Cakes
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'custom' ? (
          <motion.div
            key="custom"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left: Live illustrative SVG Cake Preview */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full aspect-[4/3] max-w-[340px] border border-brass-line bg-sand yantra-grid-light flex items-center justify-center p-4">
                <svg
                  viewBox="0 0 320 245"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Illustrative ${tiers}-tier ${activeFlavour.label} cake diagram`}
                >
                  {/* Warm decorative plate halo */}
                  <ellipse cx={cx} cy="216" rx="112" ry="12" fill="#C8AA7A" fillOpacity="0.32" />
                  {/* Brass pedestal stand */}
                  <path d="M52 212H268" stroke="#9D6F22" strokeWidth="1.8" />
                  <path d="M126 212L138 228H182L194 212" fill="#E5D2B1" stroke="#9D6F22" strokeWidth="1.2" />
                  <line x1="92" y1="230" x2="228" y2="230" stroke="#9D6F22" strokeWidth="1.5" />

                  {tierConfigs.map((tier, idx) => {
                    const x = cx - tier.w / 2;
                    return (
                      <motion.g
                        key={`${tiers}-${idx}`}
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
                        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, delay: idx * 0.05, type: 'spring', stiffness: 260, damping: 22 }}
                      >
                        <rect
                          x={x}
                          y={tier.y}
                          width={tier.w}
                          height={tier.h}
                          fill={activeFlavour.fill}
                          stroke="#24150E"
                          strokeOpacity="0.28"
                          strokeWidth="1"
                        />
                        <rect
                          x={x}
                          y={tier.y + tier.h * 0.56}
                          width={tier.w}
                          height={tier.h * 0.44}
                          fill={activeFlavour.shade}
                          fillOpacity="0.45"
                        />
                        <line
                          x1={x + 1}
                          y1={tier.y + tier.h * 0.5}
                          x2={x + tier.w - 1}
                          y2={tier.y + tier.h * 0.5}
                          stroke={activeFrosting.stroke}
                          strokeOpacity="0.85"
                          strokeWidth="2"
                        />
                        <path
                          d={buildDripPath(x, tier.y, tier.w)}
                          fill={activeFrosting.stroke}
                          stroke="#24150E"
                          strokeOpacity="0.16"
                          strokeWidth="0.6"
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

                  {selectedToppings.includes('berries') && (
                    <g>
                      <circle cx={cx - 14} cy={topTier.y - 4} r="5.5" fill="#A83226" stroke="#24150E" strokeOpacity="0.3" />
                      <circle cx={cx} cy={topTier.y - 8} r="6" fill="#6E2017" stroke="#24150E" strokeOpacity="0.3" />
                      <circle cx={cx + 14} cy={topTier.y - 4} r="5.5" fill="#A83226" stroke="#24150E" strokeOpacity="0.3" />
                    </g>
                  )}

                  {selectedToppings.includes('goldleaf') && (
                    <g fill="#DCA948" stroke="#9D6F22" strokeWidth="0.5">
                      <polygon points={`${cx - topTier.w * 0.34},${topTier.y + 18} ${cx - topTier.w * 0.25},${topTier.y + 13} ${cx - topTier.w * 0.22},${topTier.y + 24}`} />
                      <polygon points={`${cx + topTier.w * 0.24},${topTier.y + 22} ${cx + topTier.w * 0.35},${topTier.y + 16} ${cx + topTier.w * 0.3},${topTier.y + 28}`} />
                    </g>
                  )}

                  {selectedToppings.includes('sprinkles') && (
                    <g stroke="#24150E" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7">
                      <line x1={cx - 22} y1={topTier.y - 12} x2={cx - 16} y2={topTier.y - 8} />
                      <line x1={cx - 6} y1={topTier.y - 17} x2={cx - 1} y2={topTier.y - 14} />
                      <line x1={cx + 9} y1={topTier.y - 15} x2={cx + 14} y2={topTier.y - 10} />
                      <line x1={cx + 22} y1={topTier.y - 9} x2={cx + 27} y2={topTier.y - 13} />
                    </g>
                  )}
                </svg>
              </div>

              <div className="mt-4 w-full max-w-[340px] flex items-baseline justify-between gap-4 border-t border-brass pt-3.5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor font-medium">
                    Sample Dynamic Price
                  </p>
                  <p className="text-[12px] text-clay mt-0.5">
                    {tiers} {tiers === 1 ? 'tier' : 'tiers'} · {activeSize.label} · {activeFlavour.label}
                  </p>
                </div>
                <motion.p
                  key={illustrativeTotal}
                  initial={prefersReducedMotion ? undefined : { scale: 1.08, color: '#8F2D22' }}
                  animate={prefersReducedMotion ? undefined : { scale: 1, color: '#24150E' }}
                  transition={{ duration: 0.28 }}
                  className="font-serif text-[32px] leading-none font-semibold tabular-nums"
                >
                  ₹{illustrativeTotal.toLocaleString('en-IN')}
                </motion.p>
              </div>
              <p className="mt-1.5 text-[11px] text-clay-muted max-w-[340px] w-full">
                Illustrative estimate showing live pricing response — see actual pricing in the live app.
              </p>
            </div>

            {/* Right: Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor mb-2">
                  01 · Flavour
                </p>
                <div className="flex flex-wrap gap-2">
                  {FLAVOURS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFlavour(item.id)}
                      aria-pressed={flavour === item.id}
                      className={`min-h-[40px] px-3.5 py-2 border text-[13px] transition-colors flex items-center gap-2 ${
                        flavour === item.id
                          ? 'border-kajal bg-kajal text-ivory font-medium'
                          : 'border-brass-line bg-sand text-kajal-soft hover:border-sindoor'
                      }`}
                    >
                      <span
                        className="w-3 h-3 border border-kajal/30 shrink-0"
                        style={{ backgroundColor: item.fill }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor mb-2">
                    02 · Size
                  </p>
                  <div className="flex gap-2">
                    {SIZES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSize(item.id)}
                        aria-pressed={size === item.id}
                        className={`flex-1 min-h-[40px] px-3 py-2 border text-[13px] tabular-nums transition-colors ${
                          size === item.id
                            ? 'border-kajal bg-kajal text-ivory font-medium'
                            : 'border-brass-line bg-sand text-kajal-soft hover:border-sindoor'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor mb-2">
                    03 · Tiers
                  </p>
                  <div className="flex gap-2">
                    {([1, 2, 3] as const).map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setTiers(count)}
                        aria-pressed={tiers === count}
                        className={`flex-1 min-h-[40px] px-3 py-2 border text-[13px] tabular-nums transition-colors ${
                          tiers === count
                            ? 'border-kajal bg-kajal text-ivory font-medium'
                            : 'border-brass-line bg-sand text-kajal-soft hover:border-sindoor'
                        }`}
                      >
                        {count} {count === 1 ? 'Tier' : 'Tiers'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor mb-2">
                  04 · Frosting
                </p>
                <div className="flex flex-wrap gap-2">
                  {FROSTINGS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFrosting(item.id)}
                      aria-pressed={frosting === item.id}
                      className={`min-h-[40px] px-3.5 py-2 border text-[13px] transition-colors ${
                        frosting === item.id
                          ? 'border-kajal bg-kajal text-ivory font-medium'
                          : 'border-brass-line bg-sand text-kajal-soft hover:border-sindoor'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor mb-2">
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
                        className={`min-h-[40px] px-3.5 py-2 border text-[13px] transition-colors ${
                          active
                            ? 'border-sindoor bg-sindoor text-ivory font-medium'
                            : 'border-brass-line bg-sand text-kajal-soft hover:border-sindoor'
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
          </motion.div>
        ) : (
          <motion.div
            key="signature"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {SIGNATURE_EXAMPLES.map((cake) => (
              <div key={cake.name} className="border border-brass-line bg-sand p-5 flex flex-col items-center text-center">
                <svg viewBox="0 0 120 90" className="w-28 h-auto mb-3" aria-hidden="true">
                  <line x1="16" y1="78" x2="104" y2="78" stroke="#9D6F22" strokeWidth="1.5" />
                  <rect x="28" y="42" width="64" height="35" fill={cake.fill} stroke="#24150E" strokeOpacity="0.25" />
                  <rect x="28" y="39" width="64" height="9" fill={cake.frost} stroke="#24150E" strokeOpacity="0.18" />
                </svg>
                <h4 className="font-serif text-[21px] font-semibold text-kajal">{cake.name}</h4>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-clay">{cake.note}</p>
              </div>
            ))}
            <div className="md:col-span-3 pt-4 border-t border-brass-line flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13.5px] text-clay">
                Ready-made options are available too — switch back to the Custom Cake Builder to design one from scratch.
              </p>
              <button
                type="button"
                onClick={() => setMode('custom')}
                className="min-h-[40px] px-4 py-2 border border-sindoor text-sindoor text-[12px] font-medium uppercase tracking-[0.12em] hover:bg-sindoor hover:text-ivory transition-colors"
              >
                Open Custom Builder
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
