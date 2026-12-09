import React, { useState } from 'react';
import { ArrowRight, HardDrive, Power, RotateCcw, Save, Trash2, Zap } from 'lucide-react';

export const MemoryIoAsyncPlayground: React.FC = () => {
  const [tab, setTab] = useState<'heap' | 'files' | 'async'>('heap');

  // Tab 1: Stack vs Heap + Garbage Collector
  const [refLinked, setRefLinked] = useState<boolean>(true);
  const [heapCollected, setHeapCollected] = useState<boolean>(false);

  // Tab 2: RAM vs Disk File Persistence
  const [ramDraft, setRamDraft] = useState<string>('High Score: 950');
  const [diskSaved, setDiskSaved] = useState<string>('High Score: 400');
  const [fileNote, setFileNote] = useState<string>(
    'Try hitting "Power Off / Restart" BEFORE vs. AFTER saving your RAM note to the Disk File!'
  );

  // Tab 3: Sync vs Async Kitchen
  const [asyncMode, setAsyncMode] = useState<boolean>(false);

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
              { id: 'heap', label: '1. Stack vs. Heap & GC' },
              { id: 'files', label: '2. RAM vs. Disk Files' },
              { id: 'async', label: '3. Sync vs. Async Kitchen' },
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
            setRefLinked(true);
            setHeapCollected(false);
            setRamDraft('High Score: 950');
            setDiskSaved('High Score: 400');
            setFileNote('Reset RAM and Disk states.');
            setAsyncMode(false);
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'heap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem', alignItems: 'center' }}>
            {/* Stack Desk */}
            <div className="sketch-border-soft" style={{ padding: '0.95rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent2))' }}>
                STACK (FAST LOCAL WORKBENCH)
              </span>
              <div style={{ padding: '0.5rem 0.7rem', borderRadius: '7px', background: 'rgb(var(--surface))', border: '1px solid rgb(var(--ink) / 0.14)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                level = <strong>5</strong> (lives directly here)
              </div>
              <div
                style={{
                  padding: '0.5rem 0.7rem',
                  borderRadius: '7px',
                  background: refLinked ? 'rgb(var(--read-bg))' : 'rgb(var(--surface-alt))',
                  border: `1.5px solid ${refLinked ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.2)'}`,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>heroRef</span>
                <strong>{refLinked ? '→ Addr 0xH1' : 'EMPTY'}</strong>
              </div>
            </div>

            {/* Heap Warehouse */}
            <div className="sketch-border-soft" style={{ padding: '0.95rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent))' }}>
                HEAP (BIG DYNAMIC WAREHOUSE)
              </span>

              {heapCollected ? (
                <div style={{ padding: '1rem', borderRadius: '8px', border: '1.5px dashed rgb(var(--done-stroke))', background: 'rgb(var(--done-bg))', textAlign: 'center', fontSize: '12.5px', fontWeight: 700, color: 'rgb(var(--done-stroke))' }}>
                  ✓ Swept Clean! Memory at 0xH1 is free for new objects.
                </div>
              ) : (
                <div
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: `2px ${refLinked ? 'solid' : 'dashed'} ${refLinked ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))'}`,
                    background: refLinked ? 'rgb(var(--done-bg))' : 'rgb(var(--dead-bg))',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: refLinked ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))' }}>
                    0xH1 · {refLinked ? 'REACHABLE (ALIVE)' : 'UNREACHABLE GARBAGE!'}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 700 }}>
                    Hero Object &#123; Name: "Maya", Items: [...] &#125;
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button
              type="button"
              disabled={!refLinked}
              onClick={() => setRefLinked(false)}
              className="cc-btn-outline"
              style={{ padding: '0.4rem 0.85rem', fontSize: '12px', opacity: !refLinked ? 0.45 : 1 }}
            >
              1. Drop Stack Pointer (heroRef = EMPTY)
            </button>
            <button
              type="button"
              disabled={refLinked || heapCollected}
              onClick={() => setHeapCollected(true)}
              className="cc-btn-solid"
              style={{ padding: '0.4rem 0.85rem', fontSize: '12px', opacity: refLinked || heapCollected ? 0.45 : 1 }}
            >
              <Trash2 size={13} /> 2. Run Garbage Collector Sweep
            </button>
          </div>
        </div>
      )}

      {tab === 'files' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
            <div className="sketch-border-soft" style={{ padding: '0.95rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent))' }}>
                RAM (FAST · WIPES ON POWER OFF)
              </span>
              <div style={{ padding: '0.65rem', borderRadius: '7px', background: 'rgb(var(--active-bg))', fontFamily: 'var(--font-mono)', fontSize: '13.5px', fontWeight: 800 }}>
                {ramDraft || '(EMPTY — wiped on restart!)'}
              </div>
            </div>

            <div className="sketch-border-soft" style={{ padding: '0.95rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--done-stroke))', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <HardDrive size={12} /> DISK FILE "save.txt" (PERMANENT)
              </span>
              <div style={{ padding: '0.65rem', borderRadius: '7px', background: 'rgb(var(--done-bg))', fontFamily: 'var(--font-mono)', fontSize: '13.5px', fontWeight: 800, color: 'rgb(var(--done-stroke))' }}>
                {diskSaved}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => {
                if (!ramDraft) {
                  setRamDraft(diskSaved);
                  setFileNote('Opened "save.txt" → Read data back into RAM → Closed file safely!');
                } else {
                  setDiskSaved(ramDraft);
                  setFileNote('3-Step File Flow: Open "save.txt" → Write RAM value → Close file! Safe from power loss.');
                }
              }}
              className="cc-btn-solid"
              style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}
            >
              <Save size={13} /> {ramDraft ? 'Save RAM → Disk File' : 'Reload Disk File → RAM'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRamDraft('');
                setFileNote('POWER OFF & RESTART! Volatile RAM was completely wiped, while Disk File "save.txt" survived!');
              }}
              className="ui-chip"
              style={{ padding: '0.4rem 0.78rem', fontWeight: 700, borderColor: 'rgb(var(--dead-stroke))', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))' }}
            >
              <Power size={13} /> Simulate Power Off / Restart
            </button>
          </div>

          <div style={{ padding: '0.65rem 0.85rem', borderRadius: '8px', background: 'rgb(var(--surface-alt))', fontSize: '12.5px' }}>
            {fileNote}
          </div>
        </div>
      )}

      {tab === 'async' && (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setAsyncMode(false)}
                className="ui-chip"
                style={{
                  padding: '0.38rem 0.78rem',
                  fontWeight: 700,
                  borderColor: !asyncMode ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                  background: !asyncMode ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                  color: !asyncMode ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                }}
              >
                Synchronous (Blocking Wait)
              </button>
              <button
                type="button"
                onClick={() => setAsyncMode(true)}
                className="ui-chip"
                style={{
                  padding: '0.38rem 0.78rem',
                  fontWeight: 700,
                  borderColor: asyncMode ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
                  background: asyncMode ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
                  color: asyncMode ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink))',
                }}
              >
                <Zap size={12} /> Asynchronous (Non-Blocking)
              </button>
            </div>

            <span
              className="ui-chip"
              style={{
                fontWeight: 800,
                borderColor: asyncMode ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent))',
                background: asyncMode ? 'rgb(var(--done-bg))' : 'rgb(var(--active-bg))',
                color: asyncMode ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent))',
              }}
            >
              Total Time: {asyncMode ? '4 seconds' : '9 seconds'}
            </span>
          </div>

          {/* Visual Timeline Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {[
              { name: 'Order #1 (3s Oven)', syncLeft: 0, asyncLeft: 0, width: 33, color: '#2563eb' },
              { name: 'Order #2 (3s Oven)', syncLeft: 33, asyncLeft: 8, width: 33, color: '#d97706' },
              { name: 'Order #3 (3s Oven)', syncLeft: 66, asyncLeft: 16, width: 33, color: '#16a34a' },
            ].map((ord) => (
              <div key={ord.name} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', alignItems: 'center', gap: '0.65rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 700 }}>{ord.name}</span>
                <div style={{ height: '24px', borderRadius: '6px', background: 'rgb(var(--surface-alt))', border: '1px solid rgb(var(--ink) / 0.1)', position: 'relative', overflow: 'hidden' }}>
                  <div
                    style={{
                      position: 'absolute',
                      top: '3px',
                      bottom: '3px',
                      left: `${asyncMode ? ord.asyncLeft : ord.syncLeft}%`,
                      width: `${ord.width}%`,
                      borderRadius: '4px',
                      background: ord.color,
                      transition: 'left 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ArrowRight size={14} style={{ color: 'rgb(var(--done-stroke))', flexShrink: 0 }} />
            {asyncMode
              ? 'Async Chef puts Order #1 in the oven and immediately starts Orders #2 & #3 while waiting — overlapping slow I/O wait time!'
              : 'Sync Chef freezes completely staring at the oven for 3 full seconds before even reading Order #2 — wasting 5 seconds!'}
          </div>
        </div>
      )}
    </div>
  );
};
