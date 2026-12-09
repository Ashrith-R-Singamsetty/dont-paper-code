import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  role: string;
}

const TREE_NODES: GraphNode[] = [
  { id: 'A', x: 190, y: 34, role: 'Root' },
  { id: 'B', x: 105, y: 98, role: 'Child' },
  { id: 'C', x: 275, y: 98, role: 'Child' },
  { id: 'D', x: 58, y: 168, role: 'Leaf' },
  { id: 'E', x: 152, y: 168, role: 'Leaf' },
  { id: 'F', x: 228, y: 168, role: 'Leaf' },
  { id: 'G', x: 322, y: 168, role: 'Leaf' },
];

const TREE_EDGES: [string, string][] = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['B', 'E'],
  ['C', 'F'],
  ['C', 'G'],
];

const GRAPH_NODES: GraphNode[] = [
  { id: 'A', x: 75, y: 98, role: 'Start' },
  { id: 'B', x: 175, y: 38, role: 'Hub' },
  { id: 'C', x: 175, y: 162, role: 'Hub' },
  { id: 'D', x: 285, y: 38, role: 'Stop' },
  { id: 'E', x: 285, y: 162, role: 'Stop' },
  { id: 'F', x: 350, y: 98, role: 'Goal' },
];

const GRAPH_EDGES: [string, string][] = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'C'], // cycle edge!
  ['B', 'D'],
  ['C', 'E'],
  ['D', 'F'],
  ['E', 'F'],
];

interface TraversalFrame {
  current: string | null;
  visited: string[];
  frontier: string[];
  caption: string;
}

function generateTraversal(structure: 'tree' | 'graph', algo: 'bfs' | 'dfs'): TraversalFrame[] {
  const edges = structure === 'tree' ? TREE_EDGES : GRAPH_EDGES;
  const adj: Record<string, string[]> = {};
  (structure === 'tree' ? TREE_NODES : GRAPH_NODES).forEach((n) => {
    adj[n.id] = [];
  });
  edges.forEach(([u, v]) => {
    adj[u].push(v);
    if (structure === 'graph') adj[v].push(u);
  });

  const frames: TraversalFrame[] = [
    {
      current: null,
      visited: [],
      frontier: ['A'],
      caption:
        algo === 'bfs'
          ? 'Ready for BFS (Breadth-First Ripple): Queue starts with A — explores layer by layer!'
          : 'Ready for DFS (Depth-First Dive): Stack starts with A — dives deep down one branch first!',
    },
  ];

  const visited: string[] = [];
  const seen = new Set<string>(['A']);
  const frontier: string[] = ['A'];

  while (frontier.length > 0) {
    const curr = algo === 'bfs' ? frontier.shift()! : frontier.pop()!;
    visited.push(curr);

    const neighbors = adj[curr] || [];
    const added: string[] = [];
    const skipped: string[] = [];
    const ordered = algo === 'dfs' ? [...neighbors].reverse() : neighbors;

    ordered.forEach((nb) => {
      if (!seen.has(nb)) {
        seen.add(nb);
        frontier.push(nb);
        added.push(nb);
      } else {
        skipped.push(nb);
      }
    });

    frames.push({
      current: curr,
      visited: [...visited],
      frontier: [...frontier],
      caption:
        added.length > 0
          ? `Visited ${curr}! Discovered [${added.join(', ')}] → placed into ${algo === 'bfs' ? 'Queue (back)' : 'Stack (top)'}.${
              structure === 'graph' && skipped.length > 0 ? ` Ignored already-visited [${skipped.join(', ')}] to avoid cycle loops!` : ''
            }`
          : `Visited ${curr}! No unvisited neighbors left here${
              structure === 'graph' && skipped.length > 0 ? ` (skipped visited [${skipped.join(', ')}])` : ' (reached a Leaf)'
            }.`,
    });
  }

  frames.push({
    current: null,
    visited: [...visited],
    frontier: [],
    caption: `Traversal Complete! Full ${algo.toUpperCase()} visit order: ${visited.join(' → ')}`,
  });

  return frames;
}

