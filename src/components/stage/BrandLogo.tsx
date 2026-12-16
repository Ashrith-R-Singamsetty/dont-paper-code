import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

/**
 * Exact byte-sized-algorithms.vercel.app brand lockup:
 * 32x32 8px tile with isometric stacked layers + tight Inter wordmark + coral Lab badge.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
      <span
        aria-hidden="true"
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'var(--brand-tile)',
          boxShadow: '0 2px 5px -2px #2b2c3073',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 6.5L25 11L16 15.5L7 11Z"
            fill="var(--coral)"
            stroke="var(--coral)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7 16L16 20.5L25 16"
            stroke="var(--brand-line)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 21.5L16 26L25 21.5"
            stroke="var(--brand-line)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontFamily: 'var(--font-hand)',
            fontSize: '18.5px',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            color: 'var(--ink-hex)',
            whiteSpace: 'nowrap',
          }}
        >
          <span>Field</span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1px 7px',
              borderRadius: '6px',
              background: 'var(--lab-chip-bg)',
              color: 'var(--lab-chip-fg)',
              fontSize: '15px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.35,
            }}
          >
            Lab
          </span>
        </span>
      )}
    </span>
  );
};
