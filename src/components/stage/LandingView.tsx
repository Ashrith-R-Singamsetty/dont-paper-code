import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Menu,
  Moon,
  Search,
  Sun,
  Terminal,
  Trophy,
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

type HomeTab = 'dsa' | 'foundations' | 'code';

const HERO_STEPS = [
  { L: 0, R: 5, sum: 10, note: 'nums[0] + nums[5] = 10 > 9 -> move R left', matched: false },
  { L: 0, R: 4, sum: 9, note: 'nums[0] + nums[4] = 9 == target! Found in O(n)', matched: true },
];

const LEARNING_PATHS = [
  {
    stage: 'Stage 0',
    title: 'Visual Foundations',
    desc: '22 zero-syntax labs covering memory, loops, collections, and complete OOP.',
    cta: 'Open studio',
    path: '/foundations',
    badgeBg: 'rgb(var(--done-bg))',
    badgeBorder: 'rgb(var(--done-stroke) / 0.28)',
    accentColor: 'rgb(var(--done-stroke))',
  },
  {
    stage: 'Stage 1',
    title: 'DSA Patterns',
    desc: '18 core patterns with interactive dry runs, custom inputs, and mock mode.',
    cta: 'Open studio',
    path: '/dsa',
    badgeBg: 'rgb(var(--active-bg))',
    badgeBorder: 'rgb(var(--accent) / 0.28)',
    accentColor: 'rgb(var(--accent))',
  },
  {
    stage: 'Stage 2',
    title: 'Code Practice',
    desc: '80 cloud-graded C++, Java, and Python drills including 22 star patterns.',
    cta: 'Open studio',
    path: '/code',
    badgeBg: 'rgb(var(--read-bg))',
    badgeBorder: 'rgb(var(--accent2) / 0.28)',
    accentColor: 'rgb(var(--accent2))',
  },
  {
    stage: 'Stage 3',
    title: 'Timed Aptitude',
    desc: '921 placement questions across quant, logic, verbal, and data interpretation.',
    cta: 'Open studio',
    path: '/aptitude',
    badgeBg: 'rgb(var(--surface-alt))',
    badgeBorder: 'rgb(var(--ink) / 0.12)',
    accentColor: 'rgb(var(--ink))',
  },
];

const CODE_PRACTICE_TRACKS = [
  {
    id: 'patterns',
    eyebrow: 'LOGIC BUILDING · 22 PATTERNS',
    title: 'Striver Star, Number & Alphabet Patterns',
    desc: 'Build nested loop fluency from scratch with exact stdout pattern grading in C++, Java, and Python.',
    count: '22 drills',
    path: '/code/patterns',
    accentVar: '--done-stroke',
  },
  {
    id: 'oop',
    eyebrow: 'OBJECT-ORIENTED DESIGN · 5 LABS',
    title: 'Complete OOP in C++, Java & Python',
    desc: 'Write classes, encapsulation guards, inheritance hierarchies, polymorphic dispatch, and swappable abstractions.',
    count: '5 drills',
    path: '/code/oop',
    accentVar: '--accent2',
  },
  {
    id: 'foundations',
    eyebrow: 'PROGRAMMING FOUNDATIONS · 23 LABS',
    title: 'Core Basics, Conditionals, Math, Strings & DS',
    desc: 'Practice input logic, digit math, primes, GCD/LCM, arrays, stacks, queues, hashing, recursion, and sorting.',
    count: '23 drills',
    path: '/code/foundations',
    accentVar: '--done-stroke',
  },
  {
    id: 'dsa',
    eyebrow: 'INTERVIEW PATTERNS · 30 LABS',
    title: 'Auto-Graded DSA Challenges',
    desc: 'Solve LeetCode-style problems across all 18 patterns with sample and hidden test suites plus custom input.',
    count: '30 drills',
    path: '/code',
    accentVar: '--accent',
  },
];

