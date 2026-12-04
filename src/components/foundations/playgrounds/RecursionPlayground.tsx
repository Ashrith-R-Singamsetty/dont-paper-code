import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Pause, Play, RotateCcw, SkipBack, SkipForward, Sparkles } from 'lucide-react';

type RecursionTask = 'factorial' | 'sum';

interface RecursionFrame {
  phase: 'ready' | 'dive' | 'base' | 'unwind' | 'done';
  openedDepth: number; // how many dolls are currently open (1..N)
  resolvedFromBottom: number; // how many innermost dolls have returned (0..N)
  activeDoll: number | null; // value k currently acting
  caption: string;
}

function buildRecursionFrames(task: RecursionTask, n: number): RecursionFrame[] {
  const isFact = task === 'factorial';
  const op = isFact ? '×' : '+';
  const taskLabel = isFact ? `${n}!` : `Sum(1..${n})`;
  const frames: RecursionFrame[] = [
    {
      phase: 'ready',
      openedDepth: 0,
      resolvedFromBottom: 0,
      activeDoll: null,
      caption: `Goal: Compute ${taskLabel}. Watch each doll open a smaller identical doll until reaching the Base Case core.`,
    },
  ];

  // Dive inward: open N down to 2
  for (let d = 1; d < n; d++) {
    const k = n - d + 1;
    frames.push({
      phase: 'dive',
      openedDepth: d,
      resolvedFromBottom: 0,
      activeDoll: k,
      caption: `Dive Inward: Doll #${k} cannot finish yet — it pauses ("${k} ${op} ?") and opens smaller Doll #${k - 1}.`,
    });
  }

  // Base case: Doll 1
  frames.push({
    phase: 'base',
    openedDepth: n,
    resolvedFromBottom: 1,
    activeDoll: 1,
    caption: `Base Case Reached! Doll #1 is the solid core — no smaller doll inside. It returns 1 immediately!`,
  });

  // Unwind outward: Doll 2 up to N
  let acc = 1;
  for (let k = 2; k <= n; k++) {
    const prev = acc;
    acc = isFact ? k * prev : k + prev;
    frames.push({
      phase: k === n ? 'done' : 'unwind',
      openedDepth: n,
      resolvedFromBottom: k,
      activeDoll: k,
      caption: `Unwind Outward: Doll #${k} catches ${prev} from inside → computes ${k} ${op} ${prev} = ${acc}!`,
    });
  }

  return frames;
}

function valueAtK(task: RecursionTask, k: number): number {
  if (task === 'factorial') {
    let p = 1;
    for (let i = 2; i <= k; i++) p *= i;
    return p;
  }
  return (k * (k + 1)) / 2;
}

