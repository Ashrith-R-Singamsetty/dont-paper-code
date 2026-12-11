import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Flame,
  FlaskConical,
  Moon,
  Play,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
  WifiOff,
  X,
} from 'lucide-react';
import { DSA_PATTERNS, DSA_PROBLEMS } from '../../data/dsaProblems';
import { FOUNDATION_CHAPTERS, FOUNDATION_UNITS } from '../foundations/foundationsCatalog';
import { CURATED_PLAYLISTS, getPlaylistMatches } from '../../data/playlists';
import { TrackKind } from '../../types/curriculum';

interface LandingViewProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onLaunchWorkspace: (track: TrackKind, itemId: string) => void;
  onNavigate: (path: string) => void;
  solvedIds: Set<string>;
}

const HERO_STEPS = [
  { L: 0, R: 5, sum: 10, note: 'nums[0] + nums[5] = 1 + 9 = 10 > 9 → move R left', matched: false },
  { L: 0, R: 4, sum: 9, note: 'nums[0] + nums[4] = 1 + 8 = 9 == target! Found in O(n) time', matched: true },
];

export const LandingView: React.FC<LandingViewProps> = ({
  theme,
  onToggleTheme,
  onOpenSearch,
  onLaunchWorkspace,
  onNavigate,
  solvedIds,
}) => {
  const [heroStepIdx, setHeroStepIdx] = useState(0);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>('two-pointers');
  const [quickFilter, setQuickFilter] = useState('');
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroStepIdx((i) => (i + 1) % HERO_STEPS.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  const heroStep = HERO_STEPS[heroStepIdx];
  const heroArr = [1, 2, 4, 6, 8, 9];
  const q = quickFilter.trim().toLowerCase();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Polished Navbar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          borderBottom: '1px solid rgb(var(--ink) / 0.08)',
          background: 'rgb(var(--paper) / 0.88)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            maxWidth: '1220px',
            margin: '0 auto',
            padding: '0 1.5rem',
            height: '62px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          {/* Brand Logo & Title */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              textAlign: 'left',
              cursor: 'pointer',
              background: 'none',
              border: 'none',
              padding: 0,
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgb(var(--accent))',
                color: 'rgb(var(--paper))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontWeight: 800,
                fontSize: '13px',
                boxShadow: '0 2px 8px rgb(var(--accent) / 0.3)',
                flexShrink: 0,
              }}
            >
              !P
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-hand)',
                  fontWeight: 800,
                  fontSize: '1.02rem',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                  color: 'rgb(var(--ink))',
                }}
              >
                Don&apos;t Paper Code
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: 'rgb(var(--mute))',
                  letterSpacing: '0.02em',
                }}
              >
                Foundations · Visual DSA · Code Arena · Aptitude
              </div>
            </div>
          </button>

          {/* Clean Navigation & Utility Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <nav style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <button
                type="button"
                onClick={() => onNavigate('/foundations')}
                className="nav-link"
              >
                <Compass size={14} style={{ color: 'rgb(var(--done-stroke))' }} />
                <span>Foundations</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/dsa')}
                className="nav-link"
              >
                <Code2 size={14} style={{ color: 'rgb(var(--accent))' }} />
                <span>DSA Patterns</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/code')}
                className="nav-link"
              >
                <Terminal size={14} style={{ color: 'rgb(var(--accent2))' }} />
                <span>Code Arena</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/aptitude')}
                className="nav-link"
              >
                <Sparkles size={14} style={{ color: 'rgb(var(--accent))' }} />
                <span>Aptitude</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/progress')}
                className="nav-link"
              >
                <BarChart3 size={14} style={{ color: 'rgb(var(--accent))' }} />
                <span>Progress</span>
              </button>
            </nav>

            {/* Subtle Divider */}
            <div
              style={{
                width: '1px',
                height: '20px',
                background: 'rgb(var(--ink) / 0.1)',
                margin: '0 0.2rem',
              }}
            />

            {/* Clean Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="nav-search-btn"
              title="Jump to problem or pattern (Ctrl+K / ⌘K)"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Search size={13} style={{ color: 'rgb(var(--mute))' }} />
                <span>Jump to problem...</span>
              </div>
              <kbd
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  padding: '2px 5px',
                  borderRadius: '4px',
                  background: 'rgb(var(--ink) / 0.07)',
                  border: '1px solid rgb(var(--ink) / 0.12)',
                  color: 'rgb(var(--mute))',
                  fontWeight: 600,
                }}
              >
                ⌘K
              </kbd>
            </button>

            {/* Solved Stats Pill -> Links to Candidate Progress Dashboard */}
            <button
              type="button"
              onClick={() => onNavigate('/progress')}
              className="status-pill"
              style={{ cursor: 'pointer' }}
              title="Open Candidate Progress & Spaced Recall Dashboard (/progress)"
            >
              <Flame size={12} style={{ color: 'rgb(var(--accent))' }} />
              <span>{solvedIds.size} Solved</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="nav-icon-btn"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1220px', width: '100%', margin: '0 auto', padding: '2.5rem 1.5rem 3.5rem' }}>
        {/* Hero Section */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
            gap: '2.25rem',
            alignItems: 'center',
            marginBottom: '2.75rem',
          }}
        >
          {/* Left Pitch */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {/* Unified Announcement Pill */}
            <div style={{ display: 'inline-flex', alignItems: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.3rem 0.85rem',
                  borderRadius: '999px',
                  background: 'rgb(var(--accent) / 0.08)',
                  border: '1px solid rgb(var(--accent) / 0.22)',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'rgb(var(--accent))',
                  letterSpacing: '0.02em',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={11} />
                  INTERACTIVE VISUAL STUDIO
                </span>
                <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'currentColor', opacity: 0.6 }} />
                <span style={{ color: 'rgb(var(--sketch))', fontWeight: 500 }}>
                  {FOUNDATION_CHAPTERS.length} Visual Foundations · {DSA_PROBLEMS.length} DSA Stages · Aptitude Studio
                </span>
              </div>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-hand)',
                fontSize: 'clamp(2.1rem, 3.8vw, 2.9rem)',
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                color: 'rgb(var(--ink))',
              }}
            >
              Stop memorizing static solutions.{' '}
              <span style={{ color: 'rgb(var(--accent))' }}>Don&apos;t Paper Code.</span>
            </h1>

            <p style={{ fontSize: '1rem', color: 'rgb(var(--sketch))', lineHeight: 1.62, maxWidth: '560px' }}>
              New to coding? Start with language-free <strong>Visual Foundations</strong> (loops, recursion, sorting,
              and OOP with zero syntax) — then step through <strong>DSA Patterns</strong> and timed{' '}
              <strong>Aptitude</strong> mocks.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
              <button
                type="button"
                onClick={() => onNavigate('/foundations')}
                className="cc-btn-outline"
                style={{
                  borderColor: 'rgb(var(--done-stroke) / 0.65)',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                }}
              >
                <Compass size={14} /> Visual Foundations
              </button>
              <button
                type="button"
                onClick={() => onLaunchWorkspace('dsa', DSA_PROBLEMS[0].id)}
                className="cc-btn-solid"
              >
                <Play size={14} /> Launch DSA Stage
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/code')}
                className="cc-btn-outline"
                style={{
                  borderColor: 'rgb(var(--accent2) / 0.65)',
                  background: 'rgb(var(--read-bg))',
                  color: 'rgb(var(--accent2))',
                }}
              >
                <Terminal size={14} /> Code Arena (C++/Java/Py)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/aptitude')}
                className="cc-btn-outline"
              >
                <Sparkles size={14} /> Practice Aptitude
              </button>
            </div>

            {/* Competitive Moats Feature Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.15rem' }}>
              <span style={{ fontSize: '11px', color: 'rgb(var(--mute))', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FlaskConical size={12} style={{ color: 'rgb(var(--accent))' }} /> Custom Input Generator
              </span>
              <span style={{ fontSize: '11px', color: 'rgb(var(--mute))', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Sparkles size={12} style={{ color: 'rgb(var(--accent))' }} /> Mock Interview Mode
              </span>
              <span style={{ fontSize: '11px', color: 'rgb(var(--mute))', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <WifiOff size={12} style={{ color: 'rgb(var(--accent))' }} /> Offline PWA Studio
              </span>
            </div>
          </div>

          {/* Right Live Interactive Preview Card */}
          <div
            className="sketch-border"
            style={{
              background: 'rgb(var(--surface))',
              padding: '1.2rem 1.35rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 8px 30px rgb(var(--ink) / 0.05)',
            }}
          >
            {/* Window Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '0.85rem',
                borderBottom: '1px solid rgb(var(--ink) / 0.08)',
                marginBottom: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: 'rgb(var(--ink) / 0.18)' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: 'rgb(var(--ink) / 0.18)' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: 'rgb(var(--ink) / 0.18)' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))', marginLeft: '0.35rem' }}>
                  Two Sum II · Sorted Array Stage
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: '999px',
                    background: 'rgb(var(--done-stroke) / 0.12)',
                    color: 'rgb(var(--done-stroke))',
                  }}
                >
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'currentColor' }} />
                  LIVE PREVIEW
                </span>
                <span
                  className="ui-chip"
                  style={{
                    borderColor: heroStep.matched ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent) / 0.4)',
                    color: heroStep.matched ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent))',
                    fontWeight: 700,
                  }}
                >
                  {heroStep.matched ? '✓ Match [0, 4]' : `sum = ${heroStep.sum}`}
                </span>
              </div>
            </div>

            {/* Array Cells with Pointer Shifts */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0.55rem',
                padding: '0.85rem 0 1.25rem',
              }}
            >
              {heroArr.map((val, idx) => {
                const isL = idx === heroStep.L;
                const isR = idx === heroStep.R;
                const isActive = isL || isR;

                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      opacity: idx > heroStep.R ? 0.35 : 1,
                      transition: 'all 280ms ease',
                    }}
                  >
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '8px',
                        border: `2px solid ${
                          heroStep.matched && isActive
                            ? 'rgb(var(--done-stroke))'
                            : isActive
                              ? 'rgb(var(--accent))'
                              : 'rgb(var(--ink) / 0.18)'
                        }`,
                        background:
                          heroStep.matched && isActive
                            ? 'rgb(var(--done-bg))'
                            : isActive
                              ? 'rgb(var(--active-bg))'
                              : 'rgb(var(--idle-bg))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        fontSize: '15px',
                        boxShadow: isActive ? '0 2px 10px rgb(var(--accent) / 0.2)' : 'none',
                        transition: 'all 240ms ease',
                      }}
                    >
                      {val}
                    </div>
                    {(isL || isR) && (
                      <span
                        style={{
                          marginTop: '5px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: isL ? 'rgb(var(--accent))' : 'rgb(var(--accent2))',
                        }}
                      >
                        ↑{isL ? 'L' : 'R'}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Execution Console Output */}
            <div
              className="sketch-border-soft"
              style={{
                padding: '0.55rem 0.85rem',
                background: 'rgb(var(--paper))',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <span>{heroStep.note}</span>
              <button
                type="button"
                onClick={() => setHeroStepIdx((i) => (i + 1) % HERO_STEPS.length)}
                style={{
                  fontSize: '10.5px',
                  color: 'rgb(var(--mute))',
                  cursor: 'pointer',
                  border: 'none',
                  background: 'none',
                  textDecoration: 'underline',
                }}
              >
                Step {heroStepIdx + 1}/2
              </button>
            </div>
          </div>
        </section>

        {/* Pre-DSA Visual Foundations Spotlight Card */}
        <section style={{ marginBottom: '2.25rem' }}>
          <div
            className="sketch-border-soft"
            style={{
              padding: '1.25rem 1.4rem',
              background: 'rgb(var(--surface))',
              borderColor: 'rgb(var(--done-stroke) / 0.4)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.95rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', maxWidth: '680px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span
                    className="ui-chip"
                    style={{
                      fontWeight: 700,
                      borderColor: 'rgb(var(--done-stroke) / 0.5)',
                      background: 'rgb(var(--done-bg))',
                      color: 'rgb(var(--done-stroke))',
                    }}
                  >
                    <Compass size={12} /> STAGE 0 · LANGUAGE-FREE VISUAL FOUNDATIONS
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))' }}>
                    Zero code syntax · {FOUNDATION_CHAPTERS.length} interactive sandboxes · {FOUNDATION_UNITS.length} units
                  </span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-hand)', fontSize: '1.3rem', fontWeight: 800, lineHeight: 1.2 }}>
                  Master every programming foundation visually before writing DSA code.
                </h2>
                <p style={{ fontSize: '13px', color: 'rgb(var(--sketch))', lineHeight: 1.55 }}>
                  Play directly with loops, arrays, strings, linked lists, stacks, queues, complete OOP (all 4 pillars),
                  sorting, recursion, trees &amp; graphs, and runtime memory — 100% language-free.
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('/foundations')}
                  className="cc-btn-solid"
                  style={{
                    background: 'rgb(var(--done-stroke))',
                    color: '#fff',
                    padding: '0.58rem 1.05rem',
                    fontSize: '12.5px',
                  }}
                >
                  Open Visual Labs <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/code/patterns')}
                  className="cc-btn-outline"
                  style={{
                    borderColor: 'rgb(var(--accent2) / 0.55)',
                    background: 'rgb(var(--read-bg))',
                    color: 'rgb(var(--accent2))',
                    padding: '0.58rem 0.95rem',
                    fontSize: '12.5px',
                  }}
                >
                  <Terminal size={13} /> Code 22 Star Patterns &amp; OOP
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(255px, 1fr))',
                gap: '0.7rem',
              }}
            >
              {FOUNDATION_UNITS.map((unit) => {
                const unitChaps = FOUNDATION_CHAPTERS.filter((c) => c.unitId === unit.id);
                return (
                  <div
                    key={unit.id}
                    style={{
                      padding: '0.75rem 0.85rem',
                      borderRadius: '9px',
                      background: 'rgb(var(--surface-alt))',
                      border: '1px solid rgb(var(--ink) / 0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 800,
                        letterSpacing: '0.04em',
                        color: 'rgb(var(--done-stroke))',
                        textTransform: 'uppercase',
                      }}
                    >
                      {unit.title}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {unitChaps.map((chap) => (
                        <button
                          key={chap.id}
                          type="button"
                          onClick={() => onNavigate(`/foundations/${chap.id}`)}
                          className="ui-chip"
                          style={{
                            padding: '0.24rem 0.56rem',
                            fontSize: '11px',
                            fontWeight: 600,
                            background: 'rgb(var(--surface))',
                            color: 'rgb(var(--ink))',
                          }}
                        >
                          <span style={{ color: 'rgb(var(--done-stroke))', fontWeight: 800 }}>{chap.number}</span>
                          <span>{chap.shortTitle}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curriculum Explorer Header (Segmented Tabs + Quick Filter) */}
        <section>
          <div
            style={{
              marginBottom: '1.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
            }}
          >
            {/* DSA Curriculum Header Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.45rem 0.95rem',
                fontSize: '13.5px',
                fontWeight: 700,
                borderRadius: '9px',
                background: 'rgb(var(--surface))',
                color: 'rgb(var(--ink))',
                border: '1px solid rgb(var(--ink) / 0.12)',
              }}
            >
              <Code2 size={15} style={{ color: 'rgb(var(--accent))' }} />
              <span>DSA Patterns</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  padding: '1px 6px',
                  borderRadius: '4px',
                  background: 'rgb(var(--accent) / 0.12)',
                  color: 'rgb(var(--accent))',
                  fontWeight: 600,
                }}
              >
                {DSA_PATTERNS.length} patterns · {DSA_PROBLEMS.length} stages
              </span>
            </div>

            {/* Quick Filter */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.42rem 0.8rem',
                background: 'rgb(var(--surface))',
                border: '1px solid rgb(var(--ink) / 0.14)',
                borderRadius: '8px',
                minWidth: '260px',
                transition: 'border-color 150ms ease',
              }}
            >
              <Search size={14} style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
              <input
                type="text"
                value={quickFilter}
                onChange={(e) => setQuickFilter(e.target.value)}
                placeholder="Filter patterns or problems..."
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '12.5px',
                  width: '100%',
                  color: 'rgb(var(--ink))',
                }}
              />
              {quickFilter && (
                <button
                  type="button"
                  onClick={() => setQuickFilter('')}
                  style={{ color: 'rgb(var(--mute))', padding: '2px', display: 'flex', cursor: 'pointer', border: 'none', background: 'none' }}
                  title="Clear filter"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* Curated Study Tracks / Playlists Pill Selector */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                flexWrap: 'wrap',
                marginTop: '0.75rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid rgb(var(--ink) / 0.08)',
              }}
            >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10.5px',
                    color: 'rgb(var(--mute))',
                    letterSpacing: '0.04em',
                    fontWeight: 700,
                    marginRight: '0.2rem',
                  }}
                >
                  CURATED TRACKS:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPlaylist(null)}
                  style={{
                    padding: '0.24rem 0.7rem',
                    fontSize: '12px',
                    borderRadius: '999px',
                    background: !selectedPlaylist ? 'rgb(var(--ink))' : 'rgb(var(--surface))',
                    color: !selectedPlaylist ? 'rgb(var(--paper))' : 'rgb(var(--sketch))',
                    border: `1px solid ${!selectedPlaylist ? 'rgb(var(--ink))' : 'rgb(var(--ink) / 0.14)'}`,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 140ms ease',
                  }}
                >
                  All ({DSA_PROBLEMS.length})
                </button>
                {CURATED_PLAYLISTS.map((pl) => {
                  const isSelected = selectedPlaylist === pl.id;
                  const solvedInPl = pl.problemIds.filter((id) => solvedIds.has(id)).length;
                  return (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={() => setSelectedPlaylist(isSelected ? null : pl.id)}
                      style={{
                        padding: '0.24rem 0.7rem',
                        fontSize: '12px',
                        borderRadius: '999px',
                        background: isSelected ? 'rgb(var(--accent) / 0.16)' : 'rgb(var(--surface))',
                        color: isSelected ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
                        border: `1px solid ${isSelected ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)'}`,
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        transition: 'all 140ms ease',
                      }}
                    >
                      <span>{pl.shortTitle}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10.5px',
                          color: isSelected ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                        }}
                      >
                        {solvedInPl}/{pl.problemIds.length}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Active Playlist Announcement Card */}
          {selectedPlaylist && (
            <div
              className="sketch-border-soft"
              style={{
                marginBottom: '1rem',
                padding: '0.75rem 1rem',
                background: 'rgb(var(--accent) / 0.08)',
                border: '1px solid rgb(var(--accent) / 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.65rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Trophy size={16} style={{ color: 'rgb(var(--accent))', flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: 'rgb(var(--ink))' }}>
                    Active Track: {CURATED_PLAYLISTS.find((p) => p.id === selectedPlaylist)?.title}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
                    {CURATED_PLAYLISTS.find((p) => p.id === selectedPlaylist)?.tagline}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlaylist(null)}
                style={{
                  fontSize: '11.5px',
                  color: 'rgb(var(--accent))',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                }}
              >
                Clear track filter
              </button>
            </div>
          )}

          {/* Bento Grid of Curriculum Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '1rem',
              alignItems: 'start',
            }}
          >
            {DSA_PATTERNS.map((pat) => {
                  const allProblems = DSA_PROBLEMS.filter(
                    (p) => p.patternId === pat.id && getPlaylistMatches(selectedPlaylist, p)
                  );
                  if (selectedPlaylist && allProblems.length === 0) return null;
                  const filteredProblems = q
                    ? allProblems.filter(
                        (p) =>
                          p.title.toLowerCase().includes(q) ||
                          (p.subtitle ?? '').toLowerCase().includes(q) ||
                          pat.title.toLowerCase().includes(q)
                      )
                    : allProblems;

                  if (q && filteredProblems.length === 0) return null;

                  const isExpanded = Boolean(q) || expandedGroupId === pat.id;
                  const solvedCount = allProblems.filter((p) => solvedIds.has(p.id)).length;
                  const percent = allProblems.length > 0 ? Math.round((solvedCount / allProblems.length) * 100) : 0;
                  const previewItems = isExpanded ? filteredProblems : filteredProblems.slice(0, 3);

                  return (
                    <div
                      key={pat.id}
                      className="sketch-border-soft curriculum-card"
                      style={{
                        background: 'rgb(var(--surface))',
                        padding: '1rem 1.15rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem',
                        borderColor: isExpanded ? 'rgb(var(--accent) / 0.55)' : 'rgb(var(--ink) / 0.12)',
                      }}
                    >
                      {/* Card Header */}
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.4rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '11px',
                                fontWeight: 700,
                                padding: '2px 6px',
                                borderRadius: '4px',
                                background: 'rgb(var(--accent) / 0.1)',
                                color: 'rgb(var(--accent))',
                                border: '1px solid rgb(var(--accent) / 0.25)',
                              }}
                            >
                              {pat.number}
                            </span>
                            <h3 style={{ fontFamily: 'var(--font-hand)', fontSize: '1.05rem', fontWeight: 800 }}>
                              {pat.title}
                            </h3>
                          </div>

                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              fontWeight: 600,
                              color: solvedCount > 0 ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                            }}
                          >
                            {solvedCount}/{allProblems.length}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div
                          style={{
                            height: '3px',
                            background: 'rgb(var(--ink) / 0.08)',
                            borderRadius: '999px',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${percent}%`,
                              height: '100%',
                              background: percent === 100 ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent))',
                              transition: 'width 250ms ease',
                            }}
                          />
                        </div>
                      </div>

                      <p
                        style={{
                          fontSize: '12px',
                          color: 'rgb(var(--mute))',
                          lineHeight: 1.45,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {pat.tagline}
                      </p>

                      {/* Compact Problem List */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.1rem' }}>
                        {previewItems.map((prob) => (
                          <button
                            key={prob.id}
                            type="button"
                            onClick={() => onLaunchWorkspace('dsa', prob.id)}
                            style={{
                              padding: '0.42rem 0.65rem',
                              borderRadius: '6px',
                              background: 'rgb(var(--paper))',
                              border: '1px solid rgb(var(--ink) / 0.08)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '0.45rem',
                              textAlign: 'left',
                              fontSize: '12.5px',
                              fontWeight: 500,
                              cursor: 'pointer',
                              transition: 'all 140ms ease',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = 'rgb(var(--accent) / 0.4)';
                              e.currentTarget.style.background = 'rgb(var(--surface-alt))';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = 'rgb(var(--ink) / 0.08)';
                              e.currentTarget.style.background = 'rgb(var(--paper))';
                            }}
                          >
                            <span
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.45rem',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {solvedIds.has(prob.id) ? (
                                <CheckCircle2 size={13} style={{ color: 'rgb(var(--done-stroke))', flexShrink: 0 }} />
                              ) : (
                                <span
                                  style={{
                                    width: '5px',
                                    height: '5px',
                                    borderRadius: '50%',
                                    background: 'rgb(var(--ink) / 0.25)',
                                    flexShrink: 0,
                                  }}
                                />
                              )}
                              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {prob.title}
                              </span>
                            </span>
                            <ArrowRight size={12} style={{ color: 'rgb(var(--mute))', flexShrink: 0, opacity: 0.7 }} />
                          </button>
                        ))}
                      </div>

                      {/* Footer Toggle */}
                      {filteredProblems.length > 3 && !q && (
                        <button
                          type="button"
                          onClick={() => setExpandedGroupId(isExpanded ? null : pat.id)}
                          style={{
                            marginTop: '0.15rem',
                            paddingTop: '0.4rem',
                            borderTop: '1px dashed rgb(var(--ink) / 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            fontWeight: 700,
                            color: 'rgb(var(--accent))',
                            cursor: 'pointer',
                            background: 'none',
                            borderLeft: 'none',
                            borderRight: 'none',
                            borderBottom: 'none',
                          }}
                        >
                          <span>
                            {isExpanded ? 'Show fewer' : `View all ${filteredProblems.length} stages`}
                          </span>
                          {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                        </button>
                      )}
                    </div>
                  );
                })}
          </div>
        </section>
      </main>
    </div>
  );
};
