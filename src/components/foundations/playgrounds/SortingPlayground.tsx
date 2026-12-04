import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Shuffle, SkipBack, SkipForward } from 'lucide-react';

type SortAlgo = 'bubble' | 'selection' | 'insertion' | 'merge';

interface SortFrame {
  values: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  range?: [number, number];
  caption: string;
  comparisons: number;
  swaps: number;
}

const ALGO_META: Record<SortAlgo, { name: string; speedTag: string; rule: string }> = {
  bubble: {
    name: 'Bubble Sort',
    speedTag: 'Neighbor Swaps · O(N²)',
    rule: 'Compare adjacent bars; if the left bar is taller, swap them so the tallest bar bubbles to the right.',
  },
  selection: {
    name: 'Selection Sort',
    speedTag: 'Pick Shortest · O(N²)',
    rule: 'Scan the unsorted region to find the shortest bar, then swap it directly into the front slot.',
  },
  insertion: {
    name: 'Insertion Sort',
    speedTag: 'Card Hand · O(N²)',
    rule: 'Take the next unsorted bar and slide it left past taller bars until it fits cleanly into the sorted hand.',
  },
  merge: {
    name: 'Merge Sort',
    speedTag: 'Split & Zip · O(N log N)',
    rule: 'Split the bars into halves down to singletons, then zip sorted halves together by picking the smaller front bar.',
  },
};

const DEFAULT_BARS = [48, 22, 66, 15, 54, 34, 72, 28];

function makeRandomBars(): number[] {
  const pool = [16, 22, 29, 36, 44, 52, 60, 68, 76, 84];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 8);
}

