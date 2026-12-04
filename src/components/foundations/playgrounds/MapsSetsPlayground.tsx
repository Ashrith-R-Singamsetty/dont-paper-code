import React, { useState } from 'react';
import { ArrowRight, KeyRound, Plus, RotateCcw, Search, Sparkles } from 'lucide-react';

interface DrawerEntry {
  key: string;
  value: string;
}

const BUCKET_COUNT = 5;

function computeVisualHash(rawKey: string): { letters: { ch: string; val: number }[]; sum: number; bucket: number } {
  const cleaned = rawKey.trim();
  const letters: { ch: string; val: number }[] = [];
  let sum = 0;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    const upper = ch.toUpperCase();
    const code = upper.charCodeAt(0);
    const val = code >= 65 && code <= 90 ? code - 64 : (code % 26) + 1;
    letters.push({ ch, val });
    sum += val;
  }
  return { letters, sum, bucket: sum % BUCKET_COUNT };
}

const INITIAL_ENTRIES: DrawerEntry[] = [
  { key: 'Apple', value: '$2' },
  { key: 'Mint', value: '$1' },
  { key: 'Kiwi', value: '$4' },
  { key: 'Peach', value: '$3' },
  { key: 'Lime', value: '$2' },
];

type VennMode = 'union' | 'intersection' | 'onlyA' | 'onlyB' | 'exclusive';

const INITIAL_CLUB_A = ['Maya', 'Liam', 'Zoe', 'Noah'];
const INITIAL_CLUB_B = ['Zoe', 'Noah', 'Aria', 'Kai'];

