import React, { useState } from 'react';

export const ConditionalsPlayground: React.FC = () => {
  const [score, setScore] = useState(82);
  const [hasBonus, setHasBonus] = useState(false);

  // Logic gates state
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);

  const effectiveScore = Math.min(100, score + (hasBonus ? 10 : 0));
  const hitGold = effectiveScore >= 90;
  const hitPass = !hitGold && effectiveScore >= 60;
  const hitRetry = !hitGold && !hitPass;

  const outcomeLabel = hitGold
    ? 'Gold Distinction'
    : hitPass
      ? 'Passed Course'
      : 'Needs Retry';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {/* Interactive Controls */}
      <div
        className="sketch-border-soft"
        style={{
          padding: '0.9rem 1.05rem',
          background: 'rgb(var(--paper))',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div style={{ flex: '1 1 260px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '12.5px' }}>
            <span style={{ fontWeight: 600 }}>Test Score Input</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: 'rgb(var(--accent))' }}>
              {score} {hasBonus ? `+ 10 bonus = ${effectiveScore}` : ''}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            className="scrubber"
          />
        </div>

        <button
          type="button"
          onClick={() => setHasBonus((b) => !b)}
          className="ui-chip"
          style={{
            padding: '0.4rem 0.8rem',
            fontSize: '12px',
            fontWeight: 700,
            borderColor: hasBonus ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.16)',
            background: hasBonus ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
            color: hasBonus ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
          }}
        >
          Extra Credit (+10): {hasBonus ? 'ON' : 'OFF'}
        </button>

        <div
          className="ui-chip"
          style={{
            padding: '0.4rem 0.8rem',
            fontWeight: 800,
            borderColor: hitGold
              ? 'rgb(var(--gold-stroke))'
              : hitPass
                ? 'rgb(var(--done-stroke))'
                : 'rgb(var(--dead-stroke))',
            background: hitGold
              ? 'rgb(var(--gold-bg))'
              : hitPass
                ? 'rgb(var(--done-bg))'
                : 'rgb(var(--dead-bg))',
          }}
        >
          Result: {outcomeLabel}
        </div>
      </div>

      {/* Animated Decision Track Flowchart SVG */}
      <div className="sketch-border-soft" style={{ padding: '0.85rem', background: 'rgb(var(--paper))', overflowX: 'auto' }}>
        <svg viewBox="0 0 680 235" style={{ width: '100%', maxWidth: '680px', margin: '0 auto', display: 'block' }}>
          {/* Start Pill */}
          <rect x="20" y="96" width="108" height="42" rx="21" fill="rgb(var(--active-bg))" stroke="rgb(var(--accent))" strokeWidth="2.2" />
          <text x="74" y="114" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="rgb(var(--mute))">INPUT</text>
          <text x="74" y="130" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13.5" fontWeight="800" fill="rgb(var(--ink))">score = {effectiveScore}</text>

          {/* Line to Gate 1 */}
          <line x1="128" y1="117" x2="178" y2="117" stroke="rgb(var(--accent))" strokeWidth="2.6" />

          {/* Gate 1: score >= 90 */}
          <rect
            x="178"
            y="88"
            width="142"
            height="58"
            rx="10"
            fill={hitGold ? 'rgb(var(--gold-bg))' : 'rgb(var(--surface))'}
            stroke={hitGold ? 'rgb(var(--gold-stroke))' : 'rgb(var(--accent))'}
            strokeWidth="2.4"
          />
          <text x="249" y="111" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700" fill="rgb(var(--mute))">GATE 1 (IF)</text>
          <text x="249" y="131" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fontWeight="800" fill="rgb(var(--ink))">score ≥ 90 ?</text>

          {/* YES branch from Gate 1 -> Gold */}
          <path
            d="M 249 88 L 249 38 L 495 38"
            fill="none"
            stroke={hitGold ? 'rgb(var(--gold-stroke))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={hitGold ? '3' : '1.8'}
            strokeDasharray={hitGold ? undefined : '5 4'}
          />
          <text x="355" y="30" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" fill={hitGold ? 'rgb(var(--gold-stroke))' : 'rgb(var(--mute))'}>
            YES → skip all gates below!
          </text>
          <rect
            x="495"
            y="16"
            width="165"
            height="44"
            rx="10"
            fill={hitGold ? 'rgb(var(--gold-bg))' : 'rgb(var(--idle-bg))'}
            stroke={hitGold ? 'rgb(var(--gold-stroke))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={hitGold ? '2.5' : '1.5'}
            opacity={hitGold ? 1 : 0.45}
          />
          <text x="577" y="43" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fontWeight="800" fill="rgb(var(--ink))">
            ★ Gold Distinction
          </text>

          {/* NO branch from Gate 1 -> Gate 2 */}
          <line
            x1="320"
            y1="117"
            x2="370"
            y2="117"
            stroke={!hitGold ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={!hitGold ? '2.8' : '1.6'}
            strokeDasharray={!hitGold ? undefined : '5 4'}
          />
          <text x="345" y="109" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700" fill={!hitGold ? 'rgb(var(--accent))' : 'rgb(var(--mute))'}>
            NO
          </text>

          {/* Gate 2: score >= 60 */}
          <rect
            x="370"
            y="88"
            width="142"
            height="58"
            rx="10"
            fill={hitPass ? 'rgb(var(--done-bg))' : !hitGold ? 'rgb(var(--surface))' : 'rgb(var(--idle-bg))'}
            stroke={hitPass ? 'rgb(var(--done-stroke))' : !hitGold ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={!hitGold ? '2.4' : '1.5'}
            opacity={hitGold ? 0.35 : 1}
          />
          <text x="441" y="111" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700" fill="rgb(var(--mute))">GATE 2 (ELSE IF)</text>
          <text x="441" y="131" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fontWeight="800" fill="rgb(var(--ink))">score ≥ 60 ?</text>

          {/* YES branch from Gate 2 -> Pass */}
          <line
            x1="512"
            y1="117"
            x2="545"
            y2="117"
            stroke={hitPass ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={hitPass ? '3' : '1.6'}
            strokeDasharray={hitPass ? undefined : '5 4'}
          />
          <text x="528" y="109" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700" fill={hitPass ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))'}>YES</text>
          <rect
            x="545"
            y="95"
            width="115"
            height="44"
            rx="10"
            fill={hitPass ? 'rgb(var(--done-bg))' : 'rgb(var(--idle-bg))'}
            stroke={hitPass ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={hitPass ? '2.5' : '1.5'}
            opacity={hitPass ? 1 : 0.4}
          />
          <text x="602" y="122" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fontWeight="800" fill="rgb(var(--ink))">✓ Pass</text>

          {/* NO branch from Gate 2 -> ELSE Retry */}
          <path
            d="M 441 146 L 441 196 L 495 196"
            fill="none"
            stroke={hitRetry ? 'rgb(var(--dead-stroke))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={hitRetry ? '3' : '1.6'}
            strokeDasharray={hitRetry ? undefined : '5 4'}
          />
          <text x="466" y="187" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700" fill={hitRetry ? 'rgb(var(--dead-stroke))' : 'rgb(var(--mute))'}>ELSE</text>
          <rect
            x="495"
            y="174"
            width="165"
            height="44"
            rx="10"
            fill={hitRetry ? 'rgb(var(--dead-bg))' : 'rgb(var(--idle-bg))'}
            stroke={hitRetry ? 'rgb(var(--dead-stroke))' : 'rgb(var(--ink) / 0.18)'}
            strokeWidth={hitRetry ? '2.5' : '1.5'}
            opacity={hitRetry ? 1 : 0.4}
          />
          <text x="577" y="201" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fontWeight="800" fill="rgb(var(--ink))">↺ Needs Retry</text>
        </svg>
      </div>

      {/* Interactive Boolean Logic Gates Strip */}
      <div
        className="sketch-border-soft"
        style={{
          padding: '0.9rem 1rem',
          background: 'rgb(var(--paper))',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.85rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'rgb(var(--mute))' }}>
            LOGIC GATES:
          </span>
          <button
            type="button"
            onClick={() => setSwitchA((v) => !v)}
            className="ui-chip"
            style={{
              padding: '0.32rem 0.7rem',
              fontWeight: 700,
              borderColor: switchA ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
              background: switchA ? 'rgb(var(--done-bg))' : 'rgb(var(--dead-bg))',
              color: switchA ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
            }}
          >
            A: {switchA ? 'TRUE' : 'FALSE'}
          </button>
          <button
            type="button"
            onClick={() => setSwitchB((v) => !v)}
            className="ui-chip"
            style={{
              padding: '0.32rem 0.7rem',
              fontWeight: 700,
              borderColor: switchB ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
              background: switchB ? 'rgb(var(--done-bg))' : 'rgb(var(--dead-bg))',
              color: switchB ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
            }}
          >
            B: {switchB ? 'TRUE' : 'FALSE'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { label: 'A AND B', val: switchA && switchB },
            { label: 'A OR B', val: switchA || switchB },
            { label: 'NOT A', val: !switchA },
          ].map((gate) => (
            <span
              key={gate.label}
              className="ui-chip"
              style={{
                padding: '0.3rem 0.65rem',
                fontWeight: 700,
                borderColor: gate.val ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.16)',
                background: gate.val ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
                color: gate.val ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
              }}
            >
              {gate.label} = {gate.val ? 'ON' : 'OFF'}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
