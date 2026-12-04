import React, { useState } from 'react';
import { RotateCcw, Shuffle, Target, Zap } from 'lucide-react';

interface GrowthTier {
  id: string;
  label: string;
  nickname: string;
  color: string;
  badge: string;
  compute: (n: number) => number;
}

const GROWTH_TIERS: GrowthTier[] = [
  {
    id: 'o1',
    label: 'O(1)',
    nickname: 'Direct Jump',
    color: '#16a34a',
    badge: 'Instant',
    compute: () => 1,
  },
  {
    id: 'ologn',
    label: 'O(log N)',
    nickname: 'Repeated Halving',
    color: '#0d9488',
    badge: 'Blazing',
    compute: (n) => Math.max(1, Math.ceil(Math.log2(n))),
  },
  {
    id: 'on',
    label: 'O(N)',
    nickname: 'Single Pass Scan',
    color: '#2563eb',
    badge: 'Steady',
    compute: (n) => n,
  },
  {
    id: 'onlogn',
    label: 'O(N log N)',
    nickname: 'Smart Divide & Sort',
    color: '#d97706',
    badge: 'Scalable',
    compute: (n) => Math.round(n * Math.log2(n)),
  },
  {
    id: 'on2',
    label: 'O(N²)',
    nickname: 'Nested Pair Checks',
    color: '#dc2626',
    badge: 'Steep Cliff',
    compute: (n) => n * n,
  },
];

const TOTAL_TILES = 32;

