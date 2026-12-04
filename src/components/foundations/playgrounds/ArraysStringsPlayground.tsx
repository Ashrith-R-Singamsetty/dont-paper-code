import React, { useState } from 'react';
import { Lock, Plus, RotateCcw, Trash2, Zap } from 'lucide-react';

const START_ITEMS = ['A', 'B', 'C', 'D', 'E'];

export const ArraysStringsPlayground: React.FC = () => {
  const [tab, setTab] = useState<'array' | 'string'>('array');
  const [items, setItems] = useState<string[]>(START_ITEMS);
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [shiftedIndices, setShiftedIndices] = useState<number[]>([]);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(2);
  const [message, setMessage] = useState<string>(
    'Click any numbered slot for an instant 1-step jump, or Insert / Delete at that slot to see domino shifts!'
  );

  // Immutable string demo
  const [originalWord] = useState<string>('CATS');
  const [copiedWord, setCopiedWord] = useState<string | null>(null);

  const handleJump = (idx: number) => {
    setSelectedIdx(idx);
    setHighlightedIdx(idx);
    setShiftedIndices([]);
    setMessage(
      `Instant Jump! Slot [${idx}] = "${items[idx]}" reached directly via (Start + ${idx}) in just 1 step — zero scanning!`
    );
  };

  const handleInsertAt = (idx: number) => {
    if (items.length >= 8) {
      setMessage('Parking row is full (max 8 slots for this demo) — delete an item or reset.');
      return;
    }
    const newVal = String.fromCharCode(88 + (items.length % 3)); // X, Y, Z
    const shifts = items.length - idx;
    const next = [...items.slice(0, idx), newVal, ...items.slice(idx)];
    setItems(next);
    setSelectedIdx(idx);
    setHighlightedIdx(idx);
    setShiftedIndices(Array.from({ length: shifts }, (_, k) => idx + 1 + k));
    setMessage(
      shifts === 0
        ? `Appended "${newVal}" at the end [${idx}] → 0 items had to shift! (Fast O(1))`
        : `Inserted "${newVal}" at [${idx}] → forced ${shifts} trailing item${shifts > 1 ? 's' : ''} to shift right! (O(N) Domino Shift)`
    );
  };

  const handleDeleteAt = (idx: number) => {
    if (items.length <= 2) {
      setMessage('Keep at least 2 items in the parking row.');
      return;
    }
    const removed = items[idx];
    const shifts = items.length - 1 - idx;
    const next = [...items.slice(0, idx), ...items.slice(idx + 1)];
    setItems(next);
    const nextSel = Math.min(idx, next.length - 1);
    setSelectedIdx(nextSel);
    setHighlightedIdx(null);
    setShiftedIndices(Array.from({ length: shifts }, (_, k) => idx + k));
    setMessage(
      shifts === 0
        ? `Removed "${removed}" from the end → 0 shifts needed! (Fast O(1))`
        : `Removed "${removed}" from [${idx}] → ${shifts} trailing item${shifts > 1 ? 's' : ''} shifted left to close the gap! (O(N))`
    );
  };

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
            onClick={() => setTab('array')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'array' ? 700 : 500,
              background: tab === 'array' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'array' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'array' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Contiguous Array Slots
          </button>
          <button
            type="button"
            onClick={() => setTab('string')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'string' ? 700 : 500,
              background: tab === 'string' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'string' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'string' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. String Immutability Lock
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setItems(START_ITEMS);
            setSelectedIdx(2);
            setHighlightedIdx(2);
            setShiftedIndices([]);
            setCopiedWord(null);
            setMessage('Reset to initial 5 contiguous slots.');
          }}
          className="ui-chip"
          style={{ padding: '0.32rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'array' ? (
        <>
          {/* Parking Row */}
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
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>
                    slot [{idx}]
                  </span>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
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
                      transform: isSelected ? 'scale(1.08)' : 'scale(1)',
                      transition: 'all 220ms ease',
                    }}
                  >
                    {val}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '9.5px',
                      fontWeight: 700,
                      color: isShifted
                        ? 'rgb(var(--gold-stroke))'
                        : isSelected
                          ? 'rgb(var(--accent))'
                          : 'transparent',
                    }}
                  >
                    {isShifted ? '⇄ shifted' : isSelected ? '▲ selected' : '·'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => handleInsertAt(selectedIdx)}
              className="cc-btn-solid"
              style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}
            >
              <Plus size={13} /> Insert at slot [{selectedIdx}]
            </button>
            <button
              type="button"
              onClick={() => handleInsertAt(items.length)}
              className="cc-btn-outline"
              style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}
            >
              <Zap size={13} /> Append at End (0 shifts)
            </button>
            <button
              type="button"
              onClick={() => handleDeleteAt(selectedIdx)}
              className="cc-btn-outline"
              style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}
            >
              <Trash2 size={13} /> Delete slot [{selectedIdx}]
            </button>
          </div>

          <div
            className="sketch-border-soft"
            style={{
              padding: '0.65rem 0.9rem',
              background: 'rgb(var(--surface-alt))',
              fontSize: '12.5px',
              color: 'rgb(var(--ink))',
            }}
          >
            {message}
          </div>
        </>
      ) : (
        <div
          className="sketch-border-soft"
          style={{
            padding: '1.15rem',
            background: 'rgb(var(--paper))',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))', textAlign: 'center', maxWidth: '520px' }}>
            Text strings are <strong>sealed rows of character tiles</strong>. You cannot overwrite tile <code style={{ fontFamily: 'var(--font-mono)' }}>[0]</code> in place — changing <code style={{ fontFamily: 'var(--font-mono)' }}>"C"</code> to <code style={{ fontFamily: 'var(--font-mono)' }}>"B"</code> mints a brand-new string copy!
          </div>

          {/* Original Sealed String */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
            <span className="ui-chip" style={{ fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--mute))' }}>
              <Lock size={11} /> Original String (Sealed in Memory)
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {originalWord.split('').map((ch, idx) => (
                <div
                  key={idx}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '9px',
                    border: '2px solid rgb(var(--ink) / 0.25)',
                    background: 'rgb(var(--idle-bg))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '18px',
                    fontWeight: 800,
                  }}
                >
                  {ch}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCopiedWord(copiedWord === 'BATS' ? 'HATS' : 'BATS')}
            className="cc-btn-solid"
            style={{ padding: '0.42rem 0.9rem', fontSize: '12.5px' }}
          >
            Replace first letter → Create New Copy
          </button>

          {copiedWord && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
              <span
                className="ui-chip"
                style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  borderColor: 'rgb(var(--done-stroke))',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                }}
              >
                Brand-New String Minted (Original "CATS" Untouched!)
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {copiedWord.split('').map((ch, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '9px',
                      border: `2px solid ${idx === 0 ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent2))'}`,
                      background: idx === 0 ? 'rgb(var(--done-bg))' : 'rgb(var(--read-bg))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '18px',
                      fontWeight: 800,
                    }}
                  >
                    {ch}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
