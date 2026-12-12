import React, { useEffect, useState } from 'react';
import { Search, Terminal, X } from 'lucide-react';
import { DSA_PROBLEMS } from '../../data/dsaProblems';
import { FOUNDATION_CHAPTERS } from '../foundations/foundationsCatalog';
import { TrackKind } from '../../types/curriculum';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelect: (track: TrackKind, id: string) => void;
  onNavigate?: (path: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onSelect, onNavigate }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const foundationMatches = FOUNDATION_CHAPTERS.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.shortTitle.toLowerCase().includes(q) ||
      c.metaphor.toLowerCase().includes(q) ||
      c.tagline.toLowerCase().includes(q)
  );

  const dsaMatches = DSA_PROBLEMS.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.subtitle ?? '').toLowerCase().includes(q) ||
      (p.companies ?? []).some((c) => c.toLowerCase().includes(q))
  );

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '10vh 1rem 1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '580px',
          background: 'rgb(var(--surface))',
          border: '1px solid rgb(var(--ink) / 0.12)',
          borderRadius: '18px',
          boxShadow: '0 20px 48px -12px rgb(var(--ink) / 0.25)',
          overflow: 'hidden',
        }}
      >
        {/* Search Input Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.85rem 1rem',
            borderBottom: '1px solid rgb(var(--ink) / 0.12)',
          }}
        >
          <Search size={17} style={{ color: 'rgb(var(--accent))' }} />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Fieldwork labs, DSA patterns, code drills, or companies..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '14px',
            }}
          />
          <button type="button" onClick={onClose} className="ui-chip">
            <X size={12} /> ESC
          </button>
        </div>

        {/* Results List */}
        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '0.6rem' }}>
          {onNavigate && (!q || 'roadmap gfg geeksforgeeks logic building syllabus dsa tutorial code arena c++ java python compiler scratchpad leetcode star patterns oop foundations'.includes(q)) && (
            <div style={{ marginBottom: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <button
                type="button"
                onClick={() => {
                  onNavigate('/roadmap');
                  onClose();
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.52rem 0.68rem',
                  borderRadius: '10px',
                  background: 'rgb(var(--active-bg))',
                  border: '1px solid rgb(var(--accent) / 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: 'rgb(var(--ink))' }}>
                    Structured DSA &amp; Logic Building Roadmap (591 Curated Items)
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'rgb(var(--sketch))' }}>
                    8 DSA stages (26 topics · 541 items) + 50 Logic Building problems with progress checkboxes
                  </div>
                </div>
                <span className="ui-chip" style={{ color: 'rgb(var(--accent))', fontWeight: 700 }}>/roadmap</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('/code');
                  onClose();
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.52rem 0.68rem',
                  borderRadius: '8px',
                  background: 'rgb(var(--read-bg))',
                  border: '1px solid rgb(var(--accent2) / 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Terminal size={15} style={{ color: 'rgb(var(--accent2))' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13px', color: 'rgb(var(--ink))' }}>
                      Open Fieldwork Code Practice (C++ / Java / Python)
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'rgb(var(--sketch))' }}>
                      50 Foundations &amp; 22 Star Patterns + 30 DSA Drills + Scratchpad
                    </div>
                  </div>
                </div>
                <span className="ui-chip" style={{ color: 'rgb(var(--accent2))', fontWeight: 700 }}>/code</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('/code/patterns');
                  onClose();
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.48rem 0.68rem',
                  borderRadius: '8px',
                  background: 'rgb(var(--done-bg))',
                  border: '1px solid rgb(var(--done-stroke) / 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Terminal size={14} style={{ color: 'rgb(var(--done-stroke))' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '12.5px', color: 'rgb(var(--ink))' }}>
                      22 Star &amp; Number Patterns + Complete OOP Practice
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'rgb(var(--sketch))' }}>
                      Nested loop drills, conditionals, classes, encapsulation, inheritance &amp; polymorphism
                    </div>
                  </div>
                </div>
                <span className="ui-chip" style={{ color: 'rgb(var(--done-stroke))', fontWeight: 700 }}>/code/patterns</span>
              </button>
            </div>
          )}

          {foundationMatches.length > 0 && onNavigate && (
            <div style={{ marginBottom: '0.65rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'rgb(var(--done-stroke))',
                  fontWeight: 700,
                  padding: '0.25rem 0.5rem',
                }}
              >
                Visual Foundations ({foundationMatches.length})
              </div>
              {foundationMatches.map((chap) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    onNavigate(`/foundations/${chap.id}`);
                    onClose();
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.52rem 0.65rem',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '13.5px' }}>
                      {chap.number}. {chap.title}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'rgb(var(--mute))' }}>{chap.metaphor}</div>
                  </div>
                  <span
                    className="ui-chip"
                    style={{
                      borderColor: 'rgb(var(--done-stroke) / 0.45)',
                      background: 'rgb(var(--done-bg))',
                      color: 'rgb(var(--done-stroke))',
                      fontWeight: 700,
                    }}
                  >
                    Visual Lab
                  </span>
                </button>
              ))}
            </div>
          )}

          {dsaMatches.length > 0 ? (
            <div style={{ marginBottom: '0.25rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'rgb(var(--mute))',
                  padding: '0.25rem 0.5rem',
                }}
              >
                DSA Visual Problems ({dsaMatches.length})
              </div>
              {dsaMatches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect('dsa', item.id);
                    onClose();
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.55rem 0.65rem',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '13.5px' }}>{item.title}</div>
                    <div style={{ fontSize: '11.5px', color: 'rgb(var(--mute))' }}>{item.subtitle ?? ''}</div>
                  </div>
                  <span className="ui-chip">{item.leetcode?.difficulty ?? item.difficulty ?? 'Medium'}</span>
                </button>
              ))}
            </div>
          ) : foundationMatches.length === 0 ? (
            <div
              style={{
                padding: '1.5rem',
                textAlign: 'center',
                fontSize: '13px',
                color: 'rgb(var(--mute))',
              }}
            >
              No matching chapters or DSA problems found.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
