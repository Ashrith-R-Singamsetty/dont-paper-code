import React, { useState } from 'react';
import { ArrowRight, Plus, RotateCcw, Trash2, Zap } from 'lucide-react';

const START_ITEMS = ['A', 'B', 'C', 'D', 'E'];

export const ArraysPlayground: React.FC = () => {
  const [tab, setTab] = useState<'slots' | 'dynamic' | 'grid'>('slots');

  // Tab 1: Contiguous slots & shifts
  const [items, setItems] = useState<string[]>(START_ITEMS);
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [shiftedIndices, setShiftedIndices] = useState<number[]>([]);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(2);
  const [message, setMessage] = useState<string>(
    'Click any numbered slot for an instant O(1) jump, or Insert / Delete to see O(N) domino shifts!'
  );

  // Tab 2: Dynamic array capacity doubling
  const [dynItems, setDynItems] = useState<number[]>([10, 20, 30]);
  const [dynCapacity, setDynCapacity] = useState<number>(4);
  const [justDoubled, setJustDoubled] = useState<boolean>(false);
  const [copyCount, setCopyCount] = useState<number>(0);

  // Tab 3: 2D Matrix grid (3x4)
  const [gridCell, setGridCell] = useState<{ r: number; c: number }>({ r: 1, c: 2 });
  const ROWS = 3;
  const COLS = 4;

  const handleJump = (idx: number) => {
    setSelectedIdx(idx);
    setHighlightedIdx(idx);
    setShiftedIndices([]);
    setMessage(
      `Instant Jump! Slot [${idx}] = "${items[idx]}" reached directly via (Start Address + ${idx}) in 1 step!`
    );
  };

  const handleInsertAt = (idx: number) => {
    if (items.length >= 8) {
      setMessage('Demo row is full (max 8 slots) — delete an item or Reset.');
      return;
    }
    const newVal = String.fromCharCode(88 + (items.length % 3));
    const shifts = items.length - idx;
    const next = [...items.slice(0, idx), newVal, ...items.slice(idx)];
    setItems(next);
    setSelectedIdx(idx);
    setHighlightedIdx(idx);
    setShiftedIndices(Array.from({ length: shifts }, (_, k) => idx + 1 + k));
    setMessage(
      shifts === 0
        ? `Appended "${newVal}" at the end [${idx}] → 0 items shifted! (Fast O(1))`
        : `Inserted "${newVal}" at [${idx}] → forced ${shifts} trailing item${shifts > 1 ? 's' : ''} to shift right! (O(N))`
    );
  };

  const handleDeleteAt = (idx: number) => {
    if (items.length <= 2) {
      setMessage('Keep at least 2 items in the row.');
      return;
    }
    const removed = items[idx];
    const shifts = items.length - 1 - idx;
    const next = [...items.slice(0, idx), ...items.slice(idx + 1)];
    setItems(next);
    setSelectedIdx(Math.min(idx, next.length - 1));
    setHighlightedIdx(null);
    setShiftedIndices(Array.from({ length: shifts }, (_, k) => idx + k));
    setMessage(
      shifts === 0
        ? `Removed "${removed}" from the end → 0 shifts needed! (Fast O(1))`
        : `Removed "${removed}" from [${idx}] → ${shifts} trailing item${shifts > 1 ? 's' : ''} shifted left to close the gap!`
    );
  };

  const handleDynamicAppend = () => {
    if (dynItems.length >= 10) return;
    const nextVal = (dynItems.length + 1) * 10;
    if (dynItems.length === dynCapacity) {
      const nextCap = dynCapacity * 2;
      setCopyCount((c) => c + dynItems.length);
      setDynCapacity(nextCap);
      setDynItems((prev) => [...prev, nextVal]);
      setJustDoubled(true);
    } else {
      setDynItems((prev) => [...prev, nextVal]);
      setJustDoubled(false);
    }
  };

  const flatIndex = gridCell.r * COLS + gridCell.c;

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
            flexWrap: 'wrap',
          }}
        >
          {(
            [
              { id: 'slots', label: '1. Contiguous Slots' },
              { id: 'dynamic', label: '2. Dynamic Resizing' },
              { id: 'grid', label: '3. 2D Matrix Grid' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              style={{
                padding: '0.35rem 0.78rem',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: tab === t.id ? 700 : 500,
                background: tab === t.id ? 'rgb(var(--surface))' : 'transparent',
                color: tab === t.id ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
                border: tab === t.id ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setItems(START_ITEMS);
            setSelectedIdx(2);
            setHighlightedIdx(2);
            setShiftedIndices([]);
            setMessage('Reset contiguous array slots.');
            setDynItems([10, 20, 30]);
            setDynCapacity(4);
            setJustDoubled(false);
            setCopyCount(0);
            setGridCell({ r: 1, c: 2 });
          }}
          className="ui-chip"
          style={{ padding: '0.32rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'slots' && (
        <>
          <div
            className="sketch-border-soft"
            style={{
              padding: '1.2rem 0.85rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.6rem',
            }}
          >
            {items.map((val, idx) => {
              const isSelected = idx === selectedIdx;
              const isShifted = shiftedIndices.includes(idx);
              const isNew = idx === highlightedIdx && shiftedIndices.length > 0;
              return (
                <button
                  key={`${val}-${idx}`}
                  type="button"
                  onClick={() => handleJump(idx)}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>
                    [{idx}]
                  </span>
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '10px',
                      border: `2.2px solid ${
                        isNew
                          ? 'rgb(var(--done-stroke))'
                          : isShifted
                            ? 'rgb(var(--gold-stroke))'
                            : isSelected
                              ? 'rgb(var(--accent))'
                              : 'rgb(var(--ink) / 0.22)'
                      }`,
                      background: isNew
                        ? 'rgb(var(--done-bg))'
                        : isShifted
                          ? 'rgb(var(--gold-bg))'
                          : isSelected
                            ? 'rgb(var(--active-bg))'
                            : 'rgb(var(--idle-bg))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '18px',
                      fontWeight: 800,
                      transform: isSelected ? 'scale(1.07)' : 'scale(1)',
                      transition: 'all 200ms ease',
                    }}
                  >
                    {val}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '9.5px',
                      fontWeight: 700,
                      color: isShifted ? 'rgb(var(--gold-stroke))' : isSelected ? 'rgb(var(--accent))' : 'transparent',
                    }}
                  >
                    {isShifted ? '⇄ shifted' : isSelected ? '▲ index' : '·'}
                  </span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => handleInsertAt(selectedIdx)} className="cc-btn-solid" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
              <Plus size={13} /> Insert at [{selectedIdx}]
            </button>
            <button type="button" onClick={() => handleInsertAt(items.length)} className="cc-btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
              <Zap size={13} /> Append at End (0 shifts)
            </button>
            <button type="button" onClick={() => handleDeleteAt(selectedIdx)} className="cc-btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
              <Trash2 size={13} /> Delete [{selectedIdx}]
            </button>
          </div>

          <div className="sketch-border-soft" style={{ padding: '0.65rem 0.9rem', background: 'rgb(var(--surface-alt))', fontSize: '12.5px' }}>
            {message}
          </div>
        </>
      )}

      {tab === 'dynamic' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={handleDynamicAppend}
              disabled={dynItems.length >= 10}
              className="cc-btn-solid"
              style={{ padding: '0.42rem 0.9rem', fontSize: '12.5px', opacity: dynItems.length >= 10 ? 0.5 : 1 }}
            >
              <Plus size={14} /> Append Item #{dynItems.length + 1}
            </button>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
              <span className="ui-chip">Used: {dynItems.length}</span>
              <span className="ui-chip" style={{ borderColor: 'rgb(var(--accent))', color: 'rgb(var(--accent))', fontWeight: 700 }}>
                Capacity: {dynCapacity}
              </span>
              <span className="ui-chip">Resize Copies: {copyCount}</span>
            </div>
          </div>

          <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', justifyContent: 'center' }}>
              {Array.from({ length: dynCapacity }, (_, i) => {
                const filled = i < dynItems.length;
                const isNewest = i === dynItems.length - 1;
                return (
                  <div
                    key={i}
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '9px',
                      border: `2px ${filled ? 'solid' : 'dashed'} ${
                        isNewest
                          ? 'rgb(var(--done-stroke))'
                          : filled
                            ? 'rgb(var(--accent2))'
                            : 'rgb(var(--ink) / 0.2)'
                      }`,
                      background: isNewest
                        ? 'rgb(var(--done-bg))'
                        : filled
                          ? 'rgb(var(--read-bg))'
                          : 'transparent',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800,
                      fontSize: '13.5px',
                    }}
                  >
                    <span>{filled ? dynItems[i] : 'free'}</span>
                    <span style={{ fontSize: '9px', fontWeight: 500, color: 'rgb(var(--mute))' }}>[{i}]</span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: '0.6rem 0.85rem',
                borderRadius: '7px',
                background: justDoubled ? 'rgb(var(--active-bg))' : 'rgb(var(--surface-alt))',
                border: `1px solid ${justDoubled ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.1)'}`,
                fontSize: '12.5px',
                fontWeight: justDoubled ? 700 : 500,
                color: justDoubled ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
              }}
            >
              {justDoubled
                ? `CAPACITY DOUBLED (${dynCapacity / 2} → ${dynCapacity})! Allocated a fresh 2× row, copied existing items over, and now the next ${dynCapacity - dynItems.length} appends are completely free!`
                : dynItems.length === dynCapacity
                  ? `Row is FULL (${dynItems.length}/${dynCapacity})! Click Append once more to trigger automatic 2× Capacity Doubling.`
                  : `Plenty of spare reserved slots (${dynCapacity - dynItems.length} free) → Appending takes 1 instant O(1) step!`}
            </div>
          </div>
        </div>
      )}

      {tab === 'grid' && (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
            Click any cell in this <strong>3 × 4 Grid</strong> to see its <strong>(Row, Col)</strong> address and where it lives in flat 1D memory:
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'center' }}>
            {/* 2D Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'center' }}>
              {Array.from({ length: ROWS }, (_, r) => (
                <div key={r} style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', width: '36px' }}>
                    R{r}
                  </span>
                  {Array.from({ length: COLS }, (_, c) => {
                    const active = r === gridCell.r && c === gridCell.c;
                    const idx = r * COLS + c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setGridCell({ r, c })}
                        style={{
                          width: '54px',
                          height: '46px',
                          borderRadius: '8px',
                          border: `2px solid ${active ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.18)'}`,
                          background: active ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '12px',
                          fontWeight: active ? 800 : 600,
                          color: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink))',
                        }}
                      >
                        ({r},{c})
                        <div style={{ fontSize: '9px', opacity: 0.7 }}>#{idx}</div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Flat Memory Explanation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'rgb(var(--done-stroke))' }}>
                Selected Cell: Row {gridCell.r}, Col {gridCell.c}
              </div>
              <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))', lineHeight: 1.5 }}>
                Computer memory is actually one long straight line! A 2D grid lays rows back-to-back using:
              </div>
              <div
                style={{
                  padding: '0.55rem 0.75rem',
                  borderRadius: '8px',
                  background: 'rgb(var(--surface))',
                  border: '1px solid rgb(var(--ink) / 0.14)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  flexWrap: 'wrap',
                }}
              >
                <span>Row × {COLS} + Col</span>
                <ArrowRight size={13} />
                <span>
                  {gridCell.r} × {COLS} + {gridCell.c} = Slot #{flatIndex}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