function readFoundationsDoneCount(): number {
  try {
    const raw = localStorage.getItem('dpc:foundations_done');
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

export const LandingView: React.FC<LandingViewProps> = ({
  theme,
  onToggleTheme,
  onOpenSearch,
  onLaunchWorkspace,
  onNavigate,
  solvedIds,
}) => {
  const [heroStepIdx, setHeroStepIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<HomeTab>('dsa');
  const [expandedPatternId, setExpandedPatternId] = useState<string | null>('two-pointers');
  const [showAllPatternId, setShowAllPatternId] = useState<string | null>(null);
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(FOUNDATION_UNITS[0]?.id ?? null);
  const [quickFilter, setQuickFilter] = useState('');
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [foundationsDoneCount] = useState<number>(() => readFoundationsDoneCount());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroStepIdx((i) => (i + 1) % HERO_STEPS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const heroStep = HERO_STEPS[heroStepIdx];
  const heroArr = [1, 2, 4, 6, 8, 9];
  const q = quickFilter.trim().toLowerCase();

  const dsaSolvedCount = useMemo(
    () => DSA_PROBLEMS.filter((p) => solvedIds.has(p.id)).length,
    [solvedIds]
  );

  const codeDrillSolvedCount = useMemo(
    () => Array.from(solvedIds).filter((id) => id.startsWith('pat-') || id.startsWith('fnd-')).length,
    [solvedIds]
  );

  const visibleDsaGroups = useMemo(() => {
    return DSA_PATTERNS.map((pat) => {
      const allProblems = DSA_PROBLEMS.filter(
        (p) => p.patternId === pat.id && getPlaylistMatches(selectedPlaylist, p)
      );
      const filteredProblems = q
        ? allProblems.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              (p.subtitle ?? '').toLowerCase().includes(q) ||
              pat.title.toLowerCase().includes(q)
          )
        : allProblems;
      const solvedCount = allProblems.filter((p) => solvedIds.has(p.id)).length;
      return { pat, allProblems, filteredProblems, solvedCount };
    }).filter((g) => {
      if (selectedPlaylist && g.allProblems.length === 0) return false;
      if (q && g.filteredProblems.length === 0) return false;
      return true;
    });
  }, [q, selectedPlaylist, solvedIds]);

  const visibleFoundationUnits = useMemo(() => {
    return FOUNDATION_UNITS.map((unit) => {
      const chapters = FOUNDATION_CHAPTERS.filter((c) => c.unitId === unit.id);
      const filtered = q
        ? chapters.filter(
            (c) =>
              c.title.toLowerCase().includes(q) ||
              c.shortTitle.toLowerCase().includes(q) ||
              c.metaphor.toLowerCase().includes(q) ||
              unit.title.toLowerCase().includes(q)
          )
        : chapters;
      return { unit, chapters, filtered };
    }).filter((u) => !q || u.filtered.length > 0);
  }, [q]);

  const handleTabSwitch = (next: HomeTab) => {
    setActiveTab(next);
    setQuickFilter('');
  };

  const scrollToTracks = () => {
    setActiveTab('dsa');
    setSelectedPlaylist(CURATED_PLAYLISTS[0]?.id ?? null);
    const el = document.getElementById('fw-curriculum');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activePlaylistObj = selectedPlaylist
    ? CURATED_PLAYLISTS.find((p) => p.id === selectedPlaylist) ?? null
    : null;

  return (
    <div className="fw-home-page">
      <style>{`
        .fw-home-page {
          min-height: 100vh;
          background: rgb(var(--paper));
          color: rgb(var(--ink));
          display: flex;
          flex-direction: column;
        }
        .fw-topbar {
          position: sticky;
          top: 0;
          z-index: 40;
          height: 64px;
          background: rgb(var(--surface) / 0.92);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgb(var(--ink) / 0.08);
        }
        .fw-topbar-inner {
          max-width: 1180px;
          height: 100%;
          margin: 0 auto;
          padding: 0 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .fw-nav-group {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .fw-nav-pill {
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 13.5px;
          font-weight: 600;
          color: rgb(var(--sketch));
          white-space: nowrap;
          transition: background-color 140ms ease, color 140ms ease;
        }
        .fw-nav-pill:hover {
          background: rgb(var(--surface-alt));
          color: rgb(var(--ink));
        }
        .fw-nav-pill.active {
          background: rgb(var(--active-bg));
          color: rgb(var(--accent));
          font-weight: 700;
        }
        .fw-mobile-menu-btn {
          display: none;
        }
        .fw-main {
          max-width: 1180px;
          width: 100%;
          margin: 0 auto;
          padding: 28px 28px 64px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .fw-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.52fr) minmax(0, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        .fw-card {
          background: rgb(var(--surface));
          border: 1px solid rgb(var(--ink) / 0.08);
          border-radius: 18px;
          box-shadow: 0 1px 2px rgb(var(--ink) / 0.04), 0 8px 24px -10px rgb(var(--ink) / 0.08);
        }
        .fw-studio-pill-row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 15px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          text-align: left;
          transition: transform 140ms ease, filter 140ms ease;
        }
        .fw-studio-pill-row:hover {
          transform: translateY(-1px);
          filter: brightness(0.98);
        }
        .fw-path-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        .fw-path-card {
          background: rgb(var(--surface));
          border: 1px solid rgb(var(--ink) / 0.08);
          border-radius: 16px;
          padding: 20px 20px 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 14px;
          text-align: left;
          box-shadow: 0 1px 2px rgb(var(--ink) / 0.03), 0 6px 18px -10px rgb(var(--ink) / 0.07);
          transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
        }
        .fw-path-card:hover {
          transform: translateY(-2px);
          border-color: rgb(var(--accent) / 0.35);
          box-shadow: 0 10px 24px -12px rgb(var(--ink) / 0.14);
        }
        .fw-tabs-bar {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          border-bottom: 1px solid rgb(var(--ink) / 0.1);
        }
        .fw-row-card {
          background: rgb(var(--surface));
          border: 1px solid rgb(var(--ink) / 0.09);
          border-radius: 14px;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 1px 2px rgb(var(--ink) / 0.03);
          transition: border-color 140ms ease, box-shadow 140ms ease;
        }
        .fw-row-card:hover {
          border-color: rgb(var(--ink) / 0.18);
        }
        .fw-row-card.open {
          border-color: rgb(var(--accent) / 0.4);
          box-shadow: 0 6px 18px -12px rgb(var(--accent) / 0.25);
        }
        .fw-stage-grid {
          border-top: 1px solid rgb(var(--ink) / 0.08);
          padding-top: 14px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 9px;
        }
        .fw-stage-btn {
          padding: 9px 12px;
          border-radius: 10px;
          background: rgb(var(--paper));
          border: 1px solid rgb(var(--ink) / 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: rgb(var(--ink));
          text-align: left;
          transition: border-color 140ms ease, background-color 140ms ease;
        }
        .fw-stage-btn:hover {
          border-color: rgb(var(--accent) / 0.45);
          background: rgb(var(--active-bg));
        }
        .fw-dryrun-strip {
          background: rgb(var(--surface));
          border: 1px solid rgb(var(--ink) / 0.08);
          border-radius: 14px;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          flex-wrap: wrap;
        }
        @media (max-width: 1020px) {
          .fw-path-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .fw-hero-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 860px) {
          .fw-nav-group {
            display: none;
          }
          .fw-mobile-menu-btn {
            display: inline-flex;
          }
          .fw-topbar-inner {
            padding: 0 16px;
          }
          .fw-main {
            padding: 20px 16px 48px;
          }
        }
        @media (max-width: 720px) {
          .fw-stage-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .fw-path-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 480px) {
          .fw-stage-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Top Navigation Bar */}
      <a href="#home-main" className="skip-link">
        Skip to main content
      </a>
      <header data-home-topbar className="fw-topbar">
        <div className="fw-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', minWidth: 0 }}>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}
            >
              <span
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  background: 'rgb(var(--accent))',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-hand)',
                  fontWeight: 800,
                  fontSize: '12.5px',
                  letterSpacing: '-0.02em',
                }}
              >
                FW
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-hand)',
                  fontWeight: 800,
                  fontSize: '17px',
                  letterSpacing: '-0.025em',
                  color: 'rgb(var(--ink))',
                }}
              >
                Fieldwork
              </span>
            </button>

            <nav className="fw-nav-group" aria-label="Primary studios">
              <button type="button" onClick={() => onNavigate('/')} className="fw-nav-pill active" aria-current="page">
                Home
              </button>
              <button type="button" onClick={() => onNavigate('/roadmap')} className="fw-nav-pill">
                Roadmap
              </button>
              <button type="button" onClick={() => onNavigate('/foundations')} className="fw-nav-pill">
                Foundations
              </button>
              <button type="button" onClick={() => onNavigate('/dsa')} className="fw-nav-pill">
                DSA Patterns
              </button>
              <button type="button" onClick={() => onNavigate('/code')} className="fw-nav-pill">
                Code Practice
              </button>
              <button type="button" onClick={() => onNavigate('/aptitude')} className="fw-nav-pill">
                Aptitude
              </button>
            </nav>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <button
              type="button"
              onClick={onOpenSearch}
              className="nav-search-btn"
              style={{ width: '210px', maxWidth: '100%' }}
              title="Search topics, labs, or patterns (Ctrl+K / ⌘K)"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', overflow: 'hidden' }}>
                <Search size={13} style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  Search topics...
                </span>
              </span>
              <kbd
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  color: 'rgb(var(--mute))',
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/progress')}
              className="status-pill"
              style={{
                cursor: 'pointer',
                background: 'rgb(var(--done-bg))',
                borderColor: 'rgb(var(--done-stroke) / 0.25)',
                color: 'rgb(var(--done-stroke))',
                whiteSpace: 'nowrap',
              }}
              title="Open Study Momentum & Spaced Recall (/progress)"
            >
              <span>{solvedIds.size} Solved</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="nav-icon-btn"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="nav-icon-btn fw-mobile-menu-btn"
              aria-label="Toggle studio menu"
            >
              {mobileNavOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div
          style={{
            background: 'rgb(var(--surface))',
            borderBottom: '1px solid rgb(var(--ink) / 0.08)',
            padding: '12px 16px 16px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          {[
            { label: 'Home', path: '/' },
            { label: 'Roadmap', path: '/roadmap' },
            { label: 'Foundations', path: '/foundations' },
            { label: 'DSA Patterns', path: '/dsa' },
            { label: 'Code Practice', path: '/code' },
            { label: 'Aptitude', path: '/aptitude' },
            { label: 'Study Momentum', path: '/progress' },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                onNavigate(item.path);
              }}
              className={`fw-nav-pill${item.path === '/' ? ' active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main id="home-main" tabIndex={-1} className="fw-main" style={{ outline: 'none' }}>
        {/* 2-Column Guided Hero */}
        <section data-home-hero className="fw-hero-grid">
          {/* Left Primary Hero Card */}
          <div
            className="fw-card"
            style={{
              padding: '32px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '14px',
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                Guided Interactive Studio
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-hand)',
                fontSize: 'clamp(1.65rem, 2.35vw, 2.08rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'rgb(var(--ink))',
              }}
            >
              Understand code before you write it.
            </h1>

            <p
              style={{
                fontSize: '15.5px',
                lineHeight: 1.55,
                color: 'rgb(var(--sketch))',
                maxWidth: '52ch',
              }}
            >
              Play with {FOUNDATION_CHAPTERS.length} language-free labs, walk through interview patterns step by
              step, and practice real C++, Java, or Python.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={() => onLaunchWorkspace('dsa', DSA_PROBLEMS[0].id)}
                className="cc-btn-solid"
                style={{ padding: '11px 22px', fontSize: '14px' }}
              >
                <span>Continue Learning</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/foundations')}
                className="cc-btn-outline"
                style={{ padding: '11px 20px', fontSize: '14px' }}
              >
                <span>Explore {FOUNDATION_CHAPTERS.length} Visual Labs</span>
              </button>
            </div>
          </div>

          {/* Right Study Momentum Card */}
          <aside
            className="fw-card"
            style={{
              padding: '26px 26px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '18px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'rgb(var(--mute))',
                  textTransform: 'uppercase',
                }}
              >
                Study Momentum
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-hand)',
                  fontSize: '19px',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'rgb(var(--ink))',
                }}
              >
                Pick your starting studio
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => onNavigate('/foundations')}
                className="fw-studio-pill-row"
                style={{
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                }}
              >
                <span>Visual Foundations</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 600 }}>
                  {foundationsDoneCount} / {FOUNDATION_CHAPTERS.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/dsa')}
                className="fw-studio-pill-row"
                style={{
                  background: 'rgb(var(--active-bg))',
                  color: 'rgb(var(--accent))',
                }}
              >
                <span>DSA Patterns</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 600 }}>
                  {dsaSolvedCount} / {DSA_PROBLEMS.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/code/patterns')}
                className="fw-studio-pill-row"
                style={{
                  background: 'rgb(var(--read-bg))',
                  color: 'rgb(var(--accent2))',
                }}
              >
                <span>Code &amp; 22 Star Patterns</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 600 }}>
                  {codeDrillSolvedCount} / 80
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/roadmap')}
                className="fw-studio-pill-row"
                style={{
                  background: 'rgb(var(--surface-alt))',
                  color: 'rgb(var(--ink))',
                }}
              >
                <span>GFG DSA &amp; Logic Roadmap</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 600 }}>
                  591 items →
                </span>
              </button>
            </div>
          </aside>
        </section>

        {/* 4-Stage Learning Path Grid */}
        <section aria-label="Learning path">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '14px',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-hand)',
                fontSize: '18.5px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'rgb(var(--ink))',
              }}
            >
              Explore your learning path
            </h2>
            <button
              type="button"
              onClick={scrollToTracks}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13.5px',
                fontWeight: 700,
                color: 'rgb(var(--accent))',
              }}
            >
              <span>View Curated Tracks (Blind 75 · NeetCode 150)</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="fw-path-grid">
            {LEARNING_PATHS.map((item) => (
              <button
                key={item.stage}
                type="button"
                onClick={() => onNavigate(item.path)}
                className="fw-path-card"
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <span
                      style={{
                        display: 'inline-flex',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: item.badgeBg,
                        border: `1px solid ${item.badgeBorder}`,
                        color: item.accentColor,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}
                    >
                      {item.stage}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-hand)',
                      fontSize: '16.5px',
                      fontWeight: 800,
                      letterSpacing: '-0.015em',
                      color: 'rgb(var(--ink))',
                    }}
                  >
                    {item.title}
                  </div>
                  <p style={{ fontSize: '13.5px', lineHeight: 1.5, color: 'rgb(var(--sketch))' }}>
                    {item.desc}
                  </p>
                </div>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    color: item.accentColor,
                  }}
                >
                  <span>{item.cta}</span>
                  <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Compact Interactive Dry-Run Preview Bar */}
        <section aria-label="Interactive Two Sum II preview" className="fw-dryrun-strip">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '210px' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 700,
                color: 'rgb(var(--accent))',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Live Dry-Run Preview · Two Sum II
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgb(var(--sketch))' }}>
              {heroStep.note}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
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
                    gap: '2px',
                    opacity: idx > heroStep.R ? 0.38 : 1,
                    transition: 'opacity 240ms ease',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '9px',
                      border: `1.5px solid ${
                        heroStep.matched && isActive
                          ? 'rgb(var(--done-stroke))'
                          : isActive
                            ? 'rgb(var(--accent))'
                            : 'rgb(var(--ink) / 0.14)'
                      }`,
                      background:
                        heroStep.matched && isActive
                          ? 'rgb(var(--done-bg))'
                          : isActive
                            ? 'rgb(var(--active-bg))'
                            : 'rgb(var(--paper))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      fontSize: '13px',
                    }}
                  >
                    {val}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      fontWeight: 700,
                      height: '13px',
                      color: isL
                        ? 'rgb(var(--accent))'
                        : isR
                          ? 'rgb(var(--accent2))'
                          : 'transparent',
                    }}
                  >
                    {isL ? 'L' : isR ? 'R' : '.'}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setHeroStepIdx((i) => (i + 1) % HERO_STEPS.length)}
              className="cc-btn-outline"
              style={{ padding: '7px 14px', fontSize: '12.5px' }}
            >
              Step {heroStepIdx + 1}/2
            </button>
            <button
              type="button"
              onClick={() => onLaunchWorkspace('dsa', DSA_PROBLEMS[0].id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '13px',
                fontWeight: 700,
                color: 'rgb(var(--accent))',
              }}
            >
              <span>Open stage</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </section>

        {/* Tabbed Curriculum Explorer */}
        <section id="fw-curriculum" data-home-curriculum>
          <div className="fw-tabs-bar">
            <div style={{ display: 'flex', gap: '26px' }} role="tablist" aria-label="Curriculum studios">
              {(
                [
                  { id: 'dsa', label: 'DSA Patterns', count: DSA_PATTERNS.length },
                  { id: 'foundations', label: 'Visual Foundations', count: FOUNDATION_CHAPTERS.length },
                  { id: 'code', label: 'Code Practice', count: 80 },
                ] as Array<{ id: HomeTab; label: string; count: number }>
              ).map((t) => {
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabSwitch(t.id)}
                    style={{
                      padding: '10px 2px 13px',
                      fontSize: '14.5px',
                      fontWeight: 700,
                      color: isActive ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
                      borderBottom: `2.5px solid ${isActive ? 'rgb(var(--accent))' : 'transparent'}`,
                      marginBottom: '-1px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      whiteSpace: 'nowrap',
                      transition: 'color 140ms ease, border-color 140ms ease',
                    }}
                  >
                    <span>{t.label}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        padding: '1px 7px',
                        borderRadius: '999px',
                        background: isActive ? 'rgb(var(--active-bg))' : 'rgb(var(--surface-alt))',
                        color: isActive ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                        fontWeight: 600,
                      }}
                    >
                      {t.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '10px', flexWrap: 'wrap' }}>
              {activeTab === 'dsa' && (
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: '1px solid rgb(var(--ink) / 0.12)',
                    background: 'rgb(var(--surface))',
                    fontSize: '12.5px',
                  }}
                >
                  <span style={{ color: 'rgb(var(--mute))' }}>Track:</span>
                  <select
                    value={selectedPlaylist ?? ''}
                    onChange={(e) => setSelectedPlaylist(e.target.value || null)}
                    aria-label="Filter by curated study track"
                    style={{
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      color: 'rgb(var(--ink))',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="" style={{ background: 'rgb(var(--surface))', color: 'rgb(var(--ink))' }}>
                      All ({DSA_PROBLEMS.length})
                    </option>
                    {CURATED_PLAYLISTS.map((pl) => {
                      const solvedInPl = pl.problemIds.filter((id) => solvedIds.has(id)).length;
                      return (
                        <option
                          key={pl.id}
                          value={pl.id}
                          style={{ background: 'rgb(var(--surface))', color: 'rgb(var(--ink))' }}
                        >
                          {pl.shortTitle} ({solvedInPl}/{pl.problemIds.length})
                        </option>
                      );
                    })}
                  </select>
                </label>
              )}

              {activeTab !== 'code' ? (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '6px 13px',
                    borderRadius: '999px',
                    border: '1px solid rgb(var(--ink) / 0.12)',
                    background: 'rgb(var(--surface))',
                    minWidth: '195px',
                  }}
                >
                  <Search size={12} style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={quickFilter}
                    onChange={(e) => setQuickFilter(e.target.value)}
                    aria-label={activeTab === 'dsa' ? 'Filter DSA patterns' : 'Filter 22 visual labs'}
                    placeholder={activeTab === 'dsa' ? 'Filter patterns...' : 'Filter 22 labs...'}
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
                      style={{ color: 'rgb(var(--mute))', display: 'inline-flex' }}
                      aria-label="Clear filter"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('/code/scratchpad')}
                  className="cc-btn-outline"
                  style={{ padding: '7px 14px', fontSize: '12.5px' }}
                >
                  <Terminal size={13} />
                  <span>Open Scratchpad</span>
                </button>
              )}
            </div>
          </div>

          {/* Active Curated Track Strip */}
          {activeTab === 'dsa' && activePlaylistObj && (
            <div
              style={{
                marginTop: '14px',
                padding: '12px 16px',
                borderRadius: '12px',
                background: 'rgb(var(--active-bg))',
                border: '1px solid rgb(var(--accent) / 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Trophy size={15} style={{ color: 'rgb(var(--accent))', flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'rgb(var(--ink))' }}>
                    {activePlaylistObj.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))' }}>
                    {activePlaylistObj.tagline}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlaylist(null)}
                style={{
                  fontSize: '12.5px',
                  color: 'rgb(var(--accent))',
                  fontWeight: 700,
                }}
              >
                Clear track
              </button>
            </div>
          )}

          {/* Tab 1: Collapsible DSA Pattern Rows */}
          {activeTab === 'dsa' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
              {visibleDsaGroups.length === 0 ? (
                <div
                  className="fw-row-card"
                  style={{ alignItems: 'center', textAlign: 'center', padding: '28px 20px' }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>
                    No patterns or stages match &ldquo;{quickFilter}&rdquo;.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickFilter('');
                      setSelectedPlaylist(null);
                    }}
                    className="cc-btn-outline"
                    style={{ padding: '7px 16px', fontSize: '12.5px' }}
                  >
                    Clear filter
                  </button>
                </div>
              ) : (
                visibleDsaGroups.map(({ pat, allProblems, filteredProblems, solvedCount }) => {
                  const isOpen = Boolean(q) || expandedPatternId === pat.id;
                  const showingAll = Boolean(q) || showAllPatternId === pat.id;
                  const percent = allProblems.length > 0 ? Math.round((solvedCount / allProblems.length) * 100) : 0;
                  const displayed = showingAll ? filteredProblems : filteredProblems.slice(0, 5);
                  const hasMore = !showingAll && filteredProblems.length > 5;

                  return (
                    <div key={pat.id} className={`fw-row-card${isOpen ? ' open' : ''}`}>
                      <button
                        type="button"
                        onClick={() => setExpandedPatternId(isOpen && !q ? null : pat.id)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '20px',
                          textAlign: 'left',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              color: 'rgb(var(--accent))',
                              fontWeight: 600,
                            }}
                          >
                            PATTERN {pat.number}
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-hand)',
                              fontSize: '16px',
                              fontWeight: 700,
                              color: 'rgb(var(--ink))',
                            }}
                          >
                            {pat.title}
                          </div>
                          <div style={{ fontSize: '13px', color: 'rgb(var(--sketch))', lineHeight: 1.45 }}>
                            {pat.tagline}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px', minWidth: '106px' }}>
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '11.5px',
                                color: solvedCount > 0 ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
                                fontWeight: 600,
                              }}
                            >
                              {solvedCount} / {allProblems.length} stages
                            </span>
                            <div
                              style={{
                                width: '106px',
                                height: '5px',
                                borderRadius: '999px',
                                background: 'rgb(var(--surface-alt))',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                style={{
                                  width: `${percent}%`,
                                  height: '100%',
                                  background: percent === 100 ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent))',
                                  transition: 'width 240ms ease',
                                }}
                              />
                            </div>
                          </div>
                          {isOpen ? (
                            <ChevronUp size={16} style={{ color: 'rgb(var(--sketch))' }} />
                          ) : (
                            <ChevronDown size={16} style={{ color: 'rgb(var(--mute))' }} />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="fw-stage-grid">
                          {displayed.map((prob) => (
                            <button
                              key={prob.id}
                              type="button"
                              onClick={() => onLaunchWorkspace('dsa', prob.id)}
                              className="fw-stage-btn"
                            >
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '7px',
                                  minWidth: 0,
                                }}
                              >
                                {solvedIds.has(prob.id) && (
                                  <CheckCircle2
                                    size={13}
                                    style={{ color: 'rgb(var(--done-stroke))', flexShrink: 0 }}
                                  />
                                )}
                                <span
                                  style={{
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {prob.title}
                                </span>
                              </span>
                              <ArrowRight size={12} style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
                            </button>
                          ))}

                          {hasMore && (
                            <button
                              type="button"
                              onClick={() => setShowAllPatternId(pat.id)}
                              className="fw-stage-btn"
                              style={{
                                color: 'rgb(var(--accent))',
                                borderColor: 'rgb(var(--accent) / 0.35)',
                                background: 'rgb(var(--active-bg))',
                                fontWeight: 700,
                              }}
                            >
                              <span>View all {filteredProblems.length} stages</span>
                              <ArrowRight size={12} />
                            </button>
                          )}

                          {showingAll && !q && filteredProblems.length > 5 && (
                            <button
                              type="button"
                              onClick={() => setShowAllPatternId(null)}
                              className="fw-stage-btn"
                              style={{ color: 'rgb(var(--mute))', fontWeight: 600 }}
                            >
                              <span>Show fewer</span>
                              <ChevronUp size={12} />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Tab 2: Collapsible 4-Unit Visual Foundations Rows */}
          {activeTab === 'foundations' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
              {visibleFoundationUnits.length === 0 ? (
                <div
                  className="fw-row-card"
                  style={{ alignItems: 'center', textAlign: 'center', padding: '28px 20px' }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>
                    No visual labs match &ldquo;{quickFilter}&rdquo;.
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickFilter('')}
                    className="cc-btn-outline"
                    style={{ padding: '7px 16px', fontSize: '12.5px' }}
                  >
                    Clear filter
                  </button>
                </div>
              ) : (
                visibleFoundationUnits.map(({ unit, chapters, filtered }, unitIndex) => {
                  const isOpen = Boolean(q) || expandedUnitId === unit.id;
                  return (
                    <div key={unit.id} className={`fw-row-card${isOpen ? ' open' : ''}`}>
                      <button
                        type="button"
                        onClick={() => setExpandedUnitId(isOpen && !q ? null : unit.id)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '20px',
                          textAlign: 'left',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              color: 'rgb(var(--done-stroke))',
                              fontWeight: 600,
                            }}
                          >
                            UNIT 0{unitIndex + 1} · LANGUAGE-FREE
                          </div>
                          <div style={{ fontFamily: 'var(--font-hand)', fontSize: '16px', fontWeight: 700 }}>
                            {unit.title}
                          </div>
                          <div style={{ fontSize: '13px', color: 'rgb(var(--sketch))' }}>
                            {unit.subtitle}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'rgb(var(--mute))', fontWeight: 600 }}>
                            {chapters.length} visual labs
                          </span>
                          {isOpen ? (
                            <ChevronUp size={16} style={{ color: 'rgb(var(--sketch))' }} />
                          ) : (
                            <ChevronDown size={16} style={{ color: 'rgb(var(--mute))' }} />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="fw-stage-grid">
                          {filtered.map((chap) => (
                            <button
                              key={chap.id}
                              type="button"
                              onClick={() => onNavigate(`/foundations/${chap.id}`)}
                              className="fw-stage-btn"
                            >
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '7px',
                                  minWidth: 0,
                                }}
                              >
                                <span
                                  style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    color: 'rgb(var(--done-stroke))',
                                    flexShrink: 0,
                                  }}
                                >
                                  {chap.number}
                                </span>
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  {chap.shortTitle}
                                </span>
                              </span>
                              <ArrowRight size={12} style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Tab 3: Code Practice Tracks (zero codingChallenges import to preserve lazy chunk) */}
          {activeTab === 'code' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
              {CODE_PRACTICE_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onNavigate(track.path)}
                  className="fw-row-card"
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: `rgb(var(${track.accentVar}))`,
                        fontWeight: 600,
                      }}
                    >
                      {track.eyebrow}
                    </div>
                    <div style={{ fontFamily: 'var(--font-hand)', fontSize: '16px', fontWeight: 700 }}>
                      {track.title}
                    </div>
                    <div style={{ fontSize: '13px', color: 'rgb(var(--sketch))', lineHeight: 1.45 }}>
                      {track.desc}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'rgb(var(--mute))', fontWeight: 600 }}>
                      {track.count}
                    </span>
                    <ArrowRight size={15} style={{ color: 'rgb(var(--mute))' }} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
