import React, { useState } from 'react';
import { ArrowLeftRight, Lock, RotateCcw } from 'lucide-react';

const SLICE_WORD = 'ALGORITHM';

export const StringsPlayground: React.FC = () => {
  const [tab, setTab] = useState<'codes' | 'slice' | 'immutable'>('codes');

  // Tab 1: Character encoding
  const [word, setWord] = useState<string>('Code!');
  const cleanWord = word.length > 0 ? word.slice(0, 9) : 'A';
  const normalized = cleanWord.toLowerCase().replace(/[^a-z0-9]/g, '');
  const isPalindrome = normalized.length > 1 && normalized === normalized.split('').reverse().join('');

  // Tab 2: Interactive Slicing Window
  const [sliceStart, setSliceStart] = useState<number>(2);
  const [sliceEnd, setSliceEnd] = useState<number>(6);
  const [reversed, setReversed] = useState<boolean>(false);

  // Tab 3: Immutable string lock
  const [originalWord] = useState<string>('CATS');
  const [mintCount, setMintCount] = useState<number>(0);
  const replacements = ['BATS', 'HATS', 'MATS'];
  const mintedWord = mintCount > 0 ? replacements[(mintCount - 1) % replacements.length] : null;

  const safeStart = Math.min(sliceStart, sliceEnd);
  const safeEnd = Math.max(sliceStart, sliceEnd);
  const rawSlice = SLICE_WORD.slice(safeStart, safeEnd);
  const finalSlice = reversed ? rawSlice.split('').reverse().join('') : rawSlice;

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
              { id: 'codes', label: '1. Character Codes' },
              { id: 'slice', label: '2. Live Slicing Window' },
              { id: 'immutable', label: '3. Immutability Lock' },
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
            setWord('Code!');
            setSliceStart(2);
            setSliceEnd(6);
            setReversed(false);
            setMintCount(0);
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'codes' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Type any text:</span>
              <input
                type="text"
                maxLength={9}
                value={word}
                onChange={(e) => setWord(e.target.value)}
                style={{
                  width: '135px',
                  padding: '0.35rem 0.6rem',
                  borderRadius: '6px',
                  border: '1.5px solid rgb(var(--accent2))',
                  background: 'rgb(var(--surface))',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13.5px',
                  fontWeight: 700,
                }}
              />
              {['Code!', 'LEVEL', 'AbC12'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setWord(preset)}
                  className="ui-chip"
                  style={{ padding: '0.26rem 0.6rem', fontWeight: 700 }}
                >
                  "{preset}"
                </button>
              ))}
            </div>
            {isPalindrome && (
              <span
                className="ui-chip"
                style={{
                  borderColor: 'rgb(var(--done-stroke))',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                  fontWeight: 700,
                }}
              >
                Mirror Match: Palindrome!
              </span>
            )}
          </div>

          <div
            className="sketch-border-soft"
            style={{
              padding: '1.1rem 0.85rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.55rem',
            }}
          >
            {cleanWord.split('').map((ch, idx) => {
              const code = ch.charCodeAt(0);
              const isUpper = code >= 65 && code <= 90;
              const isLower = code >= 97 && code <= 122;
              return (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>
                    [{idx}]
                  </span>
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '9px',
                      border: `2px solid ${
                        isUpper ? 'rgb(var(--accent))' : isLower ? 'rgb(var(--accent2))' : 'rgb(var(--done-stroke))'
                      }`,
                      background: isUpper
                        ? 'rgb(var(--active-bg))'
                        : isLower
                          ? 'rgb(var(--read-bg))'
                          : 'rgb(var(--done-bg))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '20px',
                      fontWeight: 800,
                    }}
                  >
                    {ch === ' ' ? '␣' : ch}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--sketch))' }}>
                    #{code}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))', background: 'rgb(var(--surface-alt))', padding: '0.6rem 0.85rem', borderRadius: '8px' }}>
            Notice how uppercase <strong>A–Z</strong> live at codes <strong>65–90</strong> while lowercase <strong>a–z</strong> live exactly <strong>+32</strong> higher at <strong>97–122</strong>!
          </div>
        </div>
      )}

      {tab === 'slice' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div
            className="sketch-border-soft"
            style={{
              padding: '1.1rem 0.85rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.45rem' }}>
              {SLICE_WORD.split('').map((ch, idx) => {
                const inside = idx >= safeStart && idx < safeEnd;
                return (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: inside ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))', fontWeight: inside ? 800 : 500 }}>
                      [{idx}]
                    </span>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '8px',
                        border: `2px solid ${inside ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.16)'}`,
                        background: inside ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))',
                        color: inside ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
                        opacity: inside ? 1 : 0.45,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '17px',
                        fontWeight: 800,
                        transform: inside ? 'translateY(-3px)' : 'none',
                        transition: 'all 180ms ease',
                      }}
                    >
                      {ch}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, marginBottom: '0.25rem' }}>
                  Start Index (Inclusive): <strong>{safeStart}</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={SLICE_WORD.length - 1}
                  value={sliceStart}
                  onChange={(e) => setSliceStart(Number(e.target.value))}
                  className="scrubber"
                />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, marginBottom: '0.25rem' }}>
                  End Index (Exclusive): <strong>{safeEnd}</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={SLICE_WORD.length}
                  value={sliceEnd}
                  onChange={(e) => setSliceEnd(Number(e.target.value))}
                  className="scrubber"
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', paddingTop: '0.5rem', borderTop: '1px dashed rgb(var(--ink) / 0.14)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px', fontWeight: 800 }}>
                Slice [{safeStart} : {safeEnd}) →{' '}
                <span style={{ color: 'rgb(var(--done-stroke))' }}>"{finalSlice}"</span>{' '}
                <span style={{ fontSize: '11px', color: 'rgb(var(--mute))', fontWeight: 500 }}>
                  (length {finalSlice.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setReversed((r) => !r)}
                className="ui-chip"
                style={{
                  padding: '0.32rem 0.7rem',
                  fontWeight: 700,
                  borderColor: reversed ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.16)',
                  background: reversed ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                  color: reversed ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                }}
              >
                <ArrowLeftRight size={12} /> {reversed ? 'Reversed ON' : 'Reverse Slice'}
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'immutable' && (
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
          <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))', textAlign: 'center', maxWidth: '540px' }}>
            Strings are <strong>sealed rows of character tiles</strong>. Changing slot <strong>[0]</strong> never edits the original — it allocates a brand-new copy in memory!
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
            <span className="ui-chip" style={{ fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--mute))' }}>
              <Lock size={11} /> Original Sealed String (Address 0x20)
            </span>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {originalWord.split('').map((ch, idx) => (
                <div
                  key={idx}
                  style={{
                    width: '48px',
                    height: '48px',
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
            onClick={() => setMintCount((c) => c + 1)}
            className="cc-btn-solid"
            style={{ padding: '0.42rem 0.95rem', fontSize: '12.5px' }}
          >
            Replace First Letter → Mint New String Copy
          </button>

          {mintedWord && (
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
                Fresh Copy #{mintCount} Minted at Address 0x{20 + mintCount * 4} (Original "{originalWord}" Untouched!)
              </span>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                {mintedWord.split('').map((ch, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: '48px',
                      height: '48px',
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
