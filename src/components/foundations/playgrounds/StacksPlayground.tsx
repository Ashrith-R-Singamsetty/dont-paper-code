import React, { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Eye, Redo2, RotateCcw, Undo2, XCircle } from 'lucide-react';

const MAX_STACK_HEIGHT = 6;
const PLATE_VALUES = ['Plate A', 'Plate B', 'Plate C', 'Plate D', 'Plate E', 'Plate F', 'Plate G'];

const BRACKET_PRESETS = [
  { id: 'valid', expr: '([{}])', label: 'Balanced: ( [ { } ] )' },
  { id: 'mismatch', expr: '([)]', label: 'Mismatch: ( [ ) ]' },
  { id: 'unclosed', expr: '(([])', label: 'Unclosed: ( ( [ ] )' },
];

const MATCH_OPEN: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

export const StacksPlayground: React.FC = () => {
  const [tab, setTab] = useState<'tower' | 'uses'>('tower');

  // Tab 1: Vertical LIFO stack
  const [stack, setStack] = useState<string[]>(['Plate A', 'Plate B', 'Plate C']);
  const [nextPlateIdx, setNextPlateIdx] = useState<number>(3);
  const [alertKind, setAlertKind] = useState<'normal' | 'error' | 'peek'>('normal');
  const [towerMsg, setTowerMsg] = useState<string>(
    'LIFO Rule: Every Push lands on TOP, and every Pop lifts off TOP first!'
  );

  // Tab 2A: Undo/Redo history
  const [undoStack, setUndoStack] = useState<string[]>(['Draw Circle', 'Paint Cobalt']);
  const [redoStack, setRedoStack] = useState<string[]>([]);

  // Tab 2B: Bracket checker step-through
  const [bracketPresetIdx, setBracketPresetIdx] = useState<number>(0);
  const [bracketCursor, setBracketCursor] = useState<number>(0);

  const handlePush = () => {
    if (stack.length >= MAX_STACK_HEIGHT) {
      setAlertKind('error');
      setTowerMsg('STACK OVERFLOW! Container is full (6/6 plates) — pop a plate before pushing more.');
      return;
    }
    const item = PLATE_VALUES[nextPlateIdx % PLATE_VALUES.length];
    setStack((prev) => [...prev, item]);
    setNextPlateIdx((i) => i + 1);
    setAlertKind('normal');
    setTowerMsg(`Pushed "${item}" onto the TOP in 1 instant step (O(1))!`);
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setAlertKind('error');
      setTowerMsg('STACK UNDERFLOW! The stack is already empty — nothing left to pop.');
      return;
    }
    const popped = stack[stack.length - 1];
    setStack((prev) => prev.slice(0, -1));
    setAlertKind('normal');
    setTowerMsg(`Popped "${popped}" off the TOP! (Last-In, First-Out in O(1))`);
  };

  const handlePeek = () => {
    if (stack.length === 0) {
      setAlertKind('error');
      setTowerMsg('Stack is empty — TOP points to nothing!');
      return;
    }
    setAlertKind('peek');
    setTowerMsg(`Peek TOP → "${stack[stack.length - 1]}" (looked without removing it!).`);
  };

  // Evaluate bracket matching up to bracketCursor
  const activeExpr = BRACKET_PRESETS[bracketPresetIdx].expr;
  const evalBracketTrace = () => {
    const st: string[] = [];
    let failedAt: number | null = null;
    let failReason = '';
    for (let i = 0; i < bracketCursor; i++) {
      const ch = activeExpr[i];
      if (ch === '(' || ch === '[' || ch === '{') {
        st.push(ch);
      } else {
        const expected = MATCH_OPEN[ch];
        if (st.length === 0 || st[st.length - 1] !== expected) {
          failedAt = i;
          failReason = `Closer "${ch}" did not match TOP "${st[st.length - 1] ?? 'EMPTY'}"!`;
          break;
        }
        st.pop();
      }
    }
    const finished = bracketCursor >= activeExpr.length && failedAt === null;
    const valid = finished && st.length === 0;
    return { st, failedAt, failReason, finished, valid };
  };

  const trace = evalBracketTrace();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Sub-mode switcher */}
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
            onClick={() => setTab('tower')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'tower' ? 700 : 500,
              background: tab === 'tower' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'tower' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'tower' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. LIFO Plate Dispenser
          </button>
          <button
            type="button"
            onClick={() => setTab('uses')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'uses' ? 700 : 500,
              background: tab === 'uses' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'uses' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'uses' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Undo/Redo &amp; Bracket Matcher
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setStack(['Plate A', 'Plate B', 'Plate C']);
            setNextPlateIdx(3);
            setAlertKind('normal');
            setTowerMsg('Reset stack back to 3 plates.');
            setUndoStack(['Draw Circle', 'Paint Cobalt']);
            setRedoStack([]);
            setBracketCursor(0);
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'tower' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', alignItems: 'center' }}>
          {/* Visual Vertical Bucket */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '1.1rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.6rem',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', fontWeight: 700 }}>
              OPEN TOP (PUSH / POP HERE ONLY)
            </span>

            {/* Bucket walls (open top, closed left/bottom/right) */}
            <div
              style={{
                width: '215px',
                minHeight: '220px',
                borderLeft: '3px solid rgb(var(--ink) / 0.35)',
                borderRight: '3px solid rgb(var(--ink) / 0.35)',
                borderBottom: '3px solid rgb(var(--ink) / 0.35)',
                borderRadius: '0 0 12px 12px',
                padding: '0.55rem',
                display: 'flex',
                flexDirection: 'column-reverse',
                gap: '0.38rem',
                background: 'rgb(var(--surface-alt))',
              }}
            >
              {stack.length === 0 ? (
                <div style={{ margin: 'auto', fontSize: '12px', color: 'rgb(var(--mute))', fontStyle: 'italic' }}>
                  Empty Stack (0 / {MAX_STACK_HEIGHT})
                </div>
              ) : (
                stack.map((item, idx) => {
                  const isTop = idx === stack.length - 1;
                  return (
                    <div
                      key={`${item}-${idx}`}
                      style={{
                        padding: '0.45rem 0.7rem',
                        borderRadius: '7px',
                        border: `2px solid ${
                          isTop
                            ? alertKind === 'peek'
                              ? 'rgb(var(--gold-stroke))'
                              : 'rgb(var(--done-stroke))'
                            : 'rgb(var(--ink) / 0.2)'
                        }`,
                        background: isTop
                          ? alertKind === 'peek'
                            ? 'rgb(var(--gold-bg))'
                            : 'rgb(var(--done-bg))'
                          : 'rgb(var(--surface))',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12.5px',
                        fontWeight: 800,
                        transition: 'all 180ms ease',
                      }}
                    >
                      <span>{item}</span>
                      {isTop && (
                        <span style={{ fontSize: '10px', color: 'rgb(var(--done-stroke))' }}>← TOP</span>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))' }}>
              Size: {stack.length} / {MAX_STACK_HEIGHT}
            </span>
          </div>

          {/* Controls & Status */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button type="button" onClick={handlePush} className="cc-btn-solid" style={{ padding: '0.45rem 0.9rem', fontSize: '12.5px' }}>
                <ArrowDown size={14} /> Push Plate
              </button>
              <button type="button" onClick={handlePop} className="cc-btn-outline" style={{ padding: '0.45rem 0.9rem', fontSize: '12.5px' }}>
                <ArrowUp size={14} /> Pop Top
              </button>
              <button type="button" onClick={handlePeek} className="ui-chip" style={{ padding: '0.42rem 0.75rem', fontWeight: 700 }}>
                <Eye size={13} /> Peek Top
              </button>
            </div>

            <div
              style={{
                padding: '0.8rem 0.95rem',
                borderRadius: '8px',
                border: `1.5px solid ${
                  alertKind === 'error'
                    ? 'rgb(var(--dead-stroke))'
                    : alertKind === 'peek'
                      ? 'rgb(var(--gold-stroke))'
                      : 'rgb(var(--ink) / 0.14)'
                }`,
                background: alertKind === 'error'
                  ? 'rgb(var(--dead-bg))'
                  : alertKind === 'peek'
                    ? 'rgb(var(--gold-bg))'
                    : 'rgb(var(--paper))',
                fontSize: '13px',
                fontWeight: 600,
                color: alertKind === 'error' ? 'rgb(var(--dead-stroke))' : 'rgb(var(--ink))',
              }}
            >
              {towerMsg}
            </div>

            <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))', lineHeight: 1.55 }}>
              <strong>Notice:</strong> You cannot pull <strong>Plate A</strong> out from the bottom directly — you must pop every plate above it first!
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {/* Real-world 1: Undo/Redo Twin Stacks */}
          <div className="sketch-border-soft" style={{ padding: '0.95rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'rgb(var(--accent2))' }}>
              USE CASE 1 · UNDO &amp; REDO STACKS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {['Add Star', 'Add Box', 'Paint Gold'].map((act) => (
                <button
                  key={act}
                  type="button"
                  onClick={() => {
                    setUndoStack((prev) => [...prev.slice(-4), act]);
                    setRedoStack([]);
                  }}
                  className="ui-chip"
                  style={{ padding: '0.26rem 0.58rem', fontWeight: 700 }}
                >
                  + {act}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <button
                type="button"
                disabled={undoStack.length === 0}
                onClick={() => {
                  const top = undoStack[undoStack.length - 1];
                  setUndoStack((p) => p.slice(0, -1));
                  setRedoStack((p) => [...p, top]);
                }}
                className="cc-btn-solid"
                style={{ padding: '0.35rem 0.75rem', fontSize: '12px', opacity: undoStack.length === 0 ? 0.45 : 1 }}
              >
                <Undo2 size={13} /> Undo
              </button>
              <button
                type="button"
                disabled={redoStack.length === 0}
                onClick={() => {
                  const top = redoStack[redoStack.length - 1];
                  setRedoStack((p) => p.slice(0, -1));
                  setUndoStack((p) => [...p, top]);
                }}
                className="cc-btn-outline"
                style={{ padding: '0.35rem 0.75rem', fontSize: '12px', opacity: redoStack.length === 0 ? 0.45 : 1 }}
              >
                <Redo2 size={13} /> Redo
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
              <div style={{ padding: '0.55rem', borderRadius: '7px', background: 'rgb(var(--surface))', border: '1px solid rgb(var(--ink) / 0.12)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))', marginBottom: '0.35rem' }}>
                  UNDO STACK ({undoStack.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px' }}>
                  {undoStack.length === 0 ? (
                    <span style={{ fontSize: '11px', color: 'rgb(var(--mute))' }}>empty</span>
                  ) : (
                    undoStack.map((a, i) => (
                      <div key={i} style={{ fontSize: '11.5px', fontWeight: i === undoStack.length - 1 ? 800 : 500, padding: '3px 6px', borderRadius: '5px', background: i === undoStack.length - 1 ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))' }}>
                        {a}
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div style={{ padding: '0.55rem', borderRadius: '7px', background: 'rgb(var(--surface))', border: '1px solid rgb(var(--ink) / 0.12)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))', marginBottom: '0.35rem' }}>
                  REDO STACK ({redoStack.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px' }}>
                  {redoStack.length === 0 ? (
                    <span style={{ fontSize: '11px', color: 'rgb(var(--mute))' }}>empty</span>
                  ) : (
                    redoStack.map((a, i) => (
                      <div key={i} style={{ fontSize: '11.5px', fontWeight: i === redoStack.length - 1 ? 800 : 500, padding: '3px 6px', borderRadius: '5px', background: i === redoStack.length - 1 ? 'rgb(var(--active-bg))' : 'rgb(var(--surface-alt))' }}>
                        {a}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Real-world 2: Bracket Matcher */}
          <div className="sketch-border-soft" style={{ padding: '0.95rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'rgb(var(--accent))' }}>
              USE CASE 2 · BALANCED BRACKET MATCHER
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {BRACKET_PRESETS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setBracketPresetIdx(idx);
                    setBracketCursor(0);
                  }}
                  className="ui-chip"
                  style={{
                    padding: '0.26rem 0.58rem',
                    fontWeight: 700,
                    borderColor: bracketPresetIdx === idx ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                    background: bracketPresetIdx === idx ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                  }}
                >
                  {p.expr}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'center' }}>
              {activeExpr.split('').map((ch, idx) => {
                const isDone = idx < bracketCursor;
                const isFail = trace.failedAt === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '7px',
                      border: `2px solid ${
                        isFail
                          ? 'rgb(var(--dead-stroke))'
                          : isDone
                            ? 'rgb(var(--done-stroke))'
                            : 'rgb(var(--ink) / 0.18)'
                      }`,
                      background: isFail
                        ? 'rgb(var(--dead-bg))'
                        : isDone
                          ? 'rgb(var(--done-bg))'
                          : 'rgb(var(--surface))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800,
                      fontSize: '16px',
                    }}
                  >
                    {ch}
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                Open Stack: <strong>{trace.st.length === 0 ? '[ empty ]' : `[ ${trace.st.join(' , ')} ]`}</strong>
              </span>
              <button
                type="button"
                onClick={() =>
                  setBracketCursor((c) =>
                    trace.failedAt !== null || c >= activeExpr.length ? 0 : c + 1
                  )
                }
                className="cc-btn-solid"
                style={{ padding: '0.32rem 0.72rem', fontSize: '11.5px' }}
              >
                {trace.failedAt !== null || bracketCursor >= activeExpr.length ? 'Restart' : 'Check Next Symbol'}
              </button>
            </div>

            {trace.failedAt !== null && (
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'rgb(var(--dead-stroke))', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <XCircle size={14} /> {trace.failReason}
              </div>
            )}
            {trace.finished && (
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: trace.valid ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                {trace.valid ? (
                  <>
                    <CheckCircle2 size={14} /> Balanced! Every opener matched and popped cleanly.
                  </>
                ) : (
                  <>
                    <XCircle size={14} /> Invalid! Unclosed symbol(s) remained on the stack!
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
