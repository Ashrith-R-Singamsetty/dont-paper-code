import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

interface ExprPreset {
  id: string;
  label: string;
  steps: { expr: string; note: string }[];
}

const EXPR_PRESETS: ExprPreset[] = [
  {
    id: 'mul-first',
    label: '2 + 3 × 4',
    steps: [
      { expr: '2 + 3 × 4', note: 'Start: Multiply (×) has higher priority than Add (+).' },
      { expr: '2 + [3 × 4]  →  2 + 12', note: 'Evaluate 3 × 4 = 12 FIRST before touching 2 + ...' },
      { expr: '[2 + 12]  →  14', note: 'Final Answer: 14! (NOT 20 — multiplication beat addition.)' },
    ],
  },
  {
    id: 'parens-win',
    label: '(2 + 3) × 4',
    steps: [
      { expr: '(2 + 3) × 4', note: 'Start: Parentheses (...) ALWAYS have top priority!' },
      { expr: '[2 + 3] × 4  →  5 × 4', note: 'Inside parentheses collapses first: 2 + 3 = 5.' },
      { expr: '[5 × 4]  →  20', note: 'Final Answer: 20! Same numbers, completely different result.' },
    ],
  },
  {
    id: 'mixed',
    label: '20 − 12 ÷ 3 + 1',
    steps: [
      { expr: '20 − 12 ÷ 3 + 1', note: 'Start: Division (÷) runs before Subtract (−) and Add (+).' },
      { expr: '20 − [12 ÷ 3] + 1  →  20 − 4 + 1', note: 'Collapse 12 ÷ 3 = 4 first.' },
      { expr: '[20 − 4] + 1  →  16 + 1', note: 'Same priority (− and +) runs strictly Left → Right: 20 − 4 = 16.' },
      { expr: '[16 + 1]  →  17', note: 'Final Answer: 17!' },
    ],
  },
];

