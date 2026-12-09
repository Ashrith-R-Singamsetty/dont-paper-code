import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Plus, RotateCcw } from 'lucide-react';

const RING_SIZE = 6;
const TASK_NAMES = ['Job #1', 'Job #2', 'Job #3', 'Job #4', 'Job #5', 'Job #6', 'Job #7', 'Job #8', 'Job #9'];

export const QueuesPlayground: React.FC = () => {
  const [tab, setTab] = useState<'line' | 'ring'>('line');

  // Tab 1: Linear FIFO Ticket Line
  const [queue, setQueue] = useState<string[]>(['Job #1', 'Job #2', 'Job #3']);
  const [served, setServed] = useState<string[]>([]);
  const [nextJobNum, setNextJobNum] = useState<number>(4);
  const [lineMsg, setLineMsg] = useState<string>(
    'FIFO Rule: New jobs join the REAR on the right, and the FRONT on the left is always served first!'
  );

  // Tab 2: Circular Ring Buffer (6 slots)
  const [ringSlots, setRingSlots] = useState<(string | null)[]>(['A', 'B', 'C', null, null, null]);
  const [ringFront, setRingFront] = useState<number>(0);
  const [ringRear, setRingRear] = useState<number>(3);
  const [ringCount, setRingCount] = useState<number>(3);
  const [ringCharCode, setRingCharCode] = useState<number>(68); // 'D'
  const [ringMsg, setRingMsg] = useState<string>(
    'Try Dequeue twice then Enqueue three times — watch REAR wrap around slot 5 → slot 0 with ZERO shifting!'
  );

  const handleLineEnqueue = () => {
    if (queue.length >= 6) {
      setLineMsg('Line is full (6 jobs max for this view) — Dequeue the front job first!');
      return;
    }
    const job = `Job #${nextJobNum}`;
    setQueue((prev) => [...prev, job]);
    setNextJobNum((n) => n + 1);
    setLineMsg(`Enqueued ${job} at the REAR — it waits fairly behind everyone already in line!`);
  };

  const handleLineDequeue = () => {
    if (queue.length === 0) {
      setLineMsg('Queue is empty — no jobs waiting at the FRONT.');
      return;
    }
    const [first, ...rest] = queue;
    setQueue(rest);
    setServed((prev) => [...prev.slice(-4), first]);
    setLineMsg(`Served & Dequeued ${first} from the FRONT (First-In, First-Out)!`);
  };

  const handleRingEnqueue = () => {
    if (ringCount >= RING_SIZE) {
      setRingMsg('Circular Ring is FULL (6/6)! Dequeue from FRONT to open a reusable slot.');
      return;
    }
    const ch = String.fromCharCode(ringCharCode);
    const nextSlots = [...ringSlots];
    nextSlots[ringRear] = ch;
    const nextRear = (ringRear + 1) % RING_SIZE;
    setRingSlots(nextSlots);
    setRingRear(nextRear);
    setRingCount((c) => c + 1);
    setRingCharCode((code) => (code >= 90 ? 65 : code + 1));
    setRingMsg(
      `Placed "${ch}" at slot #${ringRear}, then wrapped REAR → (${ringRear} + 1) mod ${RING_SIZE} = slot #${nextRear}!`
    );
  };

  const handleRingDequeue = () => {
    if (ringCount === 0) {
      setRingMsg('Circular Ring is EMPTY! Enqueue an item first.');
      return;
    }
    const removed = ringSlots[ringFront];
    const nextSlots = [...ringSlots];
    nextSlots[ringFront] = null;
    const nextFront = (ringFront + 1) % RING_SIZE;
    setRingSlots(nextSlots);
    setRingFront(nextFront);
    setRingCount((c) => c - 1);
    setRingMsg(
      `Served "${removed}" from slot #${ringFront}, then wrapped FRONT → (${ringFront} + 1) mod ${RING_SIZE} = slot #${nextFront} (0 items shifted!).`
    );
  };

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
            onClick={() => setTab('line')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'line' ? 700 : 500,
              background: tab === 'line' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'line' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'line' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. FIFO Ticket Line
          </button>
          <button
            type="button"
            onClick={() => setTab('ring')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'ring' ? 700 : 500,
              background: tab === 'ring' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'ring' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'ring' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Circular Ring Buffer
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setQueue(TASK_NAMES.slice(0, 3));
            setServed([]);
            setNextJobNum(4);
            setLineMsg('Reset ticket line back to 3 waiting jobs.');
            setRingSlots(['A', 'B', 'C', null, null, null]);
            setRingFront(0);
            setRingRear(3);
            setRingCount(3);
            setRingCharCode(68);
            setRingMsg('Reset 6-slot circular ring buffer.');
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'line' ? (
        <>
          <div
            className="sketch-border-soft"
            style={{
              padding: '1.15rem 1rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800 }}>
              <span style={{ color: 'rgb(var(--done-stroke))' }}>← DEQUEUE (FRONT SERVED FIRST)</span>
              <span style={{ color: 'rgb(var(--accent))' }}>ENQUEUE (JOIN AT REAR) ←</span>
            </div>

            <div
              style={{
                minHeight: '78px',
                padding: '0.65rem',
                borderTop: '2.5px solid rgb(var(--ink) / 0.25)',
                borderBottom: '2.5px solid rgb(var(--ink) / 0.25)',
                background: 'rgb(var(--surface-alt))',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                flexWrap: 'wrap',
              }}
            >
              {queue.length === 0 ? (
                <span style={{ margin: '0 auto', fontSize: '12.5px', color: 'rgb(var(--mute))', fontStyle: 'italic' }}>
                  Line is empty — enqueue a new job!
                </span>
              ) : (
                queue.map((item, idx) => {
                  const isFront = idx === 0;
                  const isRear = idx === queue.length - 1;
                  return (
                    <div
                      key={item}
                      style={{
                        padding: '0.5rem 0.78rem',
                        borderRadius: '9px',
                        border: `2px solid ${
                          isFront
                            ? 'rgb(var(--done-stroke))'
                            : isRear
                              ? 'rgb(var(--accent))'
                              : 'rgb(var(--ink) / 0.2)'
                        }`,
                        background: isFront
                          ? 'rgb(var(--done-bg))'
                          : isRear
                            ? 'rgb(var(--active-bg))'
                            : 'rgb(var(--surface))',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '2px',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 800 }}>
                        {item}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, color: isFront ? 'rgb(var(--done-stroke))' : isRear ? 'rgb(var(--accent))' : 'rgb(var(--mute))' }}>
                        {isFront && isRear ? 'FRONT & REAR' : isFront ? 'FRONT' : isRear ? 'REAR' : `#${idx}`}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button type="button" onClick={handleLineEnqueue} className="cc-btn-solid" style={{ padding: '0.42rem 0.88rem', fontSize: '12.5px' }}>
                  <Plus size={14} /> Enqueue (Join Rear)
                </button>
                <button type="button" onClick={handleLineDequeue} className="cc-btn-outline" style={{ padding: '0.42rem 0.88rem', fontSize: '12.5px' }}>
                  Dequeue (Serve Front) <ArrowRight size={14} />
                </button>
              </div>

              {served.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap', fontSize: '11.5px', color: 'rgb(var(--done-stroke))', fontWeight: 700 }}>
                  <CheckCircle2 size={13} /> Served: {served.join(' → ')}
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgb(var(--surface-alt))', fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
            {lineMsg}
          </div>
        </>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', alignItems: 'center' }}>
          {/* SVG Circular Ring */}
          <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', justifyContent: 'center' }}>
            <svg viewBox="0 0 260 240" style={{ width: '100%', maxWidth: '255px', display: 'block' }}>
              <circle cx="130" cy="120" r="78" fill="none" stroke="rgb(var(--ink) / 0.16)" strokeWidth="2.5" strokeDasharray="5 4" />
              <text x="130" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(var(--mute))">
                RING BUFFER
              </text>
              <text x="130" y="134" textAnchor="middle" fontSize="16" fontWeight="800" fill="rgb(var(--ink))">
                {ringCount} / {RING_SIZE} Used
              </text>

              {ringSlots.map((val, idx) => {
                const angle = (idx / RING_SIZE) * Math.PI * 2 - Math.PI / 2;
                const x = 130 + Math.cos(angle) * 78;
                const y = 120 + Math.sin(angle) * 78;
                const isFront = idx === ringFront;
                const isRear = idx === ringRear;
                const filled = val !== null;

                return (
                  <g key={idx}>
                    <circle
                      cx={x}
                      cy={y}
                      r="22"
                      fill={
                        isFront && filled
                          ? 'rgb(var(--done-bg))'
                          : isRear
                            ? 'rgb(var(--active-bg))'
                            : filled
                              ? 'rgb(var(--read-bg))'
                              : 'rgb(var(--surface))'
                      }
                      stroke={
                        isFront
                          ? 'rgb(var(--done-stroke))'
                          : isRear
                            ? 'rgb(var(--accent))'
                            : filled
                              ? 'rgb(var(--accent2))'
                              : 'rgb(var(--ink) / 0.2)'
                      }
                      strokeWidth={isFront || isRear ? 2.6 : 1.6}
                    />
                    <text x={x} y={y + 4} textAnchor="middle" fontSize="14" fontWeight="800" fill={filled ? 'rgb(var(--ink))' : 'rgb(var(--mute))'}>
                      {val ?? '·'}
                    </text>
                    <text x={x} y={y + 34} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isFront ? 'rgb(var(--done-stroke))' : isRear ? 'rgb(var(--accent))' : 'rgb(var(--mute))'}>
                      #{idx} {isFront ? 'FRONT' : isRear ? 'REAR' : ''}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button type="button" onClick={handleRingEnqueue} className="cc-btn-solid" style={{ padding: '0.42rem 0.9rem', fontSize: '12.5px' }}>
                <Plus size={14} /> Enqueue at REAR (#{ringRear})
              </button>
              <button type="button" onClick={handleRingDequeue} className="cc-btn-outline" style={{ padding: '0.42rem 0.9rem', fontSize: '12.5px' }}>
                Dequeue FRONT (#{ringFront})
              </button>
            </div>

            <div style={{ padding: '0.75rem 0.9rem', borderRadius: '8px', background: 'rgb(var(--paper))', border: '1px solid rgb(var(--ink) / 0.14)', fontSize: '12.5px', lineHeight: 1.5 }}>
              {ringMsg}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
              <span className="ui-chip" style={{ borderColor: 'rgb(var(--done-stroke))', color: 'rgb(var(--done-stroke))', fontWeight: 700 }}>
                FRONT = #{ringFront}
              </span>
              <span className="ui-chip" style={{ borderColor: 'rgb(var(--accent))', color: 'rgb(var(--accent))', fontWeight: 700 }}>
                REAR = #{ringRear}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
