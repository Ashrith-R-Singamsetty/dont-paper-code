import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, ArrowRight, Footprints, Plus, RotateCcw, Trash2 } from 'lucide-react';

interface ListNodeItem {
  id: number;
  addr: string;
  value: number;
}

const INITIAL_NODES: ListNodeItem[] = [
  { id: 1, addr: '0x1A', value: 12 },
  { id: 2, addr: '0x4F', value: 27 },
  { id: 3, addr: '0x09', value: 41 },
  { id: 4, addr: '0x8C', value: 58 },
];

const ADDR_POOL = ['0x3B', '0x7E', '0x2D', '0x9A', '0x5C', '0xF1'];

export const LinkedListsPlayground: React.FC = () => {
  const [nodes, setNodes] = useState<ListNodeItem[]>(INITIAL_NODES);
  const [doubly, setDoubly] = useState<boolean>(false);
  const [selectedIdx, setSelectedIdx] = useState<number>(1);
  const [walkerIdx, setWalkerIdx] = useState<number | null>(null);
  const [walkingTo, setWalkingTo] = useState<number | null>(null);
  const [rewiredIds, setRewiredIds] = useState<number[]>([]);
  const [nextNum, setNextNum] = useState<number>(5);
  const [status, setStatus] = useState<string>(
    'Notice the scattered addresses (0x1A → 0x4F → 0x09). Insert at Head or After a Node to see O(1) arrow rewiring with ZERO shifting!'
  );

  // Animate step-by-step traversal from HEAD to target
  useEffect(() => {
    if (walkingTo === null) return;
    if (walkerIdx === null) {
      setWalkerIdx(0);
      return;
    }
    if (walkerIdx >= walkingTo) {
      const target = nodes[walkingTo];
      setStatus(
        `Reached Node ${target?.value} (${target?.addr}) after ${walkingTo} pointer hop${walkingTo === 1 ? '' : 's'} starting from HEAD! (O(N) walk)`
      );
      setWalkingTo(null);
      return;
    }
    const id = window.setTimeout(() => {
      setWalkerIdx((i) => (i === null ? 0 : i + 1));
    }, 480);
    return () => window.clearTimeout(id);
  }, [walkingTo, walkerIdx, nodes]);

  const handleInsertHead = () => {
    if (nodes.length >= 6) {
      setStatus('Demo chain holds up to 6 nodes — delete one or Reset.');
      return;
    }
    const newNode: ListNodeItem = {
      id: Date.now() + nextNum,
      addr: ADDR_POOL[nextNum % ADDR_POOL.length],
      value: 10 + nextNum * 7,
    };
    const oldHeadId = nodes[0]?.id;
    setNodes((prev) => [newNode, ...prev]);
    setSelectedIdx(0);
    setWalkerIdx(null);
    setWalkingTo(null);
    setRewiredIds(oldHeadId ? [newNode.id, oldHeadId] : [newNode.id]);
    setNextNum((n) => n + 1);
    setStatus(
      `Inserted ${newNode.value} (${newNode.addr}) at HEAD! Rewired 1 arrow (${newNode.addr} → old HEAD) with ZERO items shifted! (O(1))`
    );
  };

  const handleInsertAfter = () => {
    if (nodes.length >= 6) {
      setStatus('Demo chain holds up to 6 nodes — delete one or Reset.');
      return;
    }
    const safeSel = Math.min(selectedIdx, nodes.length - 1);
    const prevNode = nodes[safeSel];
    const newNode: ListNodeItem = {
      id: Date.now() + nextNum,
      addr: ADDR_POOL[nextNum % ADDR_POOL.length],
      value: 15 + nextNum * 6,
    };
    const next = [...nodes.slice(0, safeSel + 1), newNode, ...nodes.slice(safeSel + 1)];
    setNodes(next);
    setSelectedIdx(safeSel + 1);
    setWalkerIdx(null);
    setWalkingTo(null);
    setRewiredIds([prevNode.id, newNode.id]);
    setNextNum((n) => n + 1);
    setStatus(
      `Spliced ${newNode.value} (${newNode.addr}) after ${prevNode.value}! Only updated arrows around ${prevNode.addr} — trailing nodes never moved in memory!`
    );
  };

  const handleDeleteSelected = () => {
    if (nodes.length <= 2) {
      setStatus('Keep at least 2 nodes so you can see the pointer chain.');
      return;
    }
    const safeSel = Math.min(selectedIdx, nodes.length - 1);
    const removed = nodes[safeSel];
    const prevNode = safeSel > 0 ? nodes[safeSel - 1] : null;
    const next = [...nodes.slice(0, safeSel), ...nodes.slice(safeSel + 1)];
    setNodes(next);
    setSelectedIdx(Math.min(safeSel, next.length - 1));
    setWalkerIdx(null);
    setWalkingTo(null);
    setRewiredIds(prevNode ? [prevNode.id] : []);
    setStatus(
      safeSel === 0
        ? `Removed HEAD (${removed.value})! Moved HEAD badge straight to ${next[0].addr} in 1 step!`
        : `Deleted ${removed.value} (${removed.addr})! ${prevNode?.addr}'s arrow now skips straight past it — zero shifting!`
    );
  };

  const startWalk = () => {
    const safeSel = Math.min(selectedIdx, nodes.length - 1);
    setRewiredIds([]);
    setWalkerIdx(0);
    setWalkingTo(safeSel);
    setStatus(`Walking from HEAD toward node #${safeSel} (${nodes[safeSel].value}) one arrow at a time...`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Singly vs Doubly switcher */}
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
            onClick={() => setDoubly(false)}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: !doubly ? 700 : 500,
              background: !doubly ? 'rgb(var(--surface))' : 'transparent',
              color: !doubly ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: !doubly ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            Singly Linked (Next →)
          </button>
          <button
            type="button"
            onClick={() => setDoubly(true)}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: doubly ? 700 : 500,
              background: doubly ? 'rgb(var(--surface))' : 'transparent',
              color: doubly ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: doubly ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            Doubly Linked (← Prev | Next →)
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setNodes(INITIAL_NODES);
            setSelectedIdx(1);
            setWalkerIdx(null);
            setWalkingTo(null);
            setRewiredIds([]);
            setStatus('Reset linked list back to 4 scattered memory nodes.');
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {/* Chain Canvas */}
      <div
        className="sketch-border-soft"
        style={{
          padding: '1.25rem 0.9rem',
          background: 'rgb(var(--paper))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '0.45rem',
        }}
      >
        {doubly && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))', padding: '0 4px' }}>
            NULL ←
          </span>
        )}

        {nodes.map((node, idx) => {
          const isHead = idx === 0;
          const isTail = idx === nodes.length - 1;
          const isSelected = idx === Math.min(selectedIdx, nodes.length - 1);
          const isWalker = walkerIdx === idx;
          const isRewired = rewiredIds.includes(node.id);
          const nextAddr = nodes[idx + 1]?.addr ?? 'NULL';

          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setWalkerIdx(null);
                  setWalkingTo(null);
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                {/* Role tag */}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '9.5px',
                    fontWeight: 800,
                    color: isWalker
                      ? 'rgb(var(--accent))'
                      : isHead
                        ? 'rgb(var(--done-stroke))'
                        : isTail && doubly
                          ? 'rgb(var(--accent2))'
                          : 'rgb(var(--mute))',
                  }}
                >
                  {isWalker ? '▼ WALKER' : isHead ? 'HEAD' : isTail && doubly ? 'TAIL' : `node #${idx}`}
                </span>

                {/* Node Box */}
                <div
                  style={{
                    minWidth: '92px',
                    borderRadius: '10px',
                    border: `2.2px solid ${
                      isWalker
                        ? 'rgb(var(--accent))'
                        : isRewired
                          ? 'rgb(var(--done-stroke))'
                          : isSelected
                            ? 'rgb(var(--accent2))'
                            : 'rgb(var(--ink) / 0.22)'
                    }`,
                    background: isWalker
                      ? 'rgb(var(--active-bg))'
                      : isRewired
                        ? 'rgb(var(--done-bg))'
                        : isSelected
                          ? 'rgb(var(--read-bg))'
                          : 'rgb(var(--surface))',
                    overflow: 'hidden',
                    transition: 'all 200ms ease',
                  }}
                >
                  <div
                    style={{
                      padding: '2px 6px',
                      background: 'rgb(var(--surface-alt))',
                      borderBottom: '1px solid rgb(var(--ink) / 0.1)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '9.5px',
                      color: 'rgb(var(--mute))',
                    }}
                  >
                    Addr: {node.addr}
                  </div>
                  <div style={{ padding: '0.45rem 0.65rem', fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 800 }}>
                    {node.value}
                  </div>
                  <div
                    style={{
                      padding: '2px 6px',
                      borderTop: '1px dashed rgb(var(--ink) / 0.14)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '9.5px',
                      color: 'rgb(var(--sketch))',
                    }}
                  >
                    next → {nextAddr}
                  </div>
                </div>
              </button>

              {idx < nodes.length - 1 && (
                <div style={{ color: 'rgb(var(--accent))', display: 'inline-flex', alignItems: 'center', paddingTop: '14px' }}>
                  {doubly ? <ArrowLeftRight size={17} /> : <ArrowRight size={17} />}
                </div>
              )}
            </React.Fragment>
          );
        })}

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', paddingTop: '14px', fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'rgb(var(--mute))', fontWeight: 700 }}>
          <ArrowRight size={15} /> NULL
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button type="button" onClick={handleInsertHead} className="cc-btn-solid" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
          <Plus size={13} /> Insert at HEAD (O(1))
        </button>
        <button type="button" onClick={handleInsertAfter} className="cc-btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
          <Plus size={13} /> Splice After Selected
        </button>
        <button type="button" onClick={startWalk} className="cc-btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
          <Footprints size={13} /> Walk From HEAD to Selected
        </button>
        <button type="button" onClick={handleDeleteSelected} className="ui-chip" style={{ padding: '0.4rem 0.72rem', fontWeight: 700 }}>
          <Trash2 size={12} /> Delete Selected
        </button>
      </div>

      <div style={{ padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgb(var(--surface-alt))', fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
        {status}
      </div>
    </div>
  );
};