function generateSortFrames(algo: SortAlgo, input: number[]): SortFrame[] {
  const arr = [...input];
  const n = arr.length;
  const frames: SortFrame[] = [
    {
      values: [...arr],
      comparing: [],
      swapping: [],
      sorted: [],
      caption: `Ready to sort ${n} bars using ${ALGO_META[algo].name}. Press Play or Step Forward!`,
      comparisons: 0,
      swaps: 0,
    },
  ];

  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set<number>();

  if (algo === 'bubble') {
    for (let end = n - 1; end > 0; end--) {
      for (let i = 0; i < end; i++) {
        comparisons++;
        frames.push({
          values: [...arr],
          comparing: [i, i + 1],
          swapping: [],
          sorted: Array.from(sortedSet),
          caption: `Compare neighbors ${arr[i]} and ${arr[i + 1]}: ${arr[i] > arr[i + 1] ? 'Left is taller → swap!' : 'Already in order → keep.'}`,
          comparisons,
          swaps,
        });
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          swaps++;
          frames.push({
            values: [...arr],
            comparing: [],
            swapping: [i, i + 1],
            sorted: Array.from(sortedSet),
            caption: `Swapped! Taller bar ${arr[i + 1]} moved one step closer to the right edge.`,
            comparisons,
            swaps,
          });
        }
      }
      sortedSet.add(end);
      frames.push({
        values: [...arr],
        comparing: [],
        swapping: [],
        sorted: Array.from(sortedSet),
        caption: `Bar ${arr[end]} bubbled all the way to its final locked spot!`,
        comparisons,
        swaps,
      });
    }
    sortedSet.add(0);
  } else if (algo === 'selection') {
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        comparisons++;
        const isSmaller = arr[j] < arr[minIdx];
        frames.push({
          values: [...arr],
          comparing: [minIdx, j],
          swapping: [],
          sorted: Array.from(sortedSet),
          caption: `Scanning for shortest bar: comparing ${arr[j]} against current best ${arr[minIdx]}${isSmaller ? ' → New shortest!' : '.'}`,
          comparisons,
          swaps,
        });
        if (isSmaller) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        swaps++;
        frames.push({
          values: [...arr],
          comparing: [],
          swapping: [i, minIdx],
          sorted: Array.from(sortedSet),
          caption: `Placed shortest bar ${arr[i]} directly into slot #${i}.`,
          comparisons,
          swaps,
        });
      }
      sortedSet.add(i);
    }
    sortedSet.add(n - 1);
  } else if (algo === 'insertion') {
    sortedSet.add(0);
    for (let i = 1; i < n; i++) {
      let j = i;
      frames.push({
        values: [...arr],
        comparing: [j],
        swapping: [],
        sorted: Array.from(sortedSet),
        caption: `Picked next card ${arr[j]} — sliding it left into the sorted hand.`,
        comparisons,
        swaps,
      });
      while (j > 0) {
        comparisons++;
        if (arr[j - 1] > arr[j]) {
          frames.push({
            values: [...arr],
            comparing: [j - 1, j],
            swapping: [],
            sorted: Array.from(sortedSet),
            caption: `${arr[j - 1]} is taller than ${arr[j]} → slide ${arr[j]} one spot left.`,
            comparisons,
            swaps,
          });
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          swaps++;
          frames.push({
            values: [...arr],
            comparing: [],
            swapping: [j - 1, j],
            sorted: Array.from(sortedSet),
            caption: `Shifted ${arr[j - 1]} left into position #${j - 1}.`,
            comparisons,
            swaps,
          });
          j--;
        } else {
          frames.push({
            values: [...arr],
            comparing: [j - 1, j],
            swapping: [],
            sorted: Array.from(sortedSet),
            caption: `${arr[j - 1]} ≤ ${arr[j]} → Stop sliding! Card ${arr[j]} fits right here.`,
            comparisons,
            swaps,
          });
          break;
        }
      }
      sortedSet.add(i);
    }
  } else {
    // Bottom-up Merge Sort for crisp visual stages
    for (let size = 1; size < n; size *= 2) {
      for (let left = 0; left < n - size; left += size * 2) {
        const mid = left + size;
        const right = Math.min(left + size * 2, n);
        const leftPart = arr.slice(left, mid);
        const rightPart = arr.slice(mid, right);
        let l = 0;
        let r = 0;
        let write = left;

        frames.push({
          values: [...arr],
          comparing: [],
          swapping: [],
          sorted: [],
          range: [left, right - 1],
          caption: `Zipping two sorted groups of size ${size}: [${leftPart.join(', ')}] + [${rightPart.join(', ')}]`,
          comparisons,
          swaps,
        });

        while (l < leftPart.length && r < rightPart.length) {
          comparisons++;
          const pickLeft = leftPart[l] <= rightPart[r];
          const chosen = pickLeft ? leftPart[l++] : rightPart[r++];
          arr[write] = chosen;
          swaps++;
          frames.push({
            values: [...arr],
            comparing: [write],
            swapping: [write],
            sorted: [],
            range: [left, right - 1],
            caption: `Compare front items → smaller bar ${chosen} zips into slot #${write}.`,
            comparisons,
            swaps,
          });
          write++;
        }
        while (l < leftPart.length) {
          arr[write] = leftPart[l++];
          swaps++;
          frames.push({
            values: [...arr],
            comparing: [],
            swapping: [write],
            sorted: [],
            range: [left, right - 1],
            caption: `Copy remaining left-half bar ${arr[write]} into slot #${write}.`,
            comparisons,
            swaps,
          });
          write++;
        }
        while (r < rightPart.length) {
          arr[write] = rightPart[r++];
          swaps++;
          frames.push({
            values: [...arr],
            comparing: [],
            swapping: [write],
            sorted: [],
            range: [left, right - 1],
            caption: `Copy remaining right-half bar ${arr[write]} into slot #${write}.`,
            comparisons,
            swaps,
          });
          write++;
        }
      }
    }
    for (let i = 0; i < n; i++) sortedSet.add(i);
  }

  frames.push({
    values: [...arr],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    caption: `Sorted! ${ALGO_META[algo].name} finished in ${comparisons} comparisons and ${swaps} swaps/writes.`,
    comparisons,
    swaps,
  });

  return frames;
}

