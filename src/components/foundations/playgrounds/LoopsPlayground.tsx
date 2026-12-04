import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';

const TRACK_VALUES = [4, 7, 2, 9, 5, 8, 3, 6];

export const LoopsPlayground: React.FC = () => {
  const [tab, setTab] = useState<'conveyor' | 'nested'>('conveyor');

  // Conveyor loop state
  const [cursor, setCursor] = useState<number>(-1);
  const [skipTile, setSkipTile] = useState<number>(2);
  const [stopTile, setStopTile] = useState<number>(5);
  const [running, setRunning] = useState<boolean>(false);
  const [stoppedEarly, setStoppedEarly] = useState<boolean>(false);

  // Nested loop state
  const [rows, setRows] = useState<number>(3);
  const [cols, setCols] = useState<number>(4);
  const [nestedStep, setNestedStep] = useState<number>(0);
  const [nestedPlaying, setNestedPlaying] = useState<boolean>(false);

  const totalNested = rows * cols;
  const activeRow = nestedStep > 0 ? Math.floor((nestedStep - 1) / cols) : -1;
  const activeCol = nestedStep > 0 ? (nestedStep - 1) % cols : -1;

  // Compute accumulator up to cursor
  let sumSoFar = 0;
  let counted = 0;
  const visitedStatus: Array<'idle' | 'added' | 'skipped' | 'stopped'> = TRACK_VALUES.map(() => 'idle');
  for (let i = 0; i <= cursor && i < TRACK_VALUES.length; i++) {
    if (i === stopTile) {
      visitedStatus[i] = 'stopped';
      break;
    }
    if (i === skipTile) {
      visitedStatus[i] = 'skipped';
      continue;
    }
    visitedStatus[i] = 'added';
    sumSoFar += TRACK_VALUES[i];
    counted += 1;
  }

  const advanceConveyor = () => {
    setCursor((prev) => {
      if (stoppedEarly || prev >= TRACK_VALUES.length - 1) {
        setRunning(false);
        return prev;
      }
      const next = prev + 1;
      if (next === stopTile) {
        setStoppedEarly(true);
        setRunning(false);
      } else if (next >= TRACK_VALUES.length - 1) {
        setRunning(false);
      }
      return next;
    });
  };

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(advanceConveyor, 750);
    return () => window.clearInterval(t);
  }, [running, stopTile, stoppedEarly]);

  useEffect(() => {
    if (!nestedPlaying) return;
    const t = window.setInterval(() => {
      setNestedStep((prev) => {
        if (prev >= totalNested) {
          setNestedPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 420);
    return () => window.clearInterval(t);
  }, [nestedPlaying, totalNested]);

  const resetConveyor = () => {
    setRunning(false);
    setCursor(-1);
    setStoppedEarly(false);
  };

  const conveyorCaption =
    cursor < 0
      ? 'Press Play or Step to send the loop cursor across the conveyor. Click any tile label to place Skip or Stop traps!'
      : cursor === stopTile
        ? `Hit STOP (Break) at Tile #${cursor + 1}! Loop exits immediately — remaining tiles are never visited.`
        : cursor === skipTile
          ? `Hit SKIP (Continue) at Tile #${cursor + 1}! Skipped adding ${TRACK_VALUES[cursor]} and jumped straight to the next turn.`
          : `Tile #${cursor + 1}: Added ${TRACK_VALUES[cursor]} to running total → Total = ${sumSoFar} (${counted} items).`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Mode Switcher */}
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
            onClick={() => {
              setTab('conveyor');
              setNestedPlaying(false);
            }}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'conveyor' ? 700 : 500,
              background: tab === 'conveyor' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'conveyor' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'conveyor' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Conveyor + Skip / Stop Traps
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('nested');
              setRunning(false);
            }}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'nested' ? 700 : 500,
              background: tab === 'nested' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'nested' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'nested' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Nested Loop (R × C Grid)
          </button>
        </div>

        {tab === 'conveyor' ? (
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => {
                if (stoppedEarly || cursor >= TRACK_VALUES.length - 1) {
                  resetConveyor();
                  setRunning(true);
                } else {
                  setRunning((r) => !r);
                }
              }}
              className="cc-btn-solid"
              style={{ padding: '0.38rem 0.8rem', fontSize: '12px' }}
            >
              {running ? <Pause size={13} /> : <Play size={13} />} {running ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                advanceConveyor();
              }}
              className="ui-chip"
              style={{ padding: '0.38rem 0.7rem', fontWeight: 600 }}
            >
              <SkipForward size={13} /> Step
            </button>
            <button type="button" onClick={resetConveyor} className="ui-chip" style={{ padding: '0.38rem 0.65rem' }}>
              <RotateCcw size={12} /> Reset
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => {
                if (nestedStep >= totalNested) setNestedStep(0);
                setNestedPlaying((p) => !p);
              }}
              className="cc-btn-solid"
              style={{ padding: '0.38rem 0.8rem', fontSize: '12px' }}
            >
              {nestedPlaying ? <Pause size={13} /> : <Play size={13} />} {nestedPlaying ? 'Pause' : 'Animate'}
            </button>
            <button
              type="button"
              onClick={() => {
                setNestedPlaying(false);
                setNestedStep((s) => Math.min(totalNested, s + 1));
              }}
              className="ui-chip"
              style={{ padding: '0.38rem 0.7rem', fontWeight: 600 }}
            >
              <SkipForward size={13} /> Step
            </button>
            <button
              type="button"
              onClick={() => {
                setNestedPlaying(false);
                setNestedStep(0);
              }}
              className="ui-chip"
              style={{ padding: '0.38rem 0.65rem' }}
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>
        )}
      </div>

      {tab === 'conveyor' ? (
        <>
          {/* Live Accumulator Strip */}
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="ui-chip" style={{ padding: '0.32rem 0.7rem', fontWeight: 700, background: 'rgb(var(--active-bg))', borderColor: 'rgb(var(--accent))', color: 'rgb(var(--accent))' }}>
              Accumulator Total = {sumSoFar}
            </span>
            <span className="ui-chip" style={{ padding: '0.32rem 0.7rem', fontWeight: 700 }}>
              Items Counted = {counted}
            </span>
            <span style={{ fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
              Click tile buttons below to move SKIP (Continue) or STOP (Break) traps:
            </span>
          </div>

          {/* Conveyor Tiles */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '1.1rem 0.85rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.6rem',
            }}
          >
            {TRACK_VALUES.map((val, idx) => {
              const isCurrent = idx === cursor;
              const status = visitedStatus[idx];
              const isSkip = idx === skipTile;
              const isStop = idx === stopTile;
              const isUnreached = stoppedEarly && idx > stopTile;

              let bg = 'rgb(var(--idle-bg))';
              let border = 'rgb(var(--ink) / 0.22)';
              if (status === 'stopped') {
                bg = 'rgb(var(--dead-bg))';
                border = 'rgb(var(--dead-stroke))';
              } else if (status === 'skipped') {
                bg = 'rgb(var(--gold-bg))';
                border = 'rgb(var(--gold-stroke))';
              } else if (isCurrent) {
                bg = 'rgb(var(--active-bg))';
                border = 'rgb(var(--accent))';
              } else if (status === 'added') {
                bg = 'rgb(var(--done-bg))';
                border = 'rgb(var(--done-stroke))';
              }

              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    opacity: isUnreached ? 0.32 : 1,
                    transition: 'all 220ms ease',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>
                    #{idx + 1}
                  </span>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '10px',
                      border: `2.2px solid ${border}`,
                      background: bg,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800,
                      fontSize: '16px',
                      transform: isCurrent ? 'scale(1.1)' : 'scale(1)',
                      transition: 'all 220ms ease',
                    }}
                  >
                    <span>{val}</span>
                    {(isSkip || isStop) && (
                      <span
                        style={{
                          fontSize: '9px',
                          fontWeight: 800,
                          color: isStop ? 'rgb(var(--dead-stroke))' : 'rgb(var(--gold-stroke))',
                        }}
                      >
                        {isStop ? 'STOP' : 'SKIP'}
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    <button
                      type="button"
                      onClick={() => {
                        resetConveyor();
                        setSkipTile(idx === skipTile ? -1 : idx);
                        if (idx === stopTile) setStopTile(-1);
                      }}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        padding: '1px 4px',
                        borderRadius: '4px',
                        border: `1px solid ${isSkip ? 'rgb(var(--gold-stroke))' : 'rgb(var(--ink) / 0.14)'}`,
                        color: isSkip ? 'rgb(var(--gold-stroke))' : 'rgb(var(--mute))',
                      }}
                      title="Place Continue (Skip) trap here"
                    >
                      Skip
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetConveyor();
                        setStopTile(idx === stopTile ? -1 : idx);
                        if (idx === skipTile) setSkipTile(-1);
                      }}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        padding: '1px 4px',
                        borderRadius: '4px',
                        border: `1px solid ${isStop ? 'rgb(var(--dead-stroke))' : 'rgb(var(--ink) / 0.14)'}`,
                        color: isStop ? 'rgb(var(--dead-stroke))' : 'rgb(var(--mute))',
                      }}
                      title="Place Break (Emergency Stop) trap here"
                    >
                      Stop
                    </button>
                  </div>
                </div>
              );
            })}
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
            {conveyorCaption}
          </div>
        </>
      ) : (
        <>
          {/* Nested Loop Sliders */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '0.85rem 1rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              alignItems: 'center',
            }}
          >
            <div style={{ flex: '1 1 160px' }}>
              <div style={{ fontSize: '12px', marginBottom: '4px', display: 'flex', justifyContent: 'space-between' }}>
                <span>Outer Loop (Rows)</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{rows}</strong>
              </div>
              <input
                type="range"
                min={2}
                max={5}
                value={rows}
                onChange={(e) => {
                  setRows(Number(e.target.value));
                  setNestedStep(0);
                  setNestedPlaying(false);
                }}
                className="scrubber"
              />
            </div>
            <div style={{ flex: '1 1 160px' }}>
              <div style={{ fontSize: '12px', marginBottom: '4px', display: 'flex', justifyContent: 'space-between' }}>
                <span>Inner Loop (Cols)</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{cols}</strong>
              </div>
              <input
                type="range"
                min={2}
                max={6}
                value={cols}
                onChange={(e) => {
                  setCols(Number(e.target.value));
                  setNestedStep(0);
                  setNestedPlaying(false);
                }}
                className="scrubber"
              />
            </div>
            <span className="ui-chip" style={{ padding: '0.35rem 0.75rem', fontWeight: 800, color: 'rgb(var(--accent))' }}>
              Steps: {nestedStep} / {totalNested} ({rows} × {cols})
            </span>
          </div>

          {/* 2D Grid */}
          <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Array.from({ length: rows }).map((_, r) => (
                <div key={r} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: 700,
                      width: '48px',
                      color: r === activeRow ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                    }}
                  >
                    Row {r + 1}
                  </span>
                  {Array.from({ length: cols }).map((__, c) => {
                    const cellOrder = r * cols + c + 1;
                    const isActive = r === activeRow && c === activeCol;
                    const isDone = cellOrder < nestedStep;
                    return (
                      <div
                        key={c}
                        style={{
                          width: '50px',
                          height: '44px',
                          borderRadius: '8px',
                          border: `2px solid ${
                            isActive
                              ? 'rgb(var(--accent))'
                              : isDone
                                ? 'rgb(var(--done-stroke))'
                                : 'rgb(var(--ink) / 0.16)'
                          }`,
                          background: isActive
                            ? 'rgb(var(--active-bg))'
                            : isDone
                              ? 'rgb(var(--done-bg))'
                              : 'rgb(var(--idle-bg))',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '12px',
                          fontWeight: 700,
                          transform: isActive ? 'scale(1.08)' : 'scale(1)',
                          transition: 'all 180ms ease',
                        }}
                      >
                        {cellOrder <= nestedStep ? `#${cellOrder}` : `${r + 1},${c + 1}`}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
