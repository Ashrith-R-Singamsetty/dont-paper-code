import React, { useState } from 'react';
import { ArrowRight, Layers, Play, RotateCcw } from 'lucide-react';

interface StackFrame {
  name: string;
  detail: string;
  status: 'paused' | 'active' | 'returning';
  returnVal?: string;
}

const CALL_SCENES: Array<{ caption: string; frames: StackFrame[] }> = [
  {
    caption: 'Start: Main Program asks CheckoutMachine for the final bill of $100.',
    frames: [{ name: 'Main Program', detail: 'waiting for bill...', status: 'active' }],
  },
  {
    caption: 'Step 1 (Push): Checkout($100) opens a private workspace and calls Discount($100) first.',
    frames: [
      { name: 'Main Program', detail: 'paused', status: 'paused' },
      { name: 'Checkout ($100)', detail: 'needs discounted price...', status: 'active' },
    ],
  },
  {
    caption: 'Step 2 (Push): Discount($100) stacks on top! It subtracts 20% inside its private workspace.',
    frames: [
      { name: 'Main Program', detail: 'paused', status: 'paused' },
      { name: 'Checkout ($100)', detail: 'paused', status: 'paused' },
      { name: 'Discount ($100)', detail: '100 − 20 = $80', status: 'active' },
    ],
  },
  {
    caption: 'Step 3 (Pop): Discount returns $80 and disappears! Checkout resumes with $80.',
    frames: [
      { name: 'Main Program', detail: 'paused', status: 'paused' },
      { name: 'Checkout ($100)', detail: 'got $80 → now calling Tax($80)', status: 'active' },
    ],
  },
  {
    caption: 'Step 4 (Push): Tax($80) stacks on top, adds 10% tax ($8) → $88.',
    frames: [
      { name: 'Main Program', detail: 'paused', status: 'paused' },
      { name: 'Checkout ($100)', detail: 'paused', status: 'paused' },
      { name: 'Tax ($80)', detail: '80 + 8 = $88', status: 'returning', returnVal: '$88' },
    ],
  },
  {
    caption: 'Step 5 (Unwind Complete): Tax pops ($88), Checkout pops ($88), and Main Program displays $88!',
    frames: [{ name: 'Main Program', detail: 'Final Bill = $88 ✓', status: 'returning', returnVal: '$88' }],
  },
];