export const SortingPlayground: React.FC = () => {
  const [algo, setAlgo] = useState<SortAlgo>('bubble');
  const [seedBars, setSeedBars] = useState<number[]>(DEFAULT_BARS);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(420);

  const frames = useMemo(() => generateSortFrames(algo, seedBars), [algo, seedBars]);
  const frame = frames[Math.min(stepIdx, frames.length - 1)];
  const maxVal = Math.max(...seedBars, 84);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, frames.length - 1));
    }, speedMs);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx, frames.length, speedMs]);

  const handleSelectAlgo = (next: SortAlgo) => {
    setAlgo(next);
    setPlaying(false);
    setStepIdx(0);
  };

  const handleShuffle = () => {
    setPlaying(false);
    setSeedBars(makeRandomBars());
    setStepIdx(0);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Algorithm selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {(['bubble', 'selection', 'insertion', 'merge'] as SortAlgo[]).map((key) => {
            const active = algo === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectAlgo(key)}
                className="ui-chip"
                style={{
                  padding: '0.38rem 0.78rem',
                  fontSize: '12px',
                  fontWeight: 700,
                  borderColor: active ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                  background: active ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
                  color: active ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
                }}
              >
                {ALGO_META[key].name}
              </button>
            );
          })}
        </div>

        <button type="button" onClick={handleShuffle} className="ui-chip" style={{ padding: '0.35rem 0.7rem', fontWeight: 700 }}>
          <Shuffle size={12} /> Shuffle Bars
        </button>
      </div>

      {/* Strategy info banner */}
      <div
        style={{
          padding: '0.65rem 0.9rem',
          borderRadius: '8px',
          background: 'rgb(var(--surface-alt))',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '0.5rem',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
          <strong style={{ color: 'rgb(var(--ink))' }}>{ALGO_META[algo].name}:</strong> {ALGO_META[algo].rule}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '999px',
            background: 'rgb(var(--surface))',
            border: '1px solid rgb(var(--ink) / 0.14)',
            color: 'rgb(var(--accent2))',
          }}
        >
          {ALGO_META[algo].speedTag}
        </span>
      </div>

      {/* Bars stage */}
      <div
        className="sketch-border-soft"
        style={{
          padding: '1.15rem 1rem 0.9rem',
          background: 'rgb(var(--paper))',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.8rem',
        }}
      >
        {/* Metrics bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
            <span>
              Comparisons: <strong style={{ color: 'rgb(var(--accent))' }}>{frame.comparisons}</strong>
            </span>
            <span>
              Swaps / Writes: <strong style={{ color: 'rgb(var(--accent2))' }}>{frame.swaps}</strong>
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', fontSize: '11px', color: 'rgb(var(--mute))' }}>
            <span>● Amber = Comparing</span>
            <span>● Blue = Moving</span>
            <span>● Green = Locked</span>
          </div>
        </div>

        {/* Visual Height Bars */}
        <div
          style={{
            height: '185px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: 'clamp(0.4rem, 1.5vw, 0.85rem)',
            padding: '0.5rem 0.25rem 0',
          }}
        >
          {frame.values.map((val, idx) => {
            const isSwapping = frame.swapping.includes(idx);
            const isComparing = frame.comparing.includes(idx);
            const isSorted = frame.sorted.includes(idx);
            const inMergeRange = frame.range ? idx >= frame.range[0] && idx <= frame.range[1] : false;

            let bg = 'rgb(var(--idle-bg))';
            let border = 'rgb(var(--ink) / 0.25)';
            let labelColor = 'rgb(var(--ink))';

            if (isSwapping) {
              bg = 'rgb(var(--read-bg))';
              border = 'rgb(var(--accent2))';
              labelColor = 'rgb(var(--accent2))';
            } else if (isComparing) {
              bg = 'rgb(var(--active-bg))';
              border = 'rgb(var(--accent))';
              labelColor = 'rgb(var(--accent))';
            } else if (isSorted) {
              bg = 'rgb(var(--done-bg))';
              border = 'rgb(var(--done-stroke))';
              labelColor = 'rgb(var(--done-stroke))';
            }

            const barHeight = Math.max(28, Math.round((val / maxVal) * 138));

            return (
              <div
                key={idx}
                style={{
                  flex: '1 1 0',
                  maxWidth: '64px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.3rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 800, color: labelColor }}>
                  {val}
                </span>
                <div
                  style={{
                    width: '100%',
                    height: `${barHeight}px`,
                    borderRadius: '7px 7px 3px 3px',
                    background: bg,
                    border: `2px solid ${border}`,
                    transition: 'height 220ms ease, background 180ms ease, border-color 180ms ease',
                  }}
                />
                <div
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: inMergeRange ? 'rgb(var(--accent2))' : 'rgb(var(--mute))',
                    fontWeight: inMergeRange ? 800 : 500,
                    borderTop: inMergeRange ? '2px solid rgb(var(--accent2))' : '2px solid transparent',
                    paddingTop: '2px',
                  }}
                >
                  #{idx}
                </div>
              </div>
            );
          })}
        </div>

        {/* Plain English Step Narration */}
        <div
          style={{
            padding: '0.6rem 0.85rem',
            borderRadius: '7px',
            background: 'rgb(var(--surface))',
            border: '1px solid rgb(var(--ink) / 0.1)',
            fontSize: '13px',
            color: 'rgb(var(--ink))',
            fontWeight: 500,
          }}
        >
          {frame.caption}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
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
            aria-label="Previous step"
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
            aria-label="Next step"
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))' }}>
            Step {stepIdx} / {frames.length - 1}
          </span>
          {[
            { label: '0.5×', ms: 720 },
            { label: '1×', ms: 420 },
            { label: '2×', ms: 190 },
          ].map((sp) => (
            <button
              key={sp.label}
              type="button"
              onClick={() => setSpeedMs(sp.ms)}
              className="ui-chip"
              style={{
                padding: '0.24rem 0.52rem',
                fontSize: '11px',
                fontWeight: speedMs === sp.ms ? 800 : 500,
                borderColor: speedMs === sp.ms ? 'rgb(var(--ink))' : 'rgb(var(--ink) / 0.14)',
              }}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
