import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronsDownUp,
  ChevronsUpDown,
  Code2,
  Compass,
  ExternalLink,
  Filter,
  Menu,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import {
  GFG_STAGES,
  GFG_TOPICS,
  GfgLevel,
  LOGIC_BANDS,
  LOGIC_PROBLEMS,
  LOGIC_RELATED,
  LOGIC_STUDIO_BRIDGES,
  LogicBand,
  TOPIC_STUDIO_BRIDGES,
  gfgUrl,
} from '../../data/gfgCurriculum';

export interface RoadmapViewProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  initialTab?: 'dsa' | 'logic';
}

const STORAGE_DONE_KEY = 'fw:roadmap_done';

const BAND_DESCRIPTIONS: Record<LogicBand, string> = {
  Basic: 'Warm-up conditionals, arithmetic, loops, and simple formulas.',
  Easy: 'Digit extraction, prime checks, GCD/LCM, Fibonacci, and base conversions.',
  Medium: 'Combinatorics, factorization, recurring decimals, and modular arithmetic.',
  Hard: 'Classic algorithmic puzzles, sieves, recursion, and number theory.',
};

function loadDonePaths(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_DONE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x): x is string => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function levelBadgeStyle(level: GfgLevel | LogicBand): { bg: string; color: string; border: string } {
  if (level === 'Beginner' || level === 'Basic' || level === 'Easy') {
    return {
      bg: 'rgb(var(--done-bg))',
      color: 'rgb(var(--done-stroke))',
      border: 'rgb(var(--done-stroke) / 0.3)',
    };
  }
  if (level === 'Intermediate' || level === 'Medium') {
    return {
      bg: 'rgb(var(--active-bg))',
      color: 'rgb(var(--accent))',
      border: 'rgb(var(--accent) / 0.3)',
    };
  }
  return {
    bg: 'rgb(var(--dead-bg))',
    color: 'rgb(var(--dead-stroke))',
    border: 'rgb(var(--dead-stroke) / 0.3)',
  };
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  theme,
  onToggleTheme,
  onNavigate,
  onOpenSearch,
  initialTab = 'dsa',
}) => {
  const [activeTrack, setActiveTrack] = useState<'dsa' | 'logic'>(initialTab);
  const [selectedStageId, setSelectedStageId] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<'all' | GfgLevel>('all');
  const [selectedBand, setSelectedBand] = useState<'all' | LogicBand>('all');
  const [kindFilter, setKindFilter] = useState<'all' | 'concept' | 'problem'>('all');
  const [hideDone, setHideDone] = useState(false);
  const [query, setQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const [donePaths, setDonePaths] = useState<Set<string>>(() => loadDonePaths());

  const [openTopicIds, setOpenTopicIds] = useState<Record<string, boolean>>(() => ({
    'programming-basics': true,
    'array-string': true,
  }));
  const [openBands, setOpenBands] = useState<Record<string, boolean>>(() => ({
    Basic: true,
    Easy: true,
    Medium: false,
    Hard: false,
  }));

  useEffect(() => {
    setActiveTrack(initialTab);
  }, [initialTab]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify(Array.from(donePaths)));
    } catch {
      // ignore storage quota errors
    }
  }, [donePaths]);

  const toggleItemDone = (path: string, title: string) => {
    setDonePaths((prev) => {
      const next = new Set(prev);
      const willBeDone = !next.has(path);
      if (willBeDone) next.add(path);
      else next.delete(path);
      setAnnouncement(willBeDone ? `Marked ${title} complete.` : `Marked ${title} incomplete.`);
      return next;
    });
  };

  const q = query.trim().toLowerCase();

  // Totals across both curated tracks
  const dsaTotalItems = useMemo(() => GFG_TOPICS.reduce((sum, t) => sum + t.items.length, 0), []);
  const dsaDoneItems = useMemo(
    () => GFG_TOPICS.reduce((sum, t) => sum + t.items.filter((it) => donePaths.has(it.path)).length, 0),
    [donePaths]
  );
  const logicTotalItems = LOGIC_PROBLEMS.length;
  const logicDoneItems = useMemo(
    () => LOGIC_PROBLEMS.filter((p) => donePaths.has(p.path)).length,
    [donePaths]
  );

  // Per-stage counts for the left rail
  const stageStats = useMemo(() => {
    return GFG_STAGES.map((stage) => {
      const topics = GFG_TOPICS.filter((t) => t.stageId === stage.id);
      const total = topics.reduce((s, t) => s + t.items.length, 0);
      const done = topics.reduce((s, t) => s + t.items.filter((i) => donePaths.has(i.path)).length, 0);
      return { stage, topicCount: topics.length, total, done };
    });
  }, [donePaths]);

  // Per-band counts for Logic Building left rail
  const bandStats = useMemo(() => {
    return LOGIC_BANDS.map((band) => {
      const list = LOGIC_PROBLEMS.filter((p) => p.band === band);
      const done = list.filter((p) => donePaths.has(p.path)).length;
      return { band, total: list.length, done };
    });
  }, [donePaths]);

  // Filtered DSA topics
  const filteredDsaTopics = useMemo(() => {
    return GFG_TOPICS.map((topic) => {
      if (selectedStageId !== 'all' && topic.stageId !== selectedStageId) return null;
      if (selectedLevel !== 'all' && topic.level !== selectedLevel) return null;

      const topicMatchesQuery =
        !q || topic.title.toLowerCase().includes(q) || topic.blurb.toLowerCase().includes(q);

      const visibleItems = topic.items.filter((item) => {
        if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
        if (hideDone && donePaths.has(item.path)) return false;
        if (q && !topicMatchesQuery && !item.title.toLowerCase().includes(q)) return false;
        return true;
      });

      if (visibleItems.length === 0) return null;
      const doneCount = topic.items.filter((i) => donePaths.has(i.path)).length;
      return { topic, visibleItems, doneCount };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [selectedStageId, selectedLevel, kindFilter, hideDone, q, donePaths]);

  // Filtered Logic Building groups
  const filteredLogicGroups = useMemo(() => {
    return LOGIC_BANDS.map((band) => {
      if (selectedBand !== 'all' && band !== selectedBand) return null;
      const allInBand = LOGIC_PROBLEMS.filter((p) => p.band === band);
      const visible = allInBand.filter((p) => {
        if (hideDone && donePaths.has(p.path)) return false;
        if (q && !p.title.toLowerCase().includes(q) && !band.toLowerCase().includes(q)) return false;
        return true;
      });
      if (visible.length === 0) return null;
      const doneCount = allInBand.filter((p) => donePaths.has(p.path)).length;
      return { band, allCount: allInBand.length, visible, doneCount };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [selectedBand, hideDone, q, donePaths]);

  const visibleDsaItemCount = useMemo(
    () => filteredDsaTopics.reduce((s, g) => s + g.visibleItems.length, 0),
    [filteredDsaTopics]
  );
  const visibleLogicItemCount = useMemo(
    () => filteredLogicGroups.reduce((s, g) => s + g.visible.length, 0),
    [filteredLogicGroups]
  );

  const allVisibleTopicsOpen =
    filteredDsaTopics.length > 0 && filteredDsaTopics.every(({ topic }) => Boolean(openTopicIds[topic.id]));
  const allVisibleBandsOpen =
    filteredLogicGroups.length > 0 && filteredLogicGroups.every(({ band }) => Boolean(openBands[band]));

  const toggleAllVisible = () => {
    if (activeTrack === 'dsa') {
      const nextState = !allVisibleTopicsOpen;
      const updated: Record<string, boolean> = { ...openTopicIds };
      filteredDsaTopics.forEach(({ topic }) => {
        updated[topic.id] = nextState;
      });
      setOpenTopicIds(updated);
      setAnnouncement(nextState ? 'Expanded all visible DSA topics.' : 'Collapsed all visible DSA topics.');
    } else {
      const nextState = !allVisibleBandsOpen;
      const updated: Record<string, boolean> = { ...openBands };
      filteredLogicGroups.forEach(({ band }) => {
        updated[band] = nextState;
      });
      setOpenBands(updated);
      setAnnouncement(nextState ? 'Expanded all difficulty bands.' : 'Collapsed all difficulty bands.');
    }
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedStageId('all');
    setSelectedLevel('all');
    setSelectedBand('all');
    setKindFilter('all');
    setHideDone(false);
    setAnnouncement('Filters cleared.');
  };

  const switchTrack = (next: 'dsa' | 'logic') => {
    setActiveTrack(next);
    setQuery('');
    const nextPath = next === 'logic' ? '/roadmap/logic' : '/roadmap';
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
    setAnnouncement(next === 'dsa' ? 'Switched to DSA Roadmap.' : 'Switched to Logic Building Track.');
  };

  const activeDone = activeTrack === 'dsa' ? dsaDoneItems : logicDoneItems;
  const activeTotal = activeTrack === 'dsa' ? dsaTotalItems : logicTotalItems;
  const activePct = activeTotal > 0 ? Math.round((activeDone / activeTotal) * 100) : 0;

  return (
    <div className="fw-roadmap-page">
      <style>{`
        .fw-roadmap-page {
          min-height: 100vh;
          background: rgb(var(--paper));
          color: rgb(var(--ink));
          display: flex;
          flex-direction: column;
        }
        .fw-rm-topbar {
          position: sticky;
          top: 0;
          z-index: 40;
          height: 64px;
          background: rgb(var(--surface) / 0.94);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgb(var(--ink) / 0.08);
        }
        .fw-rm-topbar-inner {
          max-width: 1220px;
          height: 100%;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .fw-rm-nav {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .fw-rm-mobile-btn {
          display: none;
        }
        .fw-rm-shell {
          max-width: 1220px;
          width: 100%;
          margin: 0 auto;
          padding: 28px 24px 72px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .fw-rm-layout {
          display: grid;
          grid-template-columns: 264px minmax(0, 1fr);
          gap: 24px;
          align-items: start;
        }
        .fw-rm-rail {
          position: sticky;
          top: 84px;
          background: rgb(var(--surface));
          border: 1px solid rgb(var(--ink) / 0.09);
          border-radius: 16px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          box-shadow: 0 1px 2px rgb(var(--ink) / 0.04);
        }
        .fw-rm-rail-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 9px 11px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          color: rgb(var(--sketch));
          text-align: left;
          border: 1px solid transparent;
          transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
        }
        .fw-rm-rail-btn:hover {
          background: rgb(var(--surface-alt));
          color: rgb(var(--ink));
        }
        .fw-rm-rail-btn[aria-current="true"] {
          background: rgb(var(--active-bg));
          color: rgb(var(--accent));
          border-color: rgb(var(--accent) / 0.25);
          font-weight: 700;
        }
        .fw-rm-mobile-stages {
          display: none;
        }
        .fw-rm-card {
          background: rgb(var(--surface));
          border: 1px solid rgb(var(--ink) / 0.09);
          border-radius: 16px;
          box-shadow: 0 1px 2px rgb(var(--ink) / 0.03);
          overflow: hidden;
        }
        .fw-rm-topic-head {
          padding: 16px 20px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .fw-rm-topic-trigger {
          flex: 1 1 280px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          text-align: left;
          min-width: 0;
        }
        .fw-rm-item-list {
          list-style: none;
          border-top: 1px solid rgb(var(--ink) / 0.08);
          padding: 6px 12px 10px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .fw-rm-item-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 7px 8px;
          border-radius: 10px;
          transition: background-color 120ms ease;
        }
        .fw-rm-item-row:hover {
          background: rgb(var(--paper));
        }
        .fw-rm-check-label {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
          flex: 1;
          cursor: pointer;
          padding: 3px 0;
        }
        .fw-rm-checkbox {
          appearance: none;
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 6px;
          border: 1.5px solid rgb(var(--ink) / 0.28);
          background: rgb(var(--surface));
          display: grid;
          place-items: center;
          flex-shrink: 0;
          cursor: pointer;
          transition: background-color 140ms ease, border-color 140ms ease;
        }
        .fw-rm-checkbox:checked {
          background: rgb(var(--done-stroke));
          border-color: rgb(var(--done-stroke));
        }
        .fw-rm-pill-btn {
          padding: 6px 13px;
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 600;
          border: 1px solid rgb(var(--ink) / 0.14);
          background: rgb(var(--surface));
          color: rgb(var(--sketch));
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
          transition: all 140ms ease;
        }
        .fw-rm-pill-btn:hover {
          border-color: rgb(var(--ink) / 0.28);
          color: rgb(var(--ink));
        }
        .fw-rm-pill-btn[aria-pressed="true"] {
          background: rgb(var(--active-bg));
          border-color: rgb(var(--accent) / 0.45);
          color: rgb(var(--accent));
          font-weight: 700;
        }
        .fw-rm-link-pill {
          text-decoration: none;
        }
        .fw-rm-link-pill:hover {
          border-color: rgb(var(--accent) / 0.45) !important;
          background: rgb(var(--active-bg)) !important;
        }
        .fw-rm-hide-xs {
          display: inline-flex;
        }
        @media (max-width: 960px) {
          .fw-rm-layout {
            grid-template-columns: 1fr;
          }
          .fw-rm-rail {
            display: none;
          }
          .fw-rm-mobile-stages {
            display: flex;
            gap: 8px;
            overflow-x: auto;
            padding-bottom: 4px;
          }
        }
        @media (max-width: 860px) {
          .fw-rm-nav {
            display: none;
          }
          .fw-rm-mobile-btn {
            display: inline-flex;
          }
          .fw-rm-topbar-inner {
            padding: 0 16px;
          }
          .fw-rm-shell {
            padding: 20px 16px 56px;
          }
        }
        @media (max-width: 560px) {
          .fw-rm-hide-xs {
            display: none !important;
          }
        }
      `}</style>

      {/* Keyboard Skip Link */}
      <a href="#roadmap-main" className="skip-link">
        Skip to main content
      </a>

      {/* Live region for screen-reader feedback */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Top Navigation */}
      <header className="fw-rm-topbar">
        <div className="fw-rm-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px', minWidth: 0 }}>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              aria-label="Fieldwork Home"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}
            >
              <span
                aria-hidden="true"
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

            <nav className="fw-rm-nav" aria-label="Primary studios">
              <button type="button" onClick={() => onNavigate('/')} className="nav-link">
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/roadmap')}
                className="nav-link active"
                aria-current="page"
              >
                Roadmap
              </button>
              <button type="button" onClick={() => onNavigate('/foundations')} className="nav-link">
                Foundations
              </button>
              <button type="button" onClick={() => onNavigate('/dsa')} className="nav-link">
                DSA Patterns
              </button>
              <button type="button" onClick={() => onNavigate('/code')} className="nav-link">
                Code Practice
              </button>
              <button type="button" onClick={() => onNavigate('/aptitude')} className="nav-link">
                Aptitude
              </button>
            </nav>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <button
              type="button"
              onClick={onOpenSearch}
              className="nav-search-btn"
              style={{ minWidth: 'auto', padding: '0.38rem 0.72rem', gap: '0.45rem' }}
              aria-label="Open global search (Ctrl+K)"
            >
              <Search size={14} aria-hidden="true" />
              <span className="fw-rm-hide-xs" style={{ fontSize: '12.5px' }}>Search</span>
              <kbd
                className="fw-rm-hide-xs"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  color: 'rgb(var(--mute))',
                  fontWeight: 600,
                }}
              >
                ⌘K
              </kbd>
            </button>

            <span
              className="status-pill fw-rm-hide-xs"
              style={{
                background: 'rgb(var(--done-bg))',
                borderColor: 'rgb(var(--done-stroke) / 0.25)',
                color: 'rgb(var(--done-stroke))',
                whiteSpace: 'nowrap',
              }}
            >
              {dsaDoneItems + logicDoneItems} / {dsaTotalItems + logicTotalItems} Done
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              className="nav-icon-btn"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="nav-icon-btn fw-rm-mobile-btn"
              aria-label="Toggle studio menu"
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileNavOpen && (
        <nav
          aria-label="Mobile navigation"
          style={{
            background: 'rgb(var(--surface))',
            borderBottom: '1px solid rgb(var(--ink) / 0.08)',
            padding: '12px 16px',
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
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                onNavigate(item.path);
              }}
              className={`nav-link${item.path === '/roadmap' ? ' active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}

      <div className="fw-rm-shell">
        {/* Page Header + Progress Summary */}
        <section
          aria-labelledby="roadmap-heading"
          className="fw-rm-card"
          style={{
            padding: '24px 26px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ maxWidth: '680px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span
                style={{
                  alignSelf: 'flex-start',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                }}
              >
                CURATED GEEKSFORGEEKS SYLLABUS · LOCAL TRACKER
              </span>
              <h1
                id="roadmap-heading"
                style={{
                  fontFamily: 'var(--font-hand)',
                  fontSize: 'clamp(1.6rem, 2.5vw, 2.05rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                }}
              >
                Structured DSA &amp; Logic Building Roadmap
              </h1>
              <p style={{ fontSize: '14.5px', lineHeight: 1.55, color: 'rgb(var(--sketch))' }}>
                Organised into {GFG_STAGES.length} learning stages ({GFG_TOPICS.length} topics, {dsaTotalItems} items)
                plus {logicTotalItems} Logic Building problems from Basic to Hard. Check off items as you go, read on
                GeeksforGeeks, or open the matching Fieldwork visual lab or code drill.
              </p>
            </div>

            {/* Active Track Progress Card */}
            <div
              style={{
                minWidth: '240px',
                padding: '14px 16px',
                borderRadius: '14px',
                background: 'rgb(var(--paper))',
                border: '1px solid rgb(var(--ink) / 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'rgb(var(--sketch))' }}>
                  {activeTrack === 'dsa' ? 'DSA Roadmap' : 'Logic Building'}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 700, color: 'rgb(var(--done-stroke))' }}>
                  {activeDone} / {activeTotal} ({activePct}%)
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${activeTrack === 'dsa' ? 'DSA Roadmap' : 'Logic Building'} completion`}
                aria-valuenow={activeDone}
                aria-valuemin={0}
                aria-valuemax={activeTotal}
                style={{
                  height: '7px',
                  borderRadius: '999px',
                  background: 'rgb(var(--surface-alt))',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${activePct}%`,
                    height: '100%',
                    background: 'rgb(var(--done-stroke))',
                    transition: 'width 200ms ease',
                  }}
                />
              </div>
              <div style={{ fontSize: '12px', color: 'rgb(var(--mute))' }}>
                Progress saves automatically in your browser.
              </div>
            </div>
          </div>

          {/* Primary Track Tab Switcher */}
          <div
            role="tablist"
            aria-label="Curated curriculum tracks"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              borderTop: '1px solid rgb(var(--ink) / 0.08)',
              paddingTop: '12px',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              role="tab"
              id="tab-dsa"
              aria-selected={activeTrack === 'dsa'}
              aria-controls="panel-dsa"
              onClick={() => switchTrack('dsa')}
              style={{
                padding: '6px 2px 10px',
                fontSize: '14px',
                fontWeight: 700,
                color: activeTrack === 'dsa' ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
                borderBottom: `2.5px solid ${activeTrack === 'dsa' ? 'rgb(var(--accent))' : 'transparent'}`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap',
              }}
            >
              <Code2 size={15} aria-hidden="true" />
              <span>DSA Roadmap</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: activeTrack === 'dsa' ? 'rgb(var(--active-bg))' : 'rgb(var(--surface-alt))',
                  color: activeTrack === 'dsa' ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
                }}
              >
                {dsaTotalItems}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-logic"
              aria-selected={activeTrack === 'logic'}
              aria-controls="panel-logic"
              onClick={() => switchTrack('logic')}
              style={{
                padding: '6px 2px 10px',
                fontSize: '14px',
                fontWeight: 700,
                color: activeTrack === 'logic' ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
                borderBottom: `2.5px solid ${activeTrack === 'logic' ? 'rgb(var(--done-stroke))' : 'transparent'}`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap',
              }}
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>Logic Building</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: activeTrack === 'logic' ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))',
                  color: activeTrack === 'logic' ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
                }}
              >
                {logicTotalItems}
              </span>
            </button>
          </div>
        </section>

        {/* Mobile Horizontal Stage / Band Strip */}
        <div className="fw-rm-mobile-stages" role="navigation" aria-label="Jump to stage or difficulty band">
          {activeTrack === 'dsa' ? (
            <>
              <button
                type="button"
                onClick={() => setSelectedStageId('all')}
                className="fw-rm-pill-btn"
                aria-pressed={selectedStageId === 'all'}
              >
                All stages
              </button>
              {stageStats.map(({ stage, done, total }) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  className="fw-rm-pill-btn"
                  aria-pressed={selectedStageId === stage.id}
                >
                  <span>{stage.title}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                    {done}/{total}
                  </span>
                </button>
              ))}
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setSelectedBand('all')}
                className="fw-rm-pill-btn"
                aria-pressed={selectedBand === 'all'}
              >
                All bands ({logicTotalItems})
              </button>
              {bandStats.map(({ band, done, total }) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => setSelectedBand(band)}
                  className="fw-rm-pill-btn"
                  aria-pressed={selectedBand === band}
                >
                  <span>{band}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                    {done}/{total}
                  </span>
                </button>
              ))}
            </>
          )}
        </div>

        {/* Two-Column Workspace: Left Stage Rail + Main Content */}
        <div className="fw-rm-layout">
          {/* Desktop Left Rail (Google Classroom / GitHub structure) */}
          <aside
            className="fw-rm-rail"
            aria-label={activeTrack === 'dsa' ? 'DSA learning stages' : 'Logic building bands'}
          >
            {activeTrack === 'dsa' ? (
              <>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    color: 'rgb(var(--mute))',
                    padding: '4px 10px 6px',
                  }}
                >
                  8 LEARNING STAGES
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStageId('all')}
                  aria-current={selectedStageId === 'all' ? 'true' : undefined}
                  className="fw-rm-rail-btn"
                >
                  <span>All Stages</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                    {dsaDoneItems}/{dsaTotalItems}
                  </span>
                </button>
                {stageStats.map(({ stage, done, total }, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    aria-current={selectedStageId === stage.id ? 'true' : undefined}
                    className="fw-rm-rail-btn"
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', opacity: 0.7 }}>
                        0{idx + 1}
                      </span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {stage.title}
                      </span>
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', flexShrink: 0 }}>
                      {done}/{total}
                    </span>
                  </button>
                ))}
              </>
            ) : (
              <>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    color: 'rgb(var(--mute))',
                    padding: '4px 10px 6px',
                  }}
                >
                  DIFFICULTY BANDS
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBand('all')}
                  aria-current={selectedBand === 'all' ? 'true' : undefined}
                  className="fw-rm-rail-btn"
                >
                  <span>All Bands</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                    {logicDoneItems}/{logicTotalItems}
                  </span>
                </button>
                {bandStats.map(({ band, done, total }) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setSelectedBand(band)}
                    aria-current={selectedBand === band ? 'true' : undefined}
                    className="fw-rm-rail-btn"
                  >
                    <span>{band}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                      {done}/{total}
                    </span>
                  </button>
                ))}

                <div
                  style={{
                    marginTop: '10px',
                    paddingTop: '12px',
                    borderTop: '1px solid rgb(var(--ink) / 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10.5px',
                      fontWeight: 700,
                      letterSpacing: '0.07em',
                      color: 'rgb(var(--mute))',
                      padding: '0 8px 4px',
                    }}
                  >
                    RELATED GUIDES
                  </div>
                  {LOGIC_RELATED.map((rel) => (
                    <a
                      key={rel.path}
                      href={gfgUrl(rel.path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        padding: '7px 9px',
                        borderRadius: '9px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: 'rgb(var(--sketch))',
                        textDecoration: 'none',
                      }}
                    >
                      <span>{rel.title}</span>
                      <ExternalLink size={12} aria-hidden="true" style={{ flexShrink: 0 }} />
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => onNavigate('/code/patterns')}
                    className="fw-rm-rail-btn"
                    style={{
                      marginTop: '4px',
                      background: 'rgb(var(--read-bg))',
                      color: 'rgb(var(--accent2))',
                      borderColor: 'rgb(var(--accent2) / 0.25)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Terminal size={13} aria-hidden="true" />
                      <span>22 Star Patterns</span>
                    </span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </aside>

          {/* Main Filterable Curriculum Column */}
          <main
            id="roadmap-main"
            tabIndex={-1}
            role="tabpanel"
            aria-labelledby={activeTrack === 'dsa' ? 'tab-dsa' : 'tab-logic'}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0, outline: 'none' }}
          >
            {/* Filter Toolbar (Uxcel + Google Classroom pattern) */}
            <div
              className="fw-rm-card"
              style={{
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                {/* Accessible Search Input */}
                <div
                  style={{
                    flex: '1 1 240px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 13px',
                    borderRadius: '999px',
                    background: 'rgb(var(--paper))',
                    border: '1px solid rgb(var(--ink) / 0.14)',
                  }}
                >
                  <Search size={14} aria-hidden="true" style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
                  <label htmlFor="roadmap-search" className="sr-only">
                    {activeTrack === 'dsa' ? 'Filter DSA topics and problems' : 'Filter Logic Building problems'}
                  </label>
                  <input
                    id="roadmap-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      activeTrack === 'dsa'
                        ? 'Search 26 topics or 541 problems (e.g. Dijkstra, Kadane, BST)...'
                        : 'Search 50 logic building problems (e.g. Prime, GCD, Sieve)...'
                    }
                    style={{
                      flex: 1,
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      fontSize: '13.5px',
                      color: 'rgb(var(--ink))',
                    }}
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search query"
                      style={{ color: 'rgb(var(--mute))', display: 'inline-flex', padding: '2px' }}
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setHideDone((v) => !v)}
                  className="fw-rm-pill-btn"
                  aria-pressed={hideDone}
                >
                  <Filter size={13} aria-hidden="true" />
                  <span>Hide completed</span>
                </button>

                <button
                  type="button"
                  onClick={toggleAllVisible}
                  className="fw-rm-pill-btn"
                  style={{ color: 'rgb(var(--accent))', borderColor: 'rgb(var(--accent) / 0.3)' }}
                >
                  {(activeTrack === 'dsa' ? allVisibleTopicsOpen : allVisibleBandsOpen) ? (
                    <>
                      <ChevronsDownUp size={13} aria-hidden="true" />
                      <span>Collapse all</span>
                    </>
                  ) : (
                    <>
                      <ChevronsUpDown size={13} aria-hidden="true" />
                      <span>Expand all</span>
                    </>
                  )}
                </button>
              </div>

              {/* Difficulty / Level & Kind Filter Row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }} role="group" aria-label="Difficulty filter">
                  {activeTrack === 'dsa' ? (
                    <>
                      {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setSelectedLevel(lvl)}
                          className="fw-rm-pill-btn"
                          aria-pressed={selectedLevel === lvl}
                        >
                          {lvl === 'all' ? 'All levels' : lvl}
                        </button>
                      ))}
                      <span aria-hidden="true" style={{ width: '1px', height: '18px', background: 'rgb(var(--ink) / 0.12)', margin: '0 4px' }} />
                      {(['all', 'concept', 'problem'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setKindFilter(k)}
                          className="fw-rm-pill-btn"
                          aria-pressed={kindFilter === k}
                        >
                          {k === 'all' ? 'Concepts & Practice' : k === 'concept' ? 'Concepts only' : 'Practice only'}
                        </button>
                      ))}
                    </>
                  ) : (
                    (['all', ...LOGIC_BANDS] as const).map((band) => (
                      <button
                        key={band}
                        type="button"
                        onClick={() => setSelectedBand(band)}
                        className="fw-rm-pill-btn"
                        aria-pressed={selectedBand === band}
                      >
                        {band === 'all' ? 'All difficulties' : band}
                      </button>
                    ))
                  )}
                </div>

                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgb(var(--mute))' }}>
                  {activeTrack === 'dsa'
                    ? `${filteredDsaTopics.length} topics · ${visibleDsaItemCount} items`
                    : `${filteredLogicGroups.length} bands · ${visibleLogicItemCount} problems`}
                </div>
              </div>
            </div>

            {/* TRACK 1: DSA ROADMAP TOPICS */}
            {activeTrack === 'dsa' && (
              filteredDsaTopics.length === 0 ? (
                <div
                  className="fw-rm-card"
                  style={{ padding: '32px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}
                >
                  <p style={{ fontSize: '15px', fontWeight: 700 }}>No DSA topics match your current filters.</p>
                  <button type="button" onClick={resetFilters} className="cc-btn-outline" style={{ padding: '8px 18px', fontSize: '13px' }}>
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {filteredDsaTopics.map(({ topic, visibleItems, doneCount }) => {
                    const isOpen = Boolean(q) || Boolean(openTopicIds[topic.id]);
                    const stage = GFG_STAGES.find((s) => s.id === topic.stageId);
                    const badge = levelBadgeStyle(topic.level);
                    const bridge = TOPIC_STUDIO_BRIDGES[topic.id];
                    const panelId = `topic-panel-${topic.id}`;
                    const pct = topic.items.length > 0 ? Math.round((doneCount / topic.items.length) * 100) : 0;

                    return (
                      <article key={topic.id} className="fw-rm-card">
                        <div className="fw-rm-topic-head">
                          <button
                            type="button"
                            className="fw-rm-topic-trigger"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() =>
                              setOpenTopicIds((prev) => ({ ...prev, [topic.id]: !isOpen }))
                            }
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                marginTop: '3px',
                                color: isOpen ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                                flexShrink: 0,
                              }}
                            >
                              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <h2
                                  style={{
                                    fontFamily: 'var(--font-hand)',
                                    fontSize: '16.5px',
                                    fontWeight: 800,
                                    color: 'rgb(var(--ink))',
                                  }}
                                >
                                  {topic.title}
                                </h2>
                                <span
                                  style={{
                                    padding: '2px 8px',
                                    borderRadius: '999px',
                                    background: badge.bg,
                                    border: `1px solid ${badge.border}`,
                                    color: badge.color,
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '10.5px',
                                    fontWeight: 700,
                                  }}
                                >
                                  {topic.level}
                                </span>
                                {stage && selectedStageId === 'all' && (
                                  <span style={{ fontSize: '12px', color: 'rgb(var(--mute))' }}>
                                    · {stage.title}
                                  </span>
                                )}
                              </div>
                              <p style={{ fontSize: '13.5px', color: 'rgb(var(--sketch))', lineHeight: 1.45 }}>
                                {topic.blurb}
                              </p>
                            </div>
                          </button>

                          {/* Right Topic Actions (kept outside button to avoid nested interactive elements) */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                            {bridge && (
                              <button
                                type="button"
                                onClick={() => onNavigate(bridge.path)}
                                className="fw-rm-pill-btn"
                                style={{
                                  background:
                                    bridge.studio === 'foundations'
                                      ? 'rgb(var(--done-bg))'
                                      : bridge.studio === 'code'
                                        ? 'rgb(var(--read-bg))'
                                        : 'rgb(var(--active-bg))',
                                  borderColor:
                                    bridge.studio === 'foundations'
                                      ? 'rgb(var(--done-stroke) / 0.3)'
                                      : bridge.studio === 'code'
                                        ? 'rgb(var(--accent2) / 0.3)'
                                        : 'rgb(var(--accent) / 0.3)',
                                  color:
                                    bridge.studio === 'foundations'
                                      ? 'rgb(var(--done-stroke))'
                                      : bridge.studio === 'code'
                                        ? 'rgb(var(--accent2))'
                                        : 'rgb(var(--accent))',
                                  fontWeight: 700,
                                }}
                              >
                                {bridge.studio === 'foundations' && <Compass size={12} aria-hidden="true" />}
                                {bridge.studio === 'code' && <Terminal size={12} aria-hidden="true" />}
                                {bridge.studio === 'dsa' && <Code2 size={12} aria-hidden="true" />}
                                <span>{bridge.label}</span>
                              </button>
                            )}

                            {topic.guidePath && (
                              <a
                                href={gfgUrl(topic.guidePath)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="fw-rm-pill-btn fw-rm-link-pill"
                                aria-label={`Open complete ${topic.title} tutorial on GeeksforGeeks (opens in new tab)`}
                              >
                                <span>GFG Guide</span>
                                <ExternalLink size={12} aria-hidden="true" />
                              </a>
                            )}

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', minWidth: '82px' }}>
                              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 700, color: doneCount > 0 ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))' }}>
                                {doneCount}/{topic.items.length}
                              </span>
                              <div style={{ width: '76px', height: '4px', borderRadius: '999px', background: 'rgb(var(--surface-alt))', overflow: 'hidden' }}>
                                <div style={{ width: `${pct}%`, height: '100%', background: 'rgb(var(--done-stroke))' }} />
                              </div>
                            </div>
                          </div>
                        </div>

                        {isOpen && (
                          <ul id={panelId} className="fw-rm-item-list">
                            {visibleItems.map((item) => {
                              const checked = donePaths.has(item.path);
                              const inputId = `chk-${topic.id}-${item.path.replace(/[^a-z0-9]/gi, '')}`;
                              return (
                                <li key={item.path} className="fw-rm-item-row">
                                  <label htmlFor={inputId} className="fw-rm-check-label">
                                    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                                      <input
                                        id={inputId}
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => toggleItemDone(item.path, item.title)}
                                        className="fw-rm-checkbox"
                                      />
                                      {checked && (
                                        <Check
                                          size={13}
                                          aria-hidden="true"
                                          style={{
                                            position: 'absolute',
                                            color: '#ffffff',
                                            pointerEvents: 'none',
                                          }}
                                        />
                                      )}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '14px',
                                        fontWeight: checked ? 500 : 600,
                                        color: checked ? 'rgb(var(--mute))' : 'rgb(var(--ink))',
                                        textDecoration: checked ? 'line-through' : 'none',
                                      }}
                                    >
                                      {item.title}
                                    </span>
                                  </label>

                                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '10.5px',
                                        fontWeight: 700,
                                        padding: '2px 8px',
                                        borderRadius: '999px',
                                        background: item.kind === 'concept' ? 'rgb(var(--read-bg))' : 'rgb(var(--surface-alt))',
                                        color: item.kind === 'concept' ? 'rgb(var(--accent2))' : 'rgb(var(--sketch))',
                                      }}
                                    >
                                      {item.kind === 'concept' ? 'Concept' : 'Practice'}
                                    </span>

                                    <a
                                      href={gfgUrl(item.path)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="fw-rm-link-pill"
                                      aria-label={`Read ${item.title} on GeeksforGeeks (opens in new tab)`}
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        padding: '5px 10px',
                                        borderRadius: '8px',
                                        border: '1px solid rgb(var(--ink) / 0.14)',
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        color: 'rgb(var(--accent))',
                                        background: 'rgb(var(--surface))',
                                      }}
                                    >
                                      <span>Open</span>
                                      <ExternalLink size={11} aria-hidden="true" />
                                    </a>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </article>
                    );
                  })}
                </div>
              )
            )}

            {/* TRACK 2: LOGIC BUILDING PROBLEMS */}
            {activeTrack === 'logic' && (
              filteredLogicGroups.length === 0 ? (
                <div
                  className="fw-rm-card"
                  style={{ padding: '32px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}
                >
                  <p style={{ fontSize: '15px', fontWeight: 700 }}>No Logic Building problems match your current filters.</p>
                  <button type="button" onClick={resetFilters} className="cc-btn-outline" style={{ padding: '8px 18px', fontSize: '13px' }}>
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {filteredLogicGroups.map(({ band, allCount, visible, doneCount }) => {
                    const isOpen = Boolean(q) || Boolean(openBands[band]);
                    const badge = levelBadgeStyle(band);
                    const panelId = `logic-panel-${band}`;
                    const pct = allCount > 0 ? Math.round((doneCount / allCount) * 100) : 0;

                    return (
                      <article key={band} className="fw-rm-card">
                        <div className="fw-rm-topic-head">
                          <button
                            type="button"
                            className="fw-rm-topic-trigger"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenBands((prev) => ({ ...prev, [band]: !isOpen }))}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                marginTop: '3px',
                                color: isOpen ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
                                flexShrink: 0,
                              }}
                            >
                              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <h2
                                  style={{
                                    fontFamily: 'var(--font-hand)',
                                    fontSize: '17px',
                                    fontWeight: 800,
                                    color: 'rgb(var(--ink))',
                                  }}
                                >
                                  {band} Problems
                                </h2>
                                <span
                                  style={{
                                    padding: '2px 9px',
                                    borderRadius: '999px',
                                    background: badge.bg,
                                    border: `1px solid ${badge.border}`,
                                    color: badge.color,
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                  }}
                                >
                                  {allCount} items
                                </span>
                              </div>
                              <p style={{ fontSize: '13.5px', color: 'rgb(var(--sketch))' }}>
                                {BAND_DESCRIPTIONS[band]}
                              </p>
                            </div>
                          </button>

                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', minWidth: '82px' }}>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 700, color: doneCount > 0 ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))' }}>
                              {doneCount}/{allCount}
                            </span>
                            <div style={{ width: '76px', height: '4px', borderRadius: '999px', background: 'rgb(var(--surface-alt))', overflow: 'hidden' }}>
                              <div style={{ width: `${pct}%`, height: '100%', background: 'rgb(var(--done-stroke))' }} />
                            </div>
                          </div>
                        </div>

                        {isOpen && (
                          <ul id={panelId} className="fw-rm-item-list">
                            {visible.map((prob) => {
                              const checked = donePaths.has(prob.path);
                              const codeBridge = LOGIC_STUDIO_BRIDGES[prob.path];
                              const inputId = `chk-logic-${prob.path.replace(/[^a-z0-9]/gi, '')}`;
                              return (
                                <li key={prob.path} className="fw-rm-item-row">
                                  <label htmlFor={inputId} className="fw-rm-check-label">
                                    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                                      <input
                                        id={inputId}
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => toggleItemDone(prob.path, prob.title)}
                                        className="fw-rm-checkbox"
                                      />
                                      {checked && (
                                        <Check
                                          size={13}
                                          aria-hidden="true"
                                          style={{
                                            position: 'absolute',
                                            color: '#ffffff',
                                            pointerEvents: 'none',
                                          }}
                                        />
                                      )}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '14px',
                                        fontWeight: checked ? 500 : 600,
                                        color: checked ? 'rgb(var(--mute))' : 'rgb(var(--ink))',
                                        textDecoration: checked ? 'line-through' : 'none',
                                      }}
                                    >
                                      {prob.title}
                                    </span>
                                  </label>

                                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                                    {codeBridge && (
                                      <button
                                        type="button"
                                        onClick={() => onNavigate(codeBridge.path)}
                                        style={{
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '5px',
                                          padding: '5px 10px',
                                          borderRadius: '8px',
                                          border: '1px solid rgb(var(--accent2) / 0.3)',
                                          background: 'rgb(var(--read-bg))',
                                          color: 'rgb(var(--accent2))',
                                          fontSize: '12px',
                                          fontWeight: 700,
                                        }}
                                      >
                                        <Terminal size={11} aria-hidden="true" />
                                        <span>Code in Fieldwork</span>
                                      </button>
                                    )}

                                    <a
                                      href={gfgUrl(prob.path)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="fw-rm-link-pill"
                                      aria-label={`Read ${prob.title} on GeeksforGeeks (opens in new tab)`}
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        padding: '5px 10px',
                                        borderRadius: '8px',
                                        border: '1px solid rgb(var(--ink) / 0.14)',
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        color: 'rgb(var(--accent))',
                                        background: 'rgb(var(--surface))',
                                      }}
                                    >
                                      <span>GFG</span>
                                      <ExternalLink size={11} aria-hidden="true" />
                                    </a>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </article>
                    );
                  })}
                </div>
              )
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