export const FunctionsPlayground: React.FC = () => {
  const [inputNum, setInputNum] = useState<number>(6);
  const [enableDouble, setEnableDouble] = useState<boolean>(true);
  const [enableAddFive, setEnableAddFive] = useState<boolean>(true);
  const [sceneIdx, setSceneIdx] = useState<number>(0);

  const afterDouble = enableDouble ? inputNum * 2 : inputNum;
  const finalOut = enableAddFive ? afterDouble + 5 : afterDouble;
  const scene = CALL_SCENES[sceneIdx];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {/* Part 1: Visual Function Machine Pipeline */}
      <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '0.9rem',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'rgb(var(--mute))' }}>
            1 · REUSABLE FUNCTION MACHINES (INPUT → TRANSFORM → RETURN)
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '12px', color: 'rgb(var(--sketch))' }}>Drop Input:</span>
            {[3, 6, 10, 25].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setInputNum(n)}
                className="ui-chip"
                style={{
                  fontWeight: 700,
                  borderColor: inputNum === n ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.16)',
                  background: inputNum === n ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                  color: inputNum === n ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            padding: '0.4rem 0',
          }}
        >
          {/* Input Tray */}
          <div
            style={{
              padding: '0.65rem 1rem',
              borderRadius: '10px',
              border: '2px solid rgb(var(--accent2))',
              background: 'rgb(var(--read-bg))',
              textAlign: 'center',
              minWidth: '92px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>INPUT</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 800 }}>{inputNum}</div>
          </div>

          <ArrowRight size={18} style={{ color: 'rgb(var(--mute))' }} />

          {/* Machine 1 */}
          <button
            type="button"
            onClick={() => setEnableDouble((v) => !v)}
            style={{
              padding: '0.7rem 1rem',
              borderRadius: '10px',
              border: `2px solid ${enableDouble ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.18)'}`,
              background: enableDouble ? 'rgb(var(--active-bg))' : 'rgb(var(--idle-bg))',
              opacity: enableDouble ? 1 : 0.45,
              textAlign: 'center',
              minWidth: '148px',
            }}
            title="Click to toggle machine ON/OFF"
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--accent))', fontWeight: 700 }}>
              MACHINE A · {enableDouble ? 'ON' : 'BYPASSED'}
            </div>
            <div style={{ fontWeight: 800, fontSize: '13.5px', margin: '2px 0' }}>Double It (× 2)</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--sketch))' }}>
              out → {afterDouble}
            </div>
          </button>

          <ArrowRight size={18} style={{ color: 'rgb(var(--mute))' }} />

          {/* Machine 2 */}
          <button
            type="button"
            onClick={() => setEnableAddFive((v) => !v)}
            style={{
              padding: '0.7rem 1rem',
              borderRadius: '10px',
              border: `2px solid ${enableAddFive ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.18)'}`,
              background: enableAddFive ? 'rgb(var(--active-bg))' : 'rgb(var(--idle-bg))',
              opacity: enableAddFive ? 1 : 0.45,
              textAlign: 'center',
              minWidth: '148px',
            }}
            title="Click to toggle machine ON/OFF"
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--accent))', fontWeight: 700 }}>
              MACHINE B · {enableAddFive ? 'ON' : 'BYPASSED'}
            </div>
            <div style={{ fontWeight: 800, fontSize: '13.5px', margin: '2px 0' }}>Add Bonus (+ 5)</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--sketch))' }}>
              out → {finalOut}
            </div>
          </button>

          <ArrowRight size={18} style={{ color: 'rgb(var(--mute))' }} />

          {/* Output Tray */}
          <div
            style={{
              padding: '0.65rem 1rem',
              borderRadius: '10px',
              border: '2px solid rgb(var(--done-stroke))',
              background: 'rgb(var(--done-bg))',
              textAlign: 'center',
              minWidth: '96px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--done-stroke))', fontWeight: 700 }}>
              RETURN
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 800 }}>{finalOut}</div>
          </div>
        </div>
      </div>

      {/* Part 2: Live Call Stack Tower */}
      <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '0.85rem',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'rgb(var(--mute))', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <Layers size={13} style={{ color: 'rgb(var(--accent))' }} /> 2 · CALL STACK TOWER (LAST-IN, FIRST-OUT)
          </span>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => setSceneIdx((s) => (s < CALL_SCENES.length - 1 ? s + 1 : 0))}
              className="cc-btn-solid"
              style={{ padding: '0.35rem 0.8rem', fontSize: '12px' }}
            >
              <Play size={12} /> {sceneIdx < CALL_SCENES.length - 1 ? `Next Step (${sceneIdx + 1}/${CALL_SCENES.length})` : 'Replay Stack'}
            </button>
            <button type="button" onClick={() => setSceneIdx(0)} className="ui-chip" style={{ padding: '0.35rem 0.65rem' }}>
              <RotateCcw size={12} />
            </button>
          </div>
        </div>

        {/* Visual Stack (Top Frame Displayed Highest) */}
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '0.45rem', minHeight: '148px', justifyContent: 'flex-start', maxWidth: '460px', margin: '0 auto' }}>
          {scene.frames.map((frame, i) => {
            const isTop = i === scene.frames.length - 1;
            return (
              <div
                key={`${frame.name}-${i}`}
                style={{
                  padding: '0.6rem 0.9rem',
                  borderRadius: '8px',
                  border: `2px solid ${
                    frame.status === 'returning'
                      ? 'rgb(var(--done-stroke))'
                      : isTop
                        ? 'rgb(var(--accent))'
                        : 'rgb(var(--ink) / 0.16)'
                  }`,
                  background:
                    frame.status === 'returning'
                      ? 'rgb(var(--done-bg))'
                      : isTop
                        ? 'rgb(var(--active-bg))'
                        : 'rgb(var(--surface))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  opacity: frame.status === 'paused' ? 0.65 : 1,
                  transition: 'all 220ms ease',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>{frame.name}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--sketch))' }}>
                    {frame.detail}
                  </div>
                </div>
                <span className="ui-chip" style={{ fontSize: '10px', fontWeight: 700 }}>
                  {frame.returnVal ? `returns ${frame.returnVal}` : isTop ? 'ACTIVE TOP' : 'PAUSED'}
                </span>
              </div>
            );
          })}
        </div>

        <p style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))', marginTop: '0.85rem', textAlign: 'center' }}>
          {scene.caption}
        </p>
      </div>
    </div>
  );
};
