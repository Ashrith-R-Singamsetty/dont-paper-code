import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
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
        className="sketch-border"
        style={{
          width: '100%',
          maxWidth: '580px',
          background: 'rgb(var(--paper))',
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
            placeholder="Search Foundations chapters, DSA problems, or companies..."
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