export const OperatorsPlayground: React.FC = () => {
  const [tab, setTab] = useState<'modulo' | 'precedence'>('modulo');

  // Modulo clock state
  const [steps, setSteps] = useState<number>(13);
  const [ringSize, setRingSize] = useState<number>(5);

  // Precedence & Type coercion state
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [collapseStep, setCollapseStep] = useState<number>(0);
  const [valueMode, setValueMode] = useState<'number' | 'text'>('number');

  const fullLaps = Math.floor(steps / ringSize);
  const remainder = steps % ringSize;

  const activePreset = EXPR_PRESETS[presetIdx];
  const currentExprStep = activePreset.steps[Math.min(collapseStep, activePreset.steps.length - 1)];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Mode Switcher */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
        <div
          style={{
            display: 'inline-flex',
            padding: '3px',
            borderRadius: '8px',
            background: 'rgb(var(--surface-alt))',
            border: '1px solid rgb(var(--ink) / 0.1)',
          }}
        >
          <button
            type="button"
            onClick={() => setTab('modulo')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'modulo' ? 700 : 500,
              background: tab === 'modulo' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'modulo' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'modulo' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Modulo Wrap-Around Clock
          </button>
          <button
            type="button"
            onClick={() => setTab('precedence')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'precedence' ? 700 : 500,
              background: tab === 'precedence' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'precedence' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'precedence' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Precedence &amp; Type Shapes
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setSteps(13);
            setRingSize(5);
            setPresetIdx(0);
            setCollapseStep(0);
            setValueMode('number');
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'modulo' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', alignItems: 'center' }}>
          {/* Left: Interactive SVG Ring */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '1rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <svg viewBox="0 0 240 220" style={{ width: '100%', maxWidth: '240px', display: 'block' }}>
              {/* Ring track */}
              <circle cx="120" cy="110" r="74" fill="none" stroke="rgb(var(--ink) / 0.16)" strokeWidth="3" strokeDasharray="5 4" />

              {/* Center label */}
              <text x="120" y="104" textAnchor="middle" fontSize="11" fill="rgb(var(--mute))" fontWeight="700">
                {steps} mod {ringSize}
              </text>
              <text x="120" y="128" textAnchor="middle" fontSize="24" fill="rgb(var(--done-stroke))" fontWeight="800">
                = {remainder}
              </text>

              {/* Ring slots 0 .. ringSize-1 */}
              {Array.from({ length: ringSize }, (_, idx) => {
                const angle = (idx / ringSize) * Math.PI * 2 - Math.PI / 2;
                const x = 120 + Math.cos(angle) * 74;
                const y = 110 + Math.sin(angle) * 74;
                const isLanding = idx === remainder;
                return (
                  <g key={idx}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isLanding ? 21 : 16}
                      fill={isLanding ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))'}
                      stroke={isLanding ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.25)'}
                      strokeWidth={isLanding ? 2.6 : 1.5}
                    />
                    <text
                      x={x}
                      y={y + 5}
                      textAnchor="middle"
                      fontSize={isLanding ? '15' : '12.5'}
                      fontWeight="800"
                      fill={isLanding ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink))'}
                    >
                      {idx}
                    </text>
                  </g>
                );
              })}
            </svg>
            <span style={{ fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
              Walking <strong>{steps}</strong> clockwise ticks lands on slot <strong>#{remainder}</strong>
            </span>
          </div>

          {/* Right: Sliders & Division Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="sketch-border-soft" style={{ padding: '0.9rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Total Steps Taken:</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '16px', fontWeight: 800, color: 'rgb(var(--accent))' }}>
                  {steps}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="scrubber"
              />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.2rem' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Clock Ring Size (Divisor):</span>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  {[2, 4, 5, 6, 8].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setRingSize(sz)}
                      className="ui-chip"
                      style={{
                        padding: '0.24rem 0.55rem',
                        fontWeight: ringSize === sz ? 800 : 500,
                        borderColor: ringSize === sz ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                        background: ringSize === sz ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                        color: ringSize === sz ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
              <div className="sketch-border-soft" style={{ padding: '0.75rem', background: 'rgb(var(--surface))', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>
                  FLOOR DIVISION (FULL LAPS)
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: 800, color: 'rgb(var(--accent2))', marginTop: '0.2rem' }}>
                  {fullLaps}
                </div>
                <div style={{ fontSize: '11px', color: 'rgb(var(--sketch))' }}>
                  {fullLaps} × {ringSize} = {fullLaps * ringSize} steps
                </div>
              </div>

              <div
                className="sketch-border-soft"
                style={{
                  padding: '0.75rem',
                  background: 'rgb(var(--done-bg))',
                  borderColor: 'rgb(var(--done-stroke))',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--done-stroke))', fontWeight: 700 }}>
                  MODULO (REMAINDER)
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: 800, color: 'rgb(var(--done-stroke))', marginTop: '0.2rem' }}>
                  {remainder}
                </div>
                <div style={{ fontSize: '11px', color: 'rgb(var(--sketch))' }}>
                  {ringSize === 2 ? (remainder === 0 ? 'Even number!' : 'Odd number!') : `Extra steps past lap`}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
          {/* Precedence Step Collapse */}
          <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {EXPR_PRESETS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPresetIdx(idx);
                      setCollapseStep(0);
                    }}
                    className="ui-chip"
                    style={{
                      padding: '0.32rem 0.72rem',
                      fontWeight: 700,
                      borderColor: presetIdx === idx ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                      background: presetIdx === idx ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                      color: presetIdx === idx ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  setCollapseStep((s) => (s >= activePreset.steps.length - 1 ? 0 : s + 1))
                }
                className="cc-btn-solid"
                style={{ padding: '0.38rem 0.85rem', fontSize: '12px' }}
              >
                {collapseStep >= activePreset.steps.length - 1 ? 'Restart Expression' : 'Collapse Next Priority'}
                <ArrowRight size={13} />
              </button>
            </div>

            <div
              style={{
                padding: '0.9rem 1rem',
                borderRadius: '9px',
                background: 'rgb(var(--surface))',
                border: '2px solid rgb(var(--accent) / 0.45)',
                fontFamily: 'var(--font-mono)',
                fontSize: '18px',
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              {currentExprStep.expr}
            </div>
            <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
              Step {collapseStep + 1} / {activePreset.steps.length}: {currentExprStep.note}
            </div>
          </div>

          {/* Type Shape Coercion Comparison */}
          <div className="sketch-border-soft" style={{ padding: '0.95rem 1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700 }}>
                <Sparkles size={13} style={{ display: 'inline', marginRight: '5px', color: 'rgb(var(--accent2))' }} />
                Same "+" Symbol, Different Data Shapes:
              </span>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => setValueMode('number')}
                  className="ui-chip"
                  style={{
                    padding: '0.28rem 0.65rem',
                    fontWeight: 700,
                    borderColor: valueMode === 'number' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                    background: valueMode === 'number' ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                  }}
                >
                  Numbers (Math Add)
                </button>
                <button
                  type="button"
                  onClick={() => setValueMode('text')}
                  className="ui-chip"
                  style={{
                    padding: '0.28rem 0.65rem',
                    fontWeight: 700,
                    borderColor: valueMode === 'text' ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.14)',
                    background: valueMode === 'text' ? 'rgb(var(--read-bg))' : 'rgb(var(--surface))',
                  }}
                >
                  Text Tiles (Glue Together)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', padding: '0.45rem 0' }}>
              <span
                className="ui-chip"
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '15px',
                  fontWeight: 800,
                  borderColor: valueMode === 'number' ? 'rgb(var(--accent))' : 'rgb(var(--accent2))',
                  background: valueMode === 'number' ? 'rgb(var(--active-bg))' : 'rgb(var(--read-bg))',
                }}
              >
                {valueMode === 'number' ? '5 (Number)' : '"5" (Text)'}
              </span>
              <span style={{ fontWeight: 800, fontSize: '18px' }}>+</span>
              <span
                className="ui-chip"
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '15px',
                  fontWeight: 800,
                  borderColor: valueMode === 'number' ? 'rgb(var(--accent))' : 'rgb(var(--accent2))',
                  background: valueMode === 'number' ? 'rgb(var(--active-bg))' : 'rgb(var(--read-bg))',
                }}
              >
                {valueMode === 'number' ? '3 (Number)' : '"3" (Text)'}
              </span>
              <span style={{ fontWeight: 800, fontSize: '18px' }}>=</span>
              <span
                className="ui-chip"
                style={{
                  padding: '0.45rem 0.95rem',
                  fontSize: '16px',
                  fontWeight: 800,
                  borderColor: 'rgb(var(--done-stroke))',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                }}
              >
                {valueMode === 'number' ? '8' : '"53"'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
