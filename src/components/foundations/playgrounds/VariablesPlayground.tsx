import React, { useState } from 'react';
import { ArrowRight, Copy, Link2, RotateCcw } from 'lucide-react';

type DataTypeKind = 'Number' | 'Text' | 'Boolean' | 'Empty';

interface LockerSlot {
  addr: string;
  label: string;
  value: string;
  type: DataTypeKind;
}

const INITIAL_LOCKERS: LockerSlot[] = [
  { addr: '0x01', label: 'score', value: '42', type: 'Number' },
  { addr: '0x02', label: 'player', value: '"Maya"', type: 'Text' },
  { addr: '0x03', label: 'isReady', value: 'TRUE', type: 'Boolean' },
  { addr: '0x04', label: 'bonus', value: 'EMPTY', type: 'Empty' },
];

const TYPE_STYLES: Record<DataTypeKind, { bg: string; border: string; text: string }> = {
  Number: { bg: 'rgb(var(--active-bg))', border: 'rgb(var(--accent))', text: 'rgb(var(--accent))' },
  Text: { bg: 'rgb(var(--read-bg))', border: 'rgb(var(--accent2))', text: 'rgb(var(--accent2))' },
  Boolean: { bg: 'rgb(var(--done-bg))', border: 'rgb(var(--done-stroke))', text: 'rgb(var(--done-stroke))' },
  Empty: { bg: 'rgb(var(--idle-bg))', border: 'rgb(var(--ink) / 0.25)', text: 'rgb(var(--mute))' },
};