export const TreesGraphsPlayground: React.FC = () => {
  const [structure, setStructure] = useState<'tree' | 'graph'>('tree');
  const [algo, setAlgo] = useState<'bfs' | 'dfs'>('bfs');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);

  const frames = useMemo(() => generateTraversal(structure, algo), [structure, algo]);
  const frame = frames[Math.min(stepIdx, frames.length - 1)];
  const nodes = structure === 'tree' ? TREE_NODES : GRAPH_NODES;
  const edges = structure === 'tree' ? TREE_EDGES : GRAPH_EDGES;
  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStepIdx((s) => Math.min(s + 1, frames.length - 1)), 850);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx, frames.length]);

  const switchMode = (nextStruct: 'tree' | 'graph', nextAlgo: 'bfs' | 'dfs') => {
    setStructure(nextStruct);
    setAlgo(nextAlgo);
    setPlaying(false);
    setStepIdx(0);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Structure & Traversal Toggles */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={() => switchMode('tree', algo)}
            className="ui-chip"
            style={{
              padding: '0.35rem 0.75rem',
              fontWeight: 700,
              borderColor: structure === 'tree' ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
              background: structure === 'tree' ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
              color: structure === 'tree' ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
            }}
          >
            Tree (Hierarchy · No Cycles)
          </button>
          <button
            type="button"
            onClick={() => switchMode('graph', algo)}
            className="ui-chip"
            style={{
              padding: '0.35rem 0.75rem',
              fontWeight: 700,
              borderColor: structure === 'graph' ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.14)',
              background: structure === 'graph' ? 'rgb(var(--read-bg))' : 'rgb(var(--paper))',
              color: structure === 'graph' ? 'rgb(var(--accent2))' : 'rgb(var(--sketch))',
            }}
          >
            Graph (Network · Has Cycles)
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={() => switchMode(structure, 'bfs')}
            className="ui-chip"
            style={{
              padding: '0.35rem 0.75rem',
              fontWeight: 700,
              borderColor: algo === 'bfs' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
              background: algo === 'bfs' ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
              color: algo === 'bfs' ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
            }}
          >
            BFS Ripple (Queue)
          </button>
          <button
            type="button"
            onClick={() => switchMode(structure, 'dfs')}
            className="ui-chip"
            style={{
              padding: '0.35rem 0.75rem',
              fontWeight: 700,
              borderColor: algo === 'dfs' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
              background: algo === 'dfs' ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
              color: algo === 'dfs' ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
            }}
          >
            DFS Dive (Stack)
          </button>
        </div>
      </div>

      {/* Main SVG Diagram + Frontier Status */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', alignItems: 'center' }}>
        <div className="sketch-border-soft" style={{ padding: '0.85rem', background: 'rgb(var(--paper))' }}>
          <svg viewBox="0 0 390 205" style={{ width: '100%', height: 'auto', display: 'block' }}>
            {edges.map(([u, v], idx) => {
              const a = nodeById[u];
              const b = nodeById[v];
              const isCycleEdge = structure === 'graph' && u === 'B' && v === 'C';
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isCycleEdge ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.25)'}
                  strokeWidth={isCycleEdge ? 2.4 : 2}
                  strokeDasharray={isCycleEdge ? '5 4' : undefined}
                />
              );
            })}

            {nodes.map((node) => {
              const isCurr = frame.current === node.id;
              const isVisited = frame.visited.includes(node.id);
              const inFrontier = frame.frontier.includes(node.id);

              let fill = 'rgb(var(--surface))';
              let stroke = 'rgb(var(--ink) / 0.25)';
              let textColor = 'rgb(var(--ink))';

              if (isCurr) {
                fill = 'rgb(var(--active-bg))';
                stroke = 'rgb(var(--accent))';
                textColor = 'rgb(var(--accent))';
              } else if (isVisited) {
                fill = 'rgb(var(--done-bg))';
                stroke = 'rgb(var(--done-stroke))';
                textColor = 'rgb(var(--done-stroke))';
              } else if (inFrontier) {
                fill = 'rgb(var(--read-bg))';
                stroke = 'rgb(var(--accent2))';
                textColor = 'rgb(var(--accent2))';
              }

              return (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r="20" fill={fill} stroke={stroke} strokeWidth={isCurr ? 3 : 2} />
                  <text x={node.x} y={node.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={textColor}>
                    {node.id}
                  </text>
                  <text x={node.x} y={node.y + 32} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="rgb(var(--mute))">
                    {node.role}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className="sketch-border-soft" style={{ padding: '0.75rem 0.9rem', background: 'rgb(var(--paper))' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent2))' }}>
              {algo === 'bfs' ? 'ACTIVE QUEUE FRONTIER (FIFO)' : 'ACTIVE STACK FRONTIER (LIFO)'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 800, marginTop: '0.3rem' }}>
              {frame.frontier.length === 0 ? '[ empty ]' : `[ ${frame.frontier.join(' , ')} ]`}
            </div>
          </div>

          <div className="sketch-border-soft" style={{ padding: '0.75rem 0.9rem', background: 'rgb(var(--paper))' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--done-stroke))' }}>
              VISITED ORDER ({frame.visited.length} / {nodes.length})
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 800, marginTop: '0.3rem', color: 'rgb(var(--done-stroke))' }}>
              {frame.visited.length === 0 ? 'Not started' : frame.visited.join(' → ')}
            </div>
          </div>

          <div style={{ padding: '0.68rem 0.85rem', borderRadius: '8px', background: 'rgb(var(--surface-alt))', fontSize: '12.5px', color: 'rgb(var(--ink))', lineHeight: 1.45 }}>
            {frame.caption}
          </div>
        </div>
      </div>

      {/* Playback Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.55rem' }}>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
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
            {playing ? 'Pause' : stepIdx >= frames.length - 1 ? 'Replay' : 'Play Traversal'}
          </button>
          <button
            type="button"
            disabled={stepIdx >= frames.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(frames.length - 1, s + 1));
            }}
            className="cc-btn-outline"
            style={{ padding: '0.42rem 0.78rem', fontSize: '12px', opacity: stepIdx >= frames.length - 1 ? 0.45 : 1 }}
          >
            <SkipForward size={13} /> Next Step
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

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))' }}>
          Step {stepIdx} / {frames.length - 1}
        </span>
      </div>
    </div>
  );
};