export const MapsSetsPlayground: React.FC = () => {
  const [mode, setMode] = useState<'hashmap' | 'sets'>('hashmap');

  // Hash Map state
  const [entries, setEntries] = useState<DrawerEntry[]>(INITIAL_ENTRIES);
  const [keyInput, setKeyInput] = useState<string>('Mango');
  const [valInput, setValInput] = useState<string>('$5');
  const [activeKey, setActiveKey] = useState<string>('Peach');
  const [statusMsg, setStatusMsg] = useState<string>(
    'Pick a key or click "Insert Mango (Collision!)" to watch the Hash Funnel route straight to a drawer.'
  );

  // Set / Venn state
  const [clubA, setClubA] = useState<string[]>(INITIAL_CLUB_A);
  const [clubB, setClubB] = useState<string[]>(INITIAL_CLUB_B);
  const [vennMode, setVennMode] = useState<VennMode>('intersection');
  const [setNotice, setSetNotice] = useState<string>(
    'Click any set operation below to highlight matching members across Club A and Club B.'
  );

  const buckets: DrawerEntry[][] = Array.from({ length: BUCKET_COUNT }, () => []);
  entries.forEach((entry) => {
    const { bucket } = computeVisualHash(entry.key);
    buckets[bucket].push(entry);
  });

  const activeHash = computeVisualHash(activeKey || 'Apple');

  const handleStore = (k: string, v: string) => {
    const cleanKey = k.trim();
    const cleanVal = v.trim() || '$1';
    if (!cleanKey) return;
    setActiveKey(cleanKey);
    const { sum, bucket } = computeVisualHash(cleanKey);
    const exists = entries.some((e) => e.key.toLowerCase() === cleanKey.toLowerCase());
    if (exists) {
      setEntries((prev) =>
        prev.map((e) => (e.key.toLowerCase() === cleanKey.toLowerCase() ? { key: e.key, value: cleanVal } : e))
      );
      setStatusMsg(`Updated "${cleanKey}" → ${cleanVal} directly inside Drawer #${bucket} (sum ${sum} mod 5).`);
    } else {
      const collisionCount = buckets[bucket].length;
      setEntries((prev) => [...prev, { key: cleanKey, value: cleanVal }]);
      setStatusMsg(
        collisionCount > 0
          ? `Stored "${cleanKey}" → ${cleanVal} in Drawer #${bucket}! Notice it chained cleanly alongside ${buckets[bucket].map((b) => `"${b.key}"`).join(', ')}.`
          : `Stored "${cleanKey}" → ${cleanVal} directly in empty Drawer #${bucket} (1 instant jump!).`
      );
    }
  };

  const handleLookup = (k: string) => {
    const cleanKey = k.trim();
    if (!cleanKey) return;
    setActiveKey(cleanKey);
    const { bucket } = computeVisualHash(cleanKey);
    const found = buckets[bucket].find((e) => e.key.toLowerCase() === cleanKey.toLowerCase());
    if (found) {
      setStatusMsg(
        `Instant Lookup: Funnel jumped straight to Drawer #${bucket} and found "${found.key}" → ${found.value} without scanning the other 4 drawers!`
      );
    } else {
      setStatusMsg(`Funnel jumped straight to Drawer #${bucket} — "${cleanKey}" is not stored there (instant miss!).`);
    }
  };

  // Set operations computation
  const setA = new Set(clubA);
  const setB = new Set(clubB);
  const onlyA = clubA.filter((x) => !setB.has(x));
  const both = clubA.filter((x) => setB.has(x));
  const onlyB = clubB.filter((x) => !setA.has(x));
  const union = [...onlyA, ...both, ...onlyB];
  const exclusive = [...onlyA, ...onlyB];

  const vennMeta: Record<VennMode, { label: string; symbol: string; items: string[]; caption: string }> = {
    union: {
      label: 'Union',
      symbol: 'A ∪ B',
      items: union,
      caption: 'Everyone in Club A, Club B, or both — duplicates are automatically kept only once!',
    },
    intersection: {
      label: 'Intersection',
      symbol: 'A ∩ B',
      items: both,
      caption: 'Only members who belong to BOTH Club A and Club B at the same time.',
    },
    onlyA: {
      label: 'Only A',
      symbol: 'A − B',
      items: onlyA,
      caption: 'Members in Club A after removing anyone who is also in Club B.',
    },
    onlyB: {
      label: 'Only B',
      symbol: 'B − A',
      items: onlyB,
      caption: 'Members in Club B after removing anyone who is also in Club A.',
    },
    exclusive: {
      label: 'Exclusive',
      symbol: 'A △ B',
      items: exclusive,
      caption: 'Members in one club OR the other, but NOT in both.',
    },
  };

  const activeVenn = vennMeta[vennMode];
  const highlightLeft = vennMode === 'union' || vennMode === 'onlyA' || vennMode === 'exclusive';
  const highlightCenter = vennMode === 'union' || vennMode === 'intersection';
  const highlightRight = vennMode === 'union' || vennMode === 'onlyB' || vennMode === 'exclusive';

  const handleTryAddDuplicate = () => {
    setSetNotice('Tried adding "Maya" to Club A again → Ignored! A Set guarantees every member appears at most once.');
  };

  const handleAddFreshMember = (target: 'A' | 'B') => {
    const candidate = target === 'A' ? 'Leo' : 'Sam';
    if (target === 'A') {
      if (setA.has(candidate)) {
        setSetNotice(`"${candidate}" is already in Club A — Sets reject duplicates!`);
      } else {
        setClubA((prev) => [...prev, candidate]);
        setSetNotice(`Added unique member "${candidate}" to Club A!`);
      }
    } else {
      if (setB.has(candidate)) {
        setSetNotice(`"${candidate}" is already in Club B — Sets reject duplicates!`);
      } else {
        setClubB((prev) => [...prev, candidate]);
        setSetNotice(`Added unique member "${candidate}" to Club B!`);
      }
    }
  };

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
            onClick={() => setMode('hashmap')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: mode === 'hashmap' ? 700 : 500,
              background: mode === 'hashmap' ? 'rgb(var(--surface))' : 'transparent',
              color: mode === 'hashmap' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: mode === 'hashmap' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Hash-Drawer Machine
          </button>
          <button
            type="button"
            onClick={() => setMode('sets')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: mode === 'sets' ? 700 : 500,
              background: mode === 'sets' ? 'rgb(var(--surface))' : 'transparent',
              color: mode === 'sets' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: mode === 'sets' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Interactive Venn Sets
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setEntries(INITIAL_ENTRIES);
            setActiveKey('Peach');
            setKeyInput('Mango');
            setValInput('$5');
            setStatusMsg('Reset drawers to 5 clean initial keys.');
            setClubA(INITIAL_CLUB_A);
            setClubB(INITIAL_CLUB_B);
            setVennMode('intersection');
            setSetNotice('Reset Club A and Club B members.');
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {mode === 'hashmap' ? (
        <>
          {/* Quick interactive action presets */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => handleLookup('Peach')}
              className="ui-chip"
              style={{ padding: '0.34rem 0.72rem', fontSize: '12px', fontWeight: 700 }}
            >
              <Search size={12} /> Lookup "Peach"
            </button>
            <button
              type="button"
              onClick={() => handleStore('Mango', '$5')}
              className="ui-chip"
              style={{
                padding: '0.34rem 0.72rem',
                fontSize: '12px',
                fontWeight: 700,
                borderColor: 'rgb(var(--accent))',
                background: 'rgb(var(--active-bg))',
                color: 'rgb(var(--accent))',
              }}
            >
              <Plus size={12} /> Store "Mango" → $5 (Triggers Collision!)
            </button>
            <button
              type="button"
              onClick={() => handleStore('Berry', '$6')}
              className="ui-chip"
              style={{
                padding: '0.34rem 0.72rem',
                fontSize: '12px',
                fontWeight: 700,
                borderColor: 'rgb(var(--accent2))',
                background: 'rgb(var(--read-bg))',
                color: 'rgb(var(--accent2))',
              }}
            >
              <Plus size={12} /> Store "Berry" → $6
            </button>
            <button
              type="button"
              onClick={() => handleLookup('Banana')}
              className="ui-chip"
              style={{ padding: '0.34rem 0.72rem', fontSize: '12px', fontWeight: 700 }}
            >
              <Search size={12} /> Lookup Missing "Banana"
            </button>
          </div>

          {/* Custom Key / Value entry row */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '0.75rem 0.9rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.55rem',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'rgb(var(--sketch))' }}>Try any key:</span>
            <input
              type="text"
              value={keyInput}
              maxLength={12}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Key name"
              style={{
                width: '120px',
                padding: '0.36rem 0.6rem',
                borderRadius: '6px',
                border: '1px solid rgb(var(--ink) / 0.2)',
                background: 'rgb(var(--surface))',
                color: 'rgb(var(--ink))',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
              }}
            />
            <input
              type="text"
              value={valInput}
              maxLength={8}
              onChange={(e) => setValInput(e.target.value)}
              placeholder="Value"
              style={{
                width: '76px',
                padding: '0.36rem 0.6rem',
                borderRadius: '6px',
                border: '1px solid rgb(var(--ink) / 0.2)',
                background: 'rgb(var(--surface))',
                color: 'rgb(var(--ink))',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
              }}
            />
            <button
              type="button"
              onClick={() => handleStore(keyInput, valInput)}
              className="cc-btn-solid"
              style={{ padding: '0.36rem 0.8rem', fontSize: '12px' }}
            >
              <Plus size={13} /> Store Pair
            </button>
            <button
              type="button"
              onClick={() => handleLookup(keyInput)}
              className="cc-btn-outline"
              style={{ padding: '0.36rem 0.8rem', fontSize: '12px' }}
            >
              <Search size={13} /> Look Up
            </button>
          </div>

          {/* Visual Hash Funnel + 5 Drawers */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              alignItems: 'center',
            }}
          >
            {/* Left: Hash Funnel Card */}
            <div
              className="sketch-border-soft"
              style={{
                padding: '1rem',
                background: 'rgb(var(--paper))',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.7rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--accent))', textTransform: 'uppercase' }}>
                  Visual Hash Funnel
                </span>
                <KeyRound size={14} style={{ color: 'rgb(var(--accent))' }} />
              </div>

              <div
                style={{
                  padding: '0.55rem 0.8rem',
                  borderRadius: '8px',
                  border: '2px solid rgb(var(--accent))',
                  background: 'rgb(var(--active-bg))',
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '14px',
                  fontWeight: 800,
                }}
              >
                Input Key: "{activeKey}"
              </div>

              {/* Letter values breakdown */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', justifyContent: 'center' }}>
                {activeHash.letters.slice(0, 8).map((item, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '2px 6px',
                      borderRadius: '5px',
                      background: 'rgb(var(--surface))',
                      border: '1px solid rgb(var(--ink) / 0.14)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                    }}
                  >
                    {item.ch}={item.val}
                  </span>
                ))}
              </div>

              <div
                style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: '8px',
                  background: 'rgb(var(--surface))',
                  border: '1px dashed rgb(var(--ink) / 0.22)',
                  fontSize: '12px',
                  textAlign: 'center',
                  color: 'rgb(var(--sketch))',
                }}
              >
                Letter Sum = <strong>{activeHash.sum}</strong> → Remainder after ÷ 5 ={' '}
                <strong style={{ color: 'rgb(var(--done-stroke))', fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
                  Drawer #{activeHash.bucket}
                </strong>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', fontSize: '12px', color: 'rgb(var(--done-stroke))', fontWeight: 700 }}>
                Jump directly to Drawer #{activeHash.bucket} <ArrowRight size={14} />
              </div>
            </div>

            {/* Right: 5 Storage Drawers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {buckets.map((bucketItems, idx) => {
                const isTarget = idx === activeHash.bucket;
                const hasCollision = bucketItems.length > 1;
                return (
                  <div
                    key={idx}
                    style={{
                      padding: '0.6rem 0.8rem',
                      borderRadius: '9px',
                      border: `2px solid ${isTarget ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)'}`,
                      background: isTarget ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      flexWrap: 'wrap',
                      transition: 'all 180ms ease',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        minWidth: '72px',
                        color: isTarget ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
                      }}
                    >
                      Drawer #{idx}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap', flex: 1 }}>
                      {bucketItems.length === 0 ? (
                        <span style={{ fontSize: '11.5px', color: 'rgb(var(--mute))', fontStyle: 'italic' }}>empty</span>
                      ) : (
                        bucketItems.map((entry, eIdx) => {
                          const isKeyMatch = entry.key.toLowerCase() === activeKey.toLowerCase();
                          return (
                            <React.Fragment key={entry.key}>
                              {eIdx > 0 && <span style={{ color: 'rgb(var(--accent))', fontWeight: 800 }}>→</span>}
                              <button
                                type="button"
                                onClick={() => handleLookup(entry.key)}
                                style={{
                                  padding: '0.24rem 0.55rem',
                                  borderRadius: '6px',
                                  border: `1.5px solid ${isKeyMatch ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.18)'}`,
                                  background: isKeyMatch ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '11.5px',
                                  fontWeight: 700,
                                  color: 'rgb(var(--ink))',
                                }}
                              >
                                {entry.key} : {entry.value}
                              </button>
                            </React.Fragment>
                          );
                        })
                      )}
                    </div>

                    {hasCollision && (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '9.5px',
                          fontWeight: 700,
                          padding: '2px 6px',
                          borderRadius: '4px',
                          background: 'rgb(var(--active-bg))',
                          color: 'rgb(var(--accent))',
                          border: '1px solid rgb(var(--accent))',
                        }}
                      >
                        CHAIN ({bucketItems.length})
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              padding: '0.6rem 0.85rem',
              borderRadius: '8px',
              background: 'rgb(var(--surface-alt))',
              fontSize: '12.5px',
              color: 'rgb(var(--sketch))',
            }}
          >
            {statusMsg}
          </div>
        </>
      ) : (
        <>
          {/* Set operation selector pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {(['union', 'intersection', 'onlyA', 'onlyB', 'exclusive'] as VennMode[]).map((m) => {
              const info = vennMeta[m];
              const active = vennMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setVennMode(m)}
                  className="ui-chip"
                  style={{
                    padding: '0.38rem 0.78rem',
                    fontSize: '12px',
                    fontWeight: 700,
                    borderColor: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.15)',
                    background: active ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
                    color: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
                  }}
                >
                  {info.label} <span style={{ fontFamily: 'var(--font-mono)', opacity: 0.85 }}>({info.symbol})</span>
                </button>
              );
            })}
          </div>

          {/* Interactive SVG Venn Diagram + Result Panel */}
          <div
            className="sketch-border-soft"
            style={{
              padding: '1rem',
              background: 'rgb(var(--paper))',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              alignItems: 'center',
            }}
          >
            <svg viewBox="0 0 380 210" style={{ width: '100%', maxWidth: '380px', margin: '0 auto', display: 'block' }}>
              <defs>
                <clipPath id="venn-clip-a">
                  <circle cx="145" cy="108" r="76" />
                </clipPath>
                <clipPath id="venn-clip-b">
                  <circle cx="235" cy="108" r="76" />
                </clipPath>
              </defs>

              {/* Base circles */}
              <circle
                cx="145"
                cy="108"
                r="76"
                fill={highlightLeft ? 'rgb(var(--done-stroke) / 0.25)' : 'rgb(var(--surface-alt))'}
                stroke="rgb(var(--accent2))"
                strokeWidth="2.4"
              />
              <circle
                cx="235"
                cy="108"
                r="76"
                fill={highlightRight ? 'rgb(var(--done-stroke) / 0.25)' : 'rgb(var(--surface-alt))'}
                stroke="rgb(var(--accent))"
                strokeWidth="2.4"
              />

              {/* Center intersection lens override */}
              <g clipPath="url(#venn-clip-a)">
                <circle
                  cx="235"
                  cy="108"
                  r="76"
                  fill={highlightCenter ? 'rgb(var(--done-stroke) / 0.42)' : 'rgb(var(--paper))'}
                />
              </g>

              {/* Crisp outlines on top */}
              <circle cx="145" cy="108" r="76" fill="none" stroke="rgb(var(--accent2))" strokeWidth="2.4" />
              <circle cx="235" cy="108" r="76" fill="none" stroke="rgb(var(--accent))" strokeWidth="2.4" />

              {/* Headers */}
              <text x="112" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(var(--accent2))">
                Club A (Music)
              </text>
              <text x="268" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(var(--accent))">
                Club B (Robotics)
              </text>

              {/* Only A members */}
              {onlyA.map((name, i) => (
                <text
                  key={name}
                  x="108"
                  y={92 + i * 22}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight={highlightLeft ? '800' : '500'}
                  fill={highlightLeft ? 'rgb(var(--ink))' : 'rgb(var(--mute))'}
                >
                  {name}
                </text>
              ))}

              {/* Intersection members */}
              {both.map((name, i) => (
                <text
                  key={name}
                  x="190"
                  y={98 + i * 22}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight={highlightCenter ? '800' : '500'}
                  fill={highlightCenter ? 'rgb(var(--ink))' : 'rgb(var(--mute))'}
                >
                  {name}
                </text>
              ))}

              {/* Only B members */}
              {onlyB.map((name, i) => (
                <text
                  key={name}
                  x="272"
                  y={92 + i * 22}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight={highlightRight ? '800' : '500'}
                  fill={highlightRight ? 'rgb(var(--ink))' : 'rgb(var(--mute))'}
                >
                  {name}
                </text>
              ))}
            </svg>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--done-stroke))', textTransform: 'uppercase' }}>
                  Resulting Set · {activeVenn.symbol}
                </div>
                <p style={{ margin: '0.25rem 0 0', fontSize: '12.5px', color: 'rgb(var(--sketch))', lineHeight: 1.5 }}>
                  {activeVenn.caption}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {activeVenn.items.map((name) => (
                  <span
                    key={name}
                    className="ui-chip"
                    style={{
                      padding: '0.28rem 0.65rem',
                      fontWeight: 700,
                      borderColor: 'rgb(var(--done-stroke))',
                      background: 'rgb(var(--done-bg))',
                      color: 'rgb(var(--done-stroke))',
                    }}
                  >
                    {name}
                  </span>
                ))}
              </div>

              {/* Uniqueness test buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '0.3rem', borderTop: '1px dashed rgb(var(--ink) / 0.14)' }}>
                <button
                  type="button"
                  onClick={handleTryAddDuplicate}
                  className="ui-chip"
                  style={{ padding: '0.3rem 0.65rem', fontSize: '11.5px', fontWeight: 700 }}
                >
                  <Sparkles size={12} /> Try Adding Duplicate "Maya"
                </button>
                <button
                  type="button"
                  onClick={() => handleAddFreshMember('A')}
                  className="ui-chip"
                  style={{ padding: '0.3rem 0.65rem', fontSize: '11.5px', fontWeight: 700 }}
                >
                  + Add "Leo" to A
                </button>
                <button
                  type="button"
                  onClick={() => handleAddFreshMember('B')}
                  className="ui-chip"
                  style={{ padding: '0.3rem 0.65rem', fontSize: '11.5px', fontWeight: 700 }}
                >
                  + Add "Sam" to B
                </button>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '0.6rem 0.85rem',
              borderRadius: '8px',
              background: 'rgb(var(--surface-alt))',
              fontSize: '12.5px',
              color: 'rgb(var(--sketch))',
            }}
          >
            {setNotice}
          </div>
        </>
      )}
    </div>
  );
};