export const VariablesPlayground: React.FC = () => {
  const [mode, setMode] = useState<'lockers' | 'aliasing'>('lockers');
  const [lockers, setLockers] = useState<LockerSlot[]>(INITIAL_LOCKERS);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  // Copy vs Alias demo state
  const [linkMode, setLinkMode] = useState<'copy' | 'alias'>('copy');
  const [boxA, setBoxA] = useState<string[]>(['Red', 'Blue']);
  const [boxB, setBoxB] = useState<string[]>(['Red', 'Blue']);
  const [lastAction, setLastAction] = useState<string>(
    'Click "+ Add Gold to B" below to see whether A stays separate or changes together!'
  );

  const updateSelected = (value: string, type: DataTypeKind) => {
    setLockers((prev) =>
      prev.map((slot, i) => (i === selectedIdx ? { ...slot, value, type } : slot))
    );
  };

  const handleToggleLinkMode = (next: 'copy' | 'alias') => {
    setLinkMode(next);
    const fresh = ['Red', 'Blue'];
    setBoxA(fresh);
    setBoxB([...fresh]);
    setLastAction(
      next === 'copy'
        ? 'Copy Mode: B got its OWN duplicate locker. Changing B will NOT touch A.'
        : 'Shared Alias Mode: Both A and B point to Locker 0x10. Changing B changes A too!'
    );
  };

  const handleAddToB = (color: string) => {
    if (linkMode === 'alias') {
      const next = [...boxA, color].slice(0, 5);
      setBoxA(next);
      setBoxB(next);
      setLastAction(`Added "${color}" via Label B → Locker 0x10 updated, so Label A ALSO sees "${color}"!`);
    } else {
      const nextB = [...boxB, color].slice(0, 5);
      setBoxB(nextB);
      setLastAction(`Added "${color}" to Label B (0x11) → Label A (0x10) stayed untouched!`);
    }
  };

  const activeLocker = lockers[selectedIdx];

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
            onClick={() => setMode('lockers')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: mode === 'lockers' ? 700 : 500,
              background: mode === 'lockers' ? 'rgb(var(--surface))' : 'transparent',
              color: mode === 'lockers' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: mode === 'lockers' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Memory Locker Wall
          </button>
          <button
            type="button"
            onClick={() => setMode('aliasing')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: mode === 'aliasing' ? 700 : 500,
              background: mode === 'aliasing' ? 'rgb(var(--surface))' : 'transparent',
              color: mode === 'aliasing' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: mode === 'aliasing' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Copy vs. Shared Alias
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setLockers(INITIAL_LOCKERS);
            setSelectedIdx(0);
            handleToggleLinkMode(linkMode);
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {mode === 'lockers' ? (
        <>
          {/* Memory Wall */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '0.8rem',
            }}
          >
            {lockers.map((slot, idx) => {
              const st = TYPE_STYLES[slot.type];
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={slot.addr}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '0.85rem',
                    borderRadius: '10px',
                    border: `2px solid ${isSelected ? st.border : 'rgb(var(--ink) / 0.14)'}`,
                    background: isSelected ? st.bg : 'rgb(var(--paper))',
                    transform: isSelected ? 'translateY(-2px)' : 'none',
                    transition: 'all 180ms ease',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>
                      {slot.addr}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: '4px',
                        background: st.bg,
                        color: st.text,
                        border: `1px solid ${st.border}`,
                      }}
                    >
                      {slot.type}
                    </span>
                  </div>

                  {/* Sticky Note Label */}
                  <div style={{ fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
                    Label: <strong style={{ color: 'rgb(var(--ink))', fontFamily: 'var(--font-mono)' }}>{slot.label}</strong>
                  </div>

                  {/* Inside Locker Value */}
                  <div
                    style={{
                      padding: '0.55rem 0.6rem',
                      borderRadius: '7px',
                      background: 'rgb(var(--surface))',
                      border: '1px dashed rgb(var(--ink) / 0.2)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '15px',
                      fontWeight: 800,
                      textAlign: 'center',
                      color: slot.type === 'Empty' ? 'rgb(var(--mute))' : 'rgb(var(--ink))',
                    }}
                  >
                    {slot.value}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Reassign Controls */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '0.9rem 1rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
              Selected locker <strong style={{ fontFamily: 'var(--font-mono)' }}>{activeLocker.label}</strong> ({activeLocker.addr}) — click a value tile to store a new value &amp; shape inside it:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {[
                { val: '100', type: 'Number' as DataTypeKind },
                { val: '-7.5', type: 'Number' as DataTypeKind },
                { val: '"Hello"', type: 'Text' as DataTypeKind },
                { val: '"Ada"', type: 'Text' as DataTypeKind },
                { val: 'TRUE', type: 'Boolean' as DataTypeKind },
                { val: 'FALSE', type: 'Boolean' as DataTypeKind },
                { val: 'EMPTY', type: 'Empty' as DataTypeKind },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => updateSelected(preset.val, preset.type)}
                  className="ui-chip"
                  style={{
                    padding: '0.3rem 0.65rem',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    borderColor: TYPE_STYLES[preset.type].border,
                    background: TYPE_STYLES[preset.type].bg,
                    color: TYPE_STYLES[preset.type].text,
                  }}
                >
                  Store {preset.val} ({preset.type})
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Copy vs Alias Toggle */}
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => handleToggleLinkMode('copy')}
              className="ui-chip"
              style={{
                padding: '0.42rem 0.85rem',
                fontSize: '12px',
                fontWeight: 700,
                borderColor: linkMode === 'copy' ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.15)',
                background: linkMode === 'copy' ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
                color: linkMode === 'copy' ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
              }}
            >
              <Copy size={13} /> Independent Copy (2 Lockers)
            </button>
            <button
              type="button"
              onClick={() => handleToggleLinkMode('alias')}
              className="ui-chip"
              style={{
                padding: '0.42rem 0.85rem',
                fontSize: '12px',
                fontWeight: 700,
                borderColor: linkMode === 'alias' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.15)',
                background: linkMode === 'alias' ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
                color: linkMode === 'alias' ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
              }}
            >
              <Link2 size={13} /> Shared Alias (1 Locker, 2 Labels)
            </button>
          </div>

          {/* Visual Diagram */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '1.1rem',
              background: 'rgb(var(--paper))',
              display: 'grid',
              gridTemplateColumns: '1fr auto 1.4fr',
              gap: '1rem',
              alignItems: 'center',
            }}
          >
            {/* Labels column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div
                style={{
                  padding: '0.55rem 0.85rem',
                  borderRadius: '8px',
                  border: '2px solid rgb(var(--accent2))',
                  background: 'rgb(var(--read-bg))',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '13px',
                  textAlign: 'center',
                }}
              >
                Label A
              </div>
              <div
                style={{
                  padding: '0.55rem 0.85rem',
                  borderRadius: '8px',
                  border: '2px solid rgb(var(--accent))',
                  background: 'rgb(var(--active-bg))',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '13px',
                  textAlign: 'center',
                }}
              >
                Label B
              </div>
            </div>

            {/* Arrow connectors SVG */}
            <svg width="96" height="118" viewBox="0 0 96 118" style={{ display: 'block' }}>
              <defs>
                <marker id="var-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="rgb(var(--accent2))" />
                </marker>
                <marker id="var-arrow-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="rgb(var(--accent))" />
                </marker>
              </defs>
              {linkMode === 'copy' ? (
                <>
                  <path d="M 4 26 L 88 26" stroke="rgb(var(--accent2))" strokeWidth="2.4" fill="none" markerEnd="url(#var-arrow-blue)" />
                  <path d="M 4 92 L 88 92" stroke="rgb(var(--accent))" strokeWidth="2.4" fill="none" markerEnd="url(#var-arrow-orange)" />
                </>
              ) : (
                <>
                  <path d="M 4 26 Q 48 26 88 56" stroke="rgb(var(--accent2))" strokeWidth="2.4" fill="none" markerEnd="url(#var-arrow-blue)" />
                  <path d="M 4 92 Q 48 92 88 62" stroke="rgb(var(--accent))" strokeWidth="2.4" fill="none" markerEnd="url(#var-arrow-orange)" />
                </>
              )}
            </svg>

            {/* Lockers column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  padding: '0.7rem 0.85rem',
                  borderRadius: '9px',
                  border: `2px solid ${linkMode === 'alias' ? 'rgb(var(--accent))' : 'rgb(var(--accent2))'}`,
                  background: 'rgb(var(--surface))',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))', marginBottom: '0.4rem' }}>
                  Locker 0x10 {linkMode === 'alias' ? '· SHARED BY A & B' : '· OWNED BY A'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {boxA.map((item, i) => (
                    <span key={i} className="ui-chip" style={{ fontWeight: 700 }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {linkMode === 'copy' && (
                <div
                  style={{
                    padding: '0.7rem 0.85rem',
                    borderRadius: '9px',
                    border: '2px solid rgb(var(--accent))',
                    background: 'rgb(var(--surface))',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))', marginBottom: '0.4rem' }}>
                    Locker 0x11 · SEPARATE COPY FOR B
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {boxB.map((item, i) => (
                      <span key={i} className="ui-chip" style={{ fontWeight: 700 }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.65rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => handleAddToB('Gold')}
                className="cc-btn-solid"
                style={{ padding: '0.42rem 0.85rem', fontSize: '12px' }}
              >
                + Add Gold to B <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => handleAddToB('Green')}
                className="cc-btn-outline"
                style={{ padding: '0.42rem 0.85rem', fontSize: '12px' }}
              >
                + Add Green to B
              </button>
            </div>
            <span style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))', fontWeight: 500 }}>
              {lastAction}
            </span>
          </div>
        </>
      )}
    </div>
  );
};