export const RecursionPlayground: React.FC = () => {
  const [task, setTask] = useState<RecursionTask>('factorial');
  const [n, setN] = useState<number>(4);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);

  const frames = useMemo(() => buildRecursionFrames(task, n), [task, n]);
  const frame = frames[Math.min(stepIdx, frames.length - 1)];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((p) => Math.min(p + 1, frames.length - 1));
    }, 950);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx, frames.length]);

  const op = task === 'factorial' ? '×' : '+';

  // Build dolls ordered outermost (N) to innermost (1)
  const visibleDolls: number[] = [];
  for (let d = 0; d < frame.openedDepth; d++) {
    visibleDolls.push(n - d);
  }

  const renderNestedDoll = (index: number): React.ReactNode => {
    if (index >= visibleDolls.length) return null;
    const k = visibleDolls[index];
    const isBase = k === 1;
    const isResolved = k <= frame.resolvedFromBottom;
    const isActive = frame.activeDoll === k;
    const innerResult = k > 1 ? valueAtK(task, k - 1) : 1;
    const myResult = valueAtK(task, k);

    let borderColor = 'rgb(var(--ink) / 0.18)';
    let bg = 'rgb(var(--paper))';
    let badgeText = `Paused: waiting for Doll #${k - 1}`;
    let badgeColor = 'rgb(var(--accent))';

    if (isBase) {
      borderColor = 'rgb(var(--gold-stroke))';
      bg = 'rgb(var(--gold-bg))';
      badgeText = 'SOLID CORE (Base Case) → Returns 1';
      badgeColor = 'rgb(var(--gold-stroke))';
    } else if (isResolved) {
      borderColor = 'rgb(var(--done-stroke))';
      bg = 'rgb(var(--done-bg))';
      badgeText = `Resolved: ${k} ${op} ${innerResult} = ${myResult}`;
      badgeColor = 'rgb(var(--done-stroke))';
    } else if (isActive) {
      borderColor = 'rgb(var(--accent))';
      bg = 'rgb(var(--active-bg))';
    }

    return (
      <div
        key={k}
        style={{
          padding: '0.7rem 0.85rem',
          borderRadius: '11px',
          border: `2px solid ${borderColor}`,
          background: bg,
          boxShadow: isActive ? '0 0 0 3px rgb(var(--accent) / 0.18)' : 'none',
          transition: 'all 220ms ease',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.45rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: 800,
                padding: '2px 7px',
                borderRadius: '6px',
                background: 'rgb(var(--surface))',
                border: `1px solid ${borderColor}`,
                color: 'rgb(var(--ink))',
              }}
            >
              Doll #{k}
            </span>
            <span style={{ fontSize: '12px', color: 'rgb(var(--sketch))', fontWeight: 600 }}>
              {isBase ? 'Tiny direct answer' : `Needs ${k} ${op} (answer inside)`}
            </span>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 700,
              color: badgeColor,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            {isBase && <Sparkles size={12} />}
            {badgeText}
          </span>
        </div>

        {renderNestedDoll(index + 1)}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Problem & Size selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.6rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={() => {
              setTask('factorial');
              setPlaying(false);
              setStepIdx(0);
            }}
            className="ui-chip"
            style={{
              padding: '0.36rem 0.78rem',
              fontSize: '12px',
              fontWeight: 700,
              borderColor: task === 'factorial' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
              background: task === 'factorial' ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
              color: task === 'factorial' ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
            }}
          >
            Factorial Dolls (N!)
          </button>
          <button
            type="button"
            onClick={() => {
              setTask('sum');
              setPlaying(false);
              setStepIdx(0);
            }}
            className="ui-chip"
            style={{
              padding: '0.36rem 0.78rem',
              fontSize: '12px',
              fontWeight: 700,
              borderColor: task === 'sum' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
              background: task === 'sum' ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
              color: task === 'sum' ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
            }}
          >
            Nested Sum Boxes (1..N)
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ fontSize: '12px', color: 'rgb(var(--mute))', fontWeight: 600 }}>Size N:</span>
          {[2, 3, 4, 5].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                setN(size);
                setPlaying(false);
                setStepIdx(0);
              }}
              className="ui-chip"
              style={{
                padding: '0.25rem 0.55rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 800,
                borderColor: n === size ? 'rgb(var(--ink))' : 'rgb(var(--ink) / 0.14)',
                background: n === size ? 'rgb(var(--surface))' : 'rgb(var(--paper))',
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Phase Tracker Pill Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
        <span
          className="ui-chip"
          style={{
            padding: '0.26rem 0.65rem',
            fontWeight: 700,
            borderColor: frame.phase === 'dive' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.12)',
            background: frame.phase === 'dive' ? 'rgb(var(--active-bg))' : 'rgb(var(--surface-alt))',
            color: frame.phase === 'dive' ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
          }}
        >
          <ArrowDown size={12} /> 1. Dive Inward (Unwrap)
        </span>
        <span
          className="ui-chip"
          style={{
            padding: '0.26rem 0.65rem',
            fontWeight: 700,
            borderColor: frame.phase === 'base' ? 'rgb(var(--gold-stroke))' : 'rgb(var(--ink) / 0.12)',
            background: frame.phase === 'base' ? 'rgb(var(--gold-bg))' : 'rgb(var(--surface-alt))',
            color: frame.phase === 'base' ? 'rgb(var(--gold-stroke))' : 'rgb(var(--mute))',
          }}
        >
          <Sparkles size={12} /> 2. Base Case Core
        </span>
        <span
          className="ui-chip"
          style={{
            padding: '0.26rem 0.65rem',
            fontWeight: 700,
            borderColor: frame.phase === 'unwind' || frame.phase === 'done' ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.12)',
            background: frame.phase === 'unwind' || frame.phase === 'done' ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))',
            color: frame.phase === 'unwind' || frame.phase === 'done' ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
          }}
        >
          <ArrowUp size={12} /> 3. Unwind Outward (Combine)
        </span>
      </div>

      {/* Concentric Dolls Canvas */}
      <div
        className="sketch-border-soft"
        style={{
          padding: '1rem',
          background: 'rgb(var(--surface))',
          minHeight: '190px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '0.85rem',
        }}
      >
        {visibleDolls.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '1.6rem 1rem', color: 'rgb(var(--mute))' }}>
            <div style={{ fontFamily: 'var(--font-hand)', fontSize: '20px', color: 'rgb(var(--ink))', marginBottom: '0.3rem' }}>
              Closed Outer Doll #{n} ({task === 'factorial' ? `${n}!` : `Sum 1..${n}`})
            </div>
            <div style={{ fontSize: '12.5px' }}>
              Press <strong>Play</strong> or <strong>Step Forward</strong> to crack open Doll #{n} and watch recursion dive &amp; unwind!
            </div>
          </div>
        ) : (
          renderNestedDoll(0)
        )}

        {/* Narration caption */}
        <div
          style={{
            padding: '0.6rem 0.85rem',
            borderRadius: '8px',
            background: 'rgb(var(--paper))',
            border: '1px solid rgb(var(--ink) / 0.12)',
            fontSize: '13px',
            color: 'rgb(var(--ink))',
            fontWeight: 500,
          }}
        >
          {frame.caption}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= frames.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="cc-btn-solid"
            style={{ padding: '0.42rem 0.9rem', fontSize: '12.5px' }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Pause' : stepIdx >= frames.length - 1 ? 'Replay' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            disabled={stepIdx === 0}
            className="cc-btn-outline"
            style={{ padding: '0.42rem 0.65rem', opacity: stepIdx === 0 ? 0.45 : 1 }}
            aria-label="Step back"
          >
            <SkipBack size={14} />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((p) => Math.min(frames.length - 1, p + 1));
            }}
            disabled={stepIdx >= frames.length - 1}
            className="cc-btn-outline"
            style={{ padding: '0.42rem 0.65rem', opacity: stepIdx >= frames.length - 1 ? 0.45 : 1 }}
            aria-label="Step forward"
          >
            <SkipForward size={14} />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="ui-chip"
            style={{ padding: '0.38rem 0.65rem' }}
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
          Step {stepIdx} / {frames.length - 1}
        </span>
      </div>
    </div>
  );
};