export const ComplexityPlayground: React.FC = () => {
  const [tab, setTab] = useState<'race' | 'halving'>('race');
  const [n, setN] = useState<number>(32);

  // Halving vs Scanning game state
  const [target, setTarget] = useState<number>(25);
  const [low, setLow] = useState<number>(1);
  const [high, setHigh] = useState<number>(TOTAL_TILES);
  const [halvingSteps, setHalvingSteps] = useState<number>(0);
  const [found, setFound] = useState<boolean>(false);
  const [lastMid, setLastMid] = useState<number | null>(null);
  const [gameMsg, setGameMsg] = useState<string>(
    'Click "Take 1 Halving Step" to inspect the middle tile and eliminate half of the board at once!'
  );

  const resetGame = (nextTarget = target) => {
    setTarget(nextTarget);
    setLow(1);
    setHigh(TOTAL_TILES);
    setHalvingSteps(0);
    setFound(false);
    setLastMid(null);
    setGameMsg(`Target locked at #${nextTarget}. Press "Take 1 Halving Step" to compare against linear scanning!`);
  };

  const handleHalvingStep = () => {
    if (found || low > high) return;
    const mid = Math.floor((low + high) / 2);
    const nextSteps = halvingSteps + 1;
    setHalvingSteps(nextSteps);
    setLastMid(mid);

    if (mid === target) {
      setFound(true);
      setLow(mid);
      setHigh(mid);
      setGameMsg(
        `FOUND #${target} in just ${nextSteps} halving step${nextSteps === 1 ? '' : 's'}! A linear scan starting at #1 would have taken ${target} checks.`
      );
    } else if (mid < target) {
      setLow(mid + 1);
      setGameMsg(`Checked middle #${mid} → too small! Eliminated #${low}..#${mid} in one shot.`);
    } else {
      setHigh(mid - 1);
      setGameMsg(`Checked middle #${mid} → too big! Eliminated #${mid}..#${high} in one shot.`);
    }
  };

  // SVG chart helpers (plotting N from 2..100, Y capped smoothly at 1200 so all curves remain visible)
  const chartW = 380;
  const chartH = 185;
  const padL = 34;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const maxY = 1200;

  const toX = (valN: number) => padL + ((valN - 2) / 98) * (chartW - padL - padR);
  const toY = (steps: number) => {
    const clamped = Math.min(steps, maxY);
    return chartH - padB - (clamped / maxY) * (chartH - padT - padB);
  };

  const buildCurvePath = (compute: (x: number) => number) => {
    const pts: string[] = [];
    for (let x = 2; x <= 100; x += 2) {
      const y = compute(x);
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
      if (y > maxY) break;
    }
    return pts.join(' ');
  };

  const maxStepAtN = Math.max(10, GROWTH_TIERS[GROWTH_TIERS.length - 1].compute(n));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Sub-mode switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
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
            onClick={() => setTab('race')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'race' ? 700 : 500,
              background: tab === 'race' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'race' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'race' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Step-Count Growth Race
          </button>
          <button
            type="button"
            onClick={() => setTab('halving')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'halving' ? 700 : 500,
              background: tab === 'halving' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'halving' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'halving' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Halving vs. Scanning Game
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setN(32);
            resetGame(25);
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'race' ? (
        <>
          {/* Input Size Slider */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '0.85rem 1rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ fontSize: '13px', fontWeight: 700 }}>
                Drag Input Size N:{' '}
                <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '16px', color: 'rgb(var(--accent))' }}>
                  {n} items
                </strong>
              </span>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {[8, 32, 64, 100].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setN(preset)}
                    className="ui-chip"
                    style={{
                      padding: '0.22rem 0.55rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: n === preset ? 800 : 500,
                      borderColor: n === preset ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.15)',
                    }}
                  >
                    N={preset}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="range"
              min={4}
              max={100}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="scrubber"
            />
          </div>

          {/* Curve + Race Bars */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', alignItems: 'center' }}>
            {/* SVG Growth Chart */}
            <div className="sketch-border-soft" style={{ padding: '0.85rem', background: 'rgb(var(--paper))' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--mute))', marginBottom: '0.35rem' }}>
                HOW STEP COUNTS CLIMB AS N GROWS
              </div>
              <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
                {/* Axes */}
                <line x1={padL} y1={padT} x2={padL} y2={chartH - padB} stroke="rgb(var(--ink) / 0.25)" strokeWidth="1.2" />
                <line x1={padL} y1={chartH - padB} x2={chartW - padR} y2={chartH - padB} stroke="rgb(var(--ink) / 0.25)" strokeWidth="1.2" />

                {/* Vertical marker at current N */}
                <line
                  x1={toX(n)}
                  y1={padT}
                  x2={toX(n)}
                  y2={chartH - padB}
                  stroke="rgb(var(--ink) / 0.35)"
                  strokeDasharray="4 3"
                  strokeWidth="1.4"
                />

                {/* Curves */}
                {GROWTH_TIERS.map((tier) => (
                  <path
                    key={tier.id}
                    d={buildCurvePath(tier.compute)}
                    fill="none"
                    stroke={tier.color}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                ))}

                {/* Active dots at current N */}
                {GROWTH_TIERS.map((tier) => {
                  const steps = tier.compute(n);
                  if (steps > maxY) return null;
                  return (
                    <circle
                      key={tier.id}
                      cx={toX(n)}
                      cy={toY(steps)}
                      r="4.2"
                      fill={tier.color}
                      stroke="rgb(var(--paper))"
                      strokeWidth="1.5"
                    />
                  );
                })}

                <text x={chartW / 2} y={chartH - 6} textAnchor="middle" fontSize="10" fill="rgb(var(--mute))">
                  Input Size N = {n}
                </text>
                <text x="10" y={chartH / 2} transform={`rotate(-90 10 ${chartH / 2})`} textAnchor="middle" fontSize="10" fill="rgb(var(--mute))">
                  Steps
                </text>
              </svg>
            </div>

            {/* Race Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {GROWTH_TIERS.map((tier) => {
                const steps = tier.compute(n);
                const pct = Math.max(3, Math.round((steps / maxStepAtN) * 100));
                return (
                  <div
                    key={tier.id}
                    style={{
                      padding: '0.55rem 0.75rem',
                      borderRadius: '8px',
                      border: '1px solid rgb(var(--ink) / 0.12)',
                      background: 'rgb(var(--paper))',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.32rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 800, color: tier.color }}>
                          {tier.label}
                        </span>
                        <span style={{ fontSize: '11.5px', color: 'rgb(var(--sketch))' }}>{tier.nickname}</span>
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 800 }}>
                        {steps.toLocaleString()} {steps === 1 ? 'step' : 'steps'}
                      </span>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgb(var(--surface-alt))', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${pct}%`,
                          height: '100%',
                          background: tier.color,
                          borderRadius: '999px',
                          transition: 'width 180ms ease',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        /* Halving vs Scanning Game */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleHalvingStep}
                disabled={found}
                className="cc-btn-solid"
                style={{ padding: '0.44rem 0.95rem', fontSize: '12.5px', opacity: found ? 0.55 : 1 }}
              >
                <Zap size={14} /> {found ? 'Target Found!' : 'Take 1 Halving Step'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const rnd = Math.floor(Math.random() * TOTAL_TILES) + 1;
                  resetGame(rnd);
                }}
                className="ui-chip"
                style={{ padding: '0.38rem 0.72rem', fontWeight: 700 }}
              >
                <Shuffle size={12} /> Random Target
              </button>
            </div>

            {/* Live Scoreboard */}
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
              <span
                className="ui-chip"
                style={{
                  padding: '0.28rem 0.65rem',
                  fontWeight: 700,
                  borderColor: 'rgb(var(--done-stroke))',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                }}
              >
                Halving O(log N): {halvingSteps} steps
              </span>
              <span
                className="ui-chip"
                style={{
                  padding: '0.28rem 0.65rem',
                  fontWeight: 700,
                  borderColor: 'rgb(var(--accent))',
                  background: 'rgb(var(--active-bg))',
                  color: 'rgb(var(--accent))',
                }}
              >
                Linear Scan O(N): {target} checks
              </span>
            </div>
          </div>

          {/* 32 Sorted Tiles Grid */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '0.95rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
              <span style={{ fontSize: '12px', color: 'rgb(var(--sketch))', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Target size={13} style={{ color: 'rgb(var(--accent))' }} />
                Click any tile to move the Target (currently <strong>#{target}</strong>)
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))' }}>
                Remaining search zone: #{low} .. #{high} ({Math.max(0, high - low + 1)} tiles)
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(40px, 1fr))', gap: '0.35rem' }}>
              {Array.from({ length: TOTAL_TILES }, (_, i) => i + 1).map((num) => {
                const inRange = num >= low && num <= high;
                const isTarget = num === target;
                const isLastMid = num === lastMid;

                let bg = 'rgb(var(--surface))';
                let border = 'rgb(var(--ink) / 0.16)';
                let color = 'rgb(var(--ink))';

                if (found && isTarget) {
                  bg = 'rgb(var(--done-bg))';
                  border = 'rgb(var(--done-stroke))';
                  color = 'rgb(var(--done-stroke))';
                } else if (isTarget) {
                  bg = 'rgb(var(--gold-bg))';
                  border = 'rgb(var(--gold-stroke))';
                  color = 'rgb(var(--ink))';
                } else if (!inRange) {
                  bg = 'rgb(var(--surface-alt))';
                  border = 'rgb(var(--ink) / 0.06)';
                  color = 'rgb(var(--mute))';
                } else if (isLastMid) {
                  bg = 'rgb(var(--active-bg))';
                  border = 'rgb(var(--accent))';
                  color = 'rgb(var(--accent))';
                }

                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => resetGame(num)}
                    style={{
                      height: '38px',
                      borderRadius: '7px',
                      border: `2px solid ${border}`,
                      background: bg,
                      color,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      fontWeight: isTarget || isLastMid ? 800 : 600,
                      opacity: !inRange && !isTarget ? 0.32 : 1,
                      transition: 'all 180ms ease',
                    }}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                padding: '0.6rem 0.85rem',
                borderRadius: '7px',
                background: 'rgb(var(--surface))',
                border: '1px solid rgb(var(--ink) / 0.1)',
                fontSize: '12.5px',
                color: 'rgb(var(--ink))',
              }}
            >
              {gameMsg}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
