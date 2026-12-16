import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Code2,
  Compass,
  Eye,
  EyeOff,
  Flame,
  FlaskConical,
  Folder,
  FolderOpen,
  Home,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Share2,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import { DSA_PATTERNS, DSA_PROBLEMS } from './data/dsaProblems';
import { DsaApproach, TrackKind } from './types/curriculum';
import { DsaVisualizer } from './components/visualizers/DsaVisualizer';
import { PracticePanel } from './components/stage/PracticePanel';
import { PlaybackBar } from './components/stage/PlaybackBar';
import { LandingView } from './components/stage/LandingView';
import { BrandLogo } from './components/stage/BrandLogo';

// Code-split heavy views into lazy chunks so initial load remains ultra-fast
const FoundationsView = React.lazy(() =>
  import('./components/foundations/FoundationsView').then((m) => ({ default: m.FoundationsView }))
);
const CodingArenaView = React.lazy(() =>
  import('./components/coder/CodingArenaView').then((m) => ({ default: m.CodingArenaView }))
);
const AptitudeView = React.lazy(() =>
  import('./components/stage/AptitudeView').then((m) => ({ default: m.AptitudeView }))
);
const DesignSystemView = React.lazy(() =>
  import('./components/stage/DesignSystemView').then((m) => ({ default: m.DesignSystemView }))
);
const CommandPalette = React.lazy(() =>
  import('./components/stage/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ProgressDashboard = React.lazy(() =>
  import('./components/stage/ProgressDashboard').then((m) => ({ default: m.ProgressDashboard }))
);
const CustomInputModal = React.lazy(() =>
  import('./components/stage/CustomInputModal').then((m) => ({ default: m.CustomInputModal }))
);
const MockInterviewOverlay = React.lazy(() =>
  import('./components/stage/MockInterviewOverlay').then((m) => ({ default: m.MockInterviewOverlay }))
);
const PwaBanner = React.lazy(() =>
  import('./components/stage/PwaBanner').then((m) => ({ default: m.PwaBanner }))
);
const RoadmapView = React.lazy(() =>
  import('./components/stage/RoadmapView').then((m) => ({ default: m.RoadmapView }))
);

type PageRoute = 'landing' | 'roadmap' | 'foundations' | 'dsa' | 'code' | 'design-system' | 'aptitude' | 'progress';

interface QueryParams {
  step?: number;
  approach?: number;
}

function parseQueryParams(search: string): QueryParams {
  const params = new URLSearchParams(search);
  const stepVal = params.get('step');
  const approachVal = params.get('approach');

  let step: number | undefined;
  if (stepVal !== null) {
    const parsed = parseInt(stepVal, 10);
    if (!isNaN(parsed) && parsed > 0) {
      step = parsed - 1; // Convert 1-based URL parameter to 0-based index
    }
  }

  let approach: number | undefined;
  if (approachVal !== null) {
    const parsed = parseInt(approachVal, 10);
    if (!isNaN(parsed) && parsed > 0) {
      approach = parsed - 1; // Convert 1-based URL parameter to 0-based index
    }
  }

  return { step, approach };
}

function parseLocationPath(pathname: string): {
  route: PageRoute;
  dsaId?: string;
  foundationChapterId?: string;
  codeProblemId?: string;
  roadmapTab?: 'dsa' | 'logic';
} {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/roadmap' || clean.startsWith('/roadmap/')) {
    const slug = clean.slice('/roadmap/'.length);
    return { route: 'roadmap', roadmapTab: slug === 'logic' ? 'logic' : 'dsa' };
  }
  if (clean === '/foundations' || clean.startsWith('/foundations/')) {
    const slug = clean.slice('/foundations/'.length);
    return { route: 'foundations', foundationChapterId: slug || undefined };
  }
  if (clean === '/code' || clean.startsWith('/code/')) {
    const slug = clean.slice('/code/'.length);
    return { route: 'code', codeProblemId: slug || undefined };
  }
  if (clean === '/progress') {
    return { route: 'progress' };
  }
  if (clean === '/design-system') {
    return { route: 'design-system' };
  }
  if (clean === '/aptitude' || clean.startsWith('/aptitude/')) {
    return { route: 'aptitude' };
  }
  if (clean === '/dsa' || clean.startsWith('/dsa/')) {
    const slug = clean.slice('/dsa/'.length);
    const match = slug ? DSA_PROBLEMS.find((p) => p.id === slug) : undefined;
    return { route: 'dsa', dsaId: match?.id };
  }
  return { route: 'landing' };
}

export const App: React.FC = () => {
  const initialParsed = useMemo(() => parseLocationPath(window.location.pathname), []);
  const initialQuery = useMemo(() => parseQueryParams(window.location.search), []);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('fw:theme');
    return saved === 'light' || saved === 'dark' ? saved : 'light';
  });
  const [viewMode, setViewMode] = useState<PageRoute>(initialParsed.route);
  const [selectedFoundationChapterId, setSelectedFoundationChapterId] = useState<string | undefined>(
    initialParsed.foundationChapterId
  );
  const [selectedCodeProblemId, setSelectedCodeProblemId] = useState<string | undefined>(
    initialParsed.codeProblemId
  );
  const [selectedRoadmapTab, setSelectedRoadmapTab] = useState<'dsa' | 'logic'>(
    initialParsed.roadmapTab ?? 'dsa'
  );
  const [selectedDsaId, setSelectedDsaId] = useState<string>(
    initialParsed.dsaId ?? DSA_PROBLEMS[0].id
  );

  const [approachIdx, setApproachIdx] = useState(initialQuery.approach ?? 0);
  const [stepIdx, setStepIdx] = useState(initialQuery.step ?? 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [highlightedVar, setHighlightedVar] = useState<string | null>(null);
  const [customInputOpen, setCustomInputOpen] = useState(false);
  const [customApproach, setCustomApproach] = useState<DsaApproach | null>(null);
  const [mockInterviewActive, setMockInterviewActive] = useState(false);
  const [studioMenuOpen, setStudioMenuOpen] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>(() => {
    const activePatId =
      (DSA_PROBLEMS.find((p) => p.id === (initialParsed.dsaId ?? DSA_PROBLEMS[0].id)) ?? DSA_PROBLEMS[0])
        .patternId;
    const init: Record<string, boolean> = {};
    DSA_PATTERNS.forEach((p) => {
      if (p.id !== activePatId) init[p.id] = true;
    });
    return init;
  });
  const [hideSolutions, setHideSolutions] = useState<boolean>(() => {
    return localStorage.getItem('dpc:hideSolutions') === '1';
  });
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem('dpc:solved');
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('fw:theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0c0e' : '#f7f4ee');
  }, [theme]);

  const toggleHideSolutions = () => {
    setHideSolutions((prev) => {
      const next = !prev;
      localStorage.setItem('dpc:hideSolutions', next ? '1' : '0');
      return next;
    });
  };

  const handleMarkSolved = (id: string) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem('dpc:solved', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const handleCopyShareLink = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShareLink(true);
      setTimeout(() => setCopiedShareLink(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedShareLink(true);
      setTimeout(() => setCopiedShareLink(false), 2000);
    }
  };

  const toggleSidebarGroup = (groupId: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  // Current active DSA problem
  const currentDsa = useMemo(
    () => DSA_PROBLEMS.find((p) => p.id === selectedDsaId) ?? DSA_PROBLEMS[0],
    [selectedDsaId]
  );

  const approaches = useMemo(
    () => (customApproach ? [customApproach, ...currentDsa.approaches] : currentDsa.approaches),
    [customApproach, currentDsa.approaches]
  );
  const safeApproachIdx = Math.min(approachIdx, approaches.length - 1);
  const currentApproach = approaches[safeApproachIdx];
  const totalSteps = currentApproach.steps.length;
  const safeStepIdx = Math.min(stepIdx, Math.max(0, totalSteps - 1));

  const navigateToPath = (pathWithSearch: string) => {
    if (`${window.location.pathname}${window.location.search}` !== pathWithSearch) {
      window.history.pushState({}, '', pathWithSearch);
    }
    const [path, search] = pathWithSearch.split('?');
    const parsed = parseLocationPath(path);
    const q = parseQueryParams(search ? `?${search}` : '');
    setViewMode(parsed.route);
    if (parsed.route === 'roadmap') {
      setSelectedRoadmapTab(parsed.roadmapTab ?? 'dsa');
    }
    if (parsed.route === 'foundations') {
      setSelectedFoundationChapterId(parsed.foundationChapterId);
    }
    if (parsed.route === 'code') {
      setSelectedCodeProblemId(parsed.codeProblemId);
    }
    if (parsed.route === 'dsa' && parsed.dsaId) {
      setSelectedDsaId(parsed.dsaId);
    }
    setApproachIdx(q.approach ?? 0);
    setStepIdx(q.step ?? 0);
    setPlaying(false);
  };

  const selectItem = (_targetTrack: TrackKind, id: string, targetStep = 0, targetApproach = 0) => {
    const nextPath = `/dsa/${id}`;
    const nextSearch = `?step=${targetStep + 1}${targetApproach > 0 ? `&approach=${targetApproach + 1}` : ''}`;
    const fullUrl = `${nextPath}${nextSearch}`;
    if (`${window.location.pathname}${window.location.search}` !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }
    const targetProb = DSA_PROBLEMS.find((p) => p.id === id);
    if (targetProb) {
      setCollapsedGroups((prev) => ({ ...prev, [targetProb.patternId]: false }));
    }
    setSelectedDsaId(id);
    setViewMode('dsa');
    setApproachIdx(targetApproach);
    setStepIdx(targetStep);
    setPlaying(false);
  };

  // Sync browser Back / Forward buttons (popstate)
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocationPath(window.location.pathname);
      const q = parseQueryParams(window.location.search);
      setViewMode(parsed.route);
      if (parsed.route === 'roadmap') {
        setSelectedRoadmapTab(parsed.roadmapTab ?? 'dsa');
      }
      if (parsed.route === 'foundations') {
        setSelectedFoundationChapterId(parsed.foundationChapterId);
      }
      if (parsed.route === 'code') {
        setSelectedCodeProblemId(parsed.codeProblemId);
      }
      if (parsed.route === 'dsa' && parsed.dsaId) {
        setSelectedDsaId(parsed.dsaId);
      }
      setApproachIdx(q.approach ?? 0);
      setStepIdx(q.step ?? 0);
      setPlaying(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Synchronize active step and approach to URL query parameters in real time
  useEffect(() => {
    if (viewMode !== 'dsa') return;

    const currentPath = window.location.pathname;
    const params = new URLSearchParams();

    // 1-based index for clean, human-readable URLs: ?step=1, ?step=2...
    params.set('step', String(safeStepIdx + 1));
    if (safeApproachIdx > 0) {
      params.set('approach', String(safeApproachIdx + 1));
    }

    const newSearch = `?${params.toString()}`;
    const newUrl = `${currentPath}${newSearch}`;

    if (`${window.location.pathname}${window.location.search}` !== newUrl) {
      window.history.replaceState({}, '', newUrl);
    }
  }, [viewMode, safeStepIdx, safeApproachIdx, selectedDsaId]);

  // Auto-advance timer when playing
  useEffect(() => {
    if (!playing) return;
    const intervalMs = Math.round(1400 / speed);
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev < totalSteps - 1) return prev + 1;
        setPlaying(false);
        return prev;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, speed, totalSteps]);

  // Clear variable trace highlight, custom test case, and mock interview when switching problem
  useEffect(() => {
    setHighlightedVar(null);
    setCustomApproach(null);
    setMockInterviewActive(false);
  }, [selectedDsaId]);

  useEffect(() => {
    setHighlightedVar(null);
  }, [approachIdx]);

  // Global keyboard shortcuts (⌘K, Space, ←, →, Home)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (viewMode !== 'dsa') return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((s) => Math.min(totalSteps - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((s) => Math.max(0, s - 1));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setPlaying(false);
        setStepIdx(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, totalSteps]);

  if (viewMode === 'roadmap') {
    return (
      <React.Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'rgb(var(--mute))',
            }}
          >
            Loading Structured DSA &amp; Logic Roadmap...
          </div>
        }
      >
        <RoadmapView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onNavigate={navigateToPath}
          onOpenSearch={() => setSearchOpen(true)}
          initialTab={selectedRoadmapTab}
        />
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
            onNavigate={navigateToPath}
          />
        )}
        <PwaBanner />
      </React.Suspense>
    );
  }

  if (viewMode === 'foundations') {
    return (
      <React.Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'rgb(var(--mute))',
            }}
          >
            Loading Fieldwork Visual Foundations...
          </div>
        }
      >
        <FoundationsView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onNavigate={navigateToPath}
          onLaunchDsa={(dsaId) => selectItem('dsa', dsaId)}
          initialChapterId={selectedFoundationChapterId}
        />
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
            onNavigate={navigateToPath}
          />
        )}
        <PwaBanner />
      </React.Suspense>
    );
  }

  if (viewMode === 'code') {
    return (
      <React.Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'rgb(var(--mute))',
            }}
          >
            Loading Fieldwork Code Practice (C++ / Java / Python)...
          </div>
        }
      >
        <CodingArenaView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onNavigate={navigateToPath}
          onLaunchDsa={(dsaId) => selectItem('dsa', dsaId)}
          initialProblemId={selectedCodeProblemId}
          solvedIds={solvedIds}
          onMarkSolved={handleMarkSolved}
        />
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
            onNavigate={navigateToPath}
          />
        )}
        <PwaBanner />
      </React.Suspense>
    );
  }

  if (viewMode === 'aptitude') {
    return (
      <React.Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'rgb(var(--mute))',
            }}
          >
            Loading Fieldwork Aptitude Studio...
          </div>
        }
      >
        <AptitudeView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onNavigateHome={() => navigateToPath('/')}
          onNavigateFoundations={() => navigateToPath('/foundations')}
          onNavigateDSA={() => navigateToPath('/dsa')}
          onNavigateCode={() => navigateToPath('/code')}
          onNavigateDesignSystem={() => navigateToPath('/design-system')}
        />
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
            onNavigate={navigateToPath}
          />
        )}
        <PwaBanner />
      </React.Suspense>
    );
  }

  if (viewMode === 'design-system') {
    return (
      <React.Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'rgb(var(--mute))',
            }}
          >
            Loading Design System...
          </div>
        }
      >
        <DesignSystemView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onNavigate={navigateToPath}
        />
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
            onNavigate={navigateToPath}
          />
        )}
        <PwaBanner />
      </React.Suspense>
    );
  }

  if (viewMode === 'progress') {
    return (
      <React.Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'rgb(var(--mute))',
            }}
          >
            Loading Study Momentum...
          </div>
        }
      >
        <ProgressDashboard
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onNavigate={navigateToPath}
          onLaunchWorkspace={selectItem}
          solvedIds={solvedIds}
          onMarkSolved={handleMarkSolved}
        />
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
            onNavigate={navigateToPath}
          />
        )}
        <PwaBanner />
      </React.Suspense>
    );
  }

  if (viewMode === 'landing') {
    return (
      <>
        <LandingView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onOpenSearch={() => setSearchOpen(true)}
          onLaunchWorkspace={selectItem}
          onNavigate={navigateToPath}
          solvedIds={solvedIds}
        />
        <React.Suspense fallback={null}>
          {searchOpen && (
            <CommandPalette
              open={searchOpen}
              onClose={() => setSearchOpen(false)}
              onSelect={selectItem}
              onNavigate={navigateToPath}
            />
          )}
          <PwaBanner />
        </React.Suspense>
      </>
    );
  }

  const activeItemId = currentDsa.id;
  const activeTitle = currentDsa.title;
  const activeStatement = currentDsa.statement;
  const activeCompanies = currentDsa.companies ?? [];
  const activeDifficulty = currentDsa.leetcode?.difficulty ?? currentDsa.difficulty ?? 'Medium';
  const activeKindLabel = `${currentDsa.kind === 'concept' ? 'Concept' : 'Problem'} · ${activeDifficulty}`;

  const currentGroupTitle =
    DSA_PATTERNS.find((p) => p.id === currentDsa.patternId)?.title ?? 'DSA Visual';

  const defaultRubric = {
    prompt: `Write the core pseudocode or design contract for "${activeTitle}".`,
    starterHint: '// Write your logic here...',
    requiredGroups: [{ concept: 'Core logic', keywords: ['(', '='], missingHint: 'Write a complete block.' }],
  };
  const activeRubric = currentDsa.rubric ?? defaultRubric;

  const dsaStep = currentApproach.steps[safeStepIdx];
  const currentNarration = dsaStep?.narration ?? '';
  const currentVars = dsaStep?.vars ?? [];
  const currentCodeLines = currentApproach.pseudocode;
  const currentCodeLine = dsaStep?.codeLine ?? 1;
  const complexityBadge = `${currentApproach.complexity.time} · ${currentApproach.complexity.space}`;

  const flatTrackList = DSA_PROBLEMS;
  const currentItemIndex = flatTrackList.findIndex((i) => i.id === activeItemId);

  return (
    <div className="app-shell">
      {/* LEFT CURRICULUM SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        {/* Unified Algo Lab Brand Row */}
        <div
          style={{
            height: '60px',
            padding: '0 0.85rem',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={() => navigateToPath('/')}
            aria-label="Field Lab Home"
            style={{ display: 'flex', alignItems: 'center', textAlign: 'left' }}
          >
            <BrandLogo />
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            title="Collapse sidebar"
            className="nav-icon-btn"
            style={{ width: '30px', height: '30px' }}
          >
            <PanelLeftClose size={14} />
          </button>
        </div>

        {/* Calm Sidebar Filter */}
        <div style={{ padding: '0.65rem 0.7rem', borderBottom: '1px solid var(--line)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.42rem 0.7rem',
              borderRadius: 'var(--r-ctl)',
              border: '1px solid var(--line-strong)',
              background: 'var(--paper-raised)',
              boxShadow: 'var(--shadow-ctl)',
            }}
          >
            <Search size={12} style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
            <input
              type="text"
              value={sidebarFilter}
              onChange={(e) => setSidebarFilter(e.target.value)}
              placeholder="Filter 184 stages..."
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '12px',
                width: '100%',
                color: 'rgb(var(--ink))',
              }}
            />
          </div>
        </div>

        {/* Collapsible Section Tree (Only active pattern expanded by default) */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.55rem 0.55rem' }}>
          {DSA_PATTERNS.map((pat) => {
            const q = sidebarFilter.trim().toLowerCase();
            const allItems = DSA_PROBLEMS.filter((p) => p.patternId === pat.id);
            const items = q
              ? allItems.filter(
                  (p) => p.title.toLowerCase().includes(q) || pat.title.toLowerCase().includes(q)
                )
              : allItems;
            if (q && items.length === 0) return null;
            const solvedInGroup = allItems.filter((p) => solvedIds.has(p.id)).length;
            const isCollapsed = q ? false : Boolean(collapsedGroups[pat.id]);
            const isActiveGroup = pat.id === currentDsa.patternId;
            return (
              <div key={pat.id} style={{ marginBottom: '0.35rem' }}>
                <button
                  type="button"
                  onClick={() => toggleSidebarGroup(pat.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: isActiveGroup ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
                    padding: '0.42rem 0.45rem',
                    borderRadius: '6px',
                    background: isActiveGroup && isCollapsed ? 'rgb(var(--ink) / 0.05)' : 'transparent',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', minWidth: 0 }}>
                    <ChevronDown
                      size={11}
                      style={{
                        transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
                        transition: 'transform 160ms ease',
                        flexShrink: 0,
                      }}
                    />
                    {!isCollapsed ? (
                      <FolderOpen size={13} style={{ color: 'var(--coral)', flexShrink: 0 }} />
                    ) : (
                      <Folder size={13} style={{ color: 'var(--ink-3)', flexShrink: 0 }} />
                    )}
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {pat.number}. {pat.title}
                    </span>
                  </span>
                  <span style={{ fontSize: '9.5px', fontWeight: 600, opacity: 0.75, flexShrink: 0 }}>
                    {solvedInGroup}/{allItems.length}
                  </span>
                </button>
                {!isCollapsed && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '3px', marginBottom: '0.45rem', marginLeft: '10px', paddingLeft: '8px', borderLeft: '1px solid var(--line)' }}>
                    {items.map((item) => {
                      const active = item.id === currentDsa.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectItem('dsa', item.id)}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '0.4rem 0.65rem',
                            borderRadius: 'var(--r-ctl)',
                            fontSize: '12.5px',
                            fontWeight: active ? 700 : 500,
                            background: active ? 'var(--coral-100)' : 'transparent',
                            color: active ? 'var(--coral-ink)' : 'var(--ink-2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.4rem',
                          }}
                        >
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {item.title}
                          </span>
                          {solvedIds.has(item.id) && (
                            <CheckCircle2 size={12} style={{ color: 'rgb(var(--done-stroke))', flexShrink: 0 }} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Progress Card (Matches byte-sized-algorithms.vercel.app sidebar footer) */}
        <div
          style={{
            padding: '10px 12px',
            borderTop: '1px solid var(--line)',
            background: 'var(--paper-raised)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-hex)' }}>Progress</span>
          <div style={{ flex: 1, height: '6px', borderRadius: '999px', background: 'var(--paper-sunk)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${Math.round((DSA_PROBLEMS.filter((p) => solvedIds.has(p.id)).length / DSA_PROBLEMS.length) * 100)}%`,
                height: '100%',
                background: 'var(--coral)',
              }}
            />
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 700, color: 'var(--ink-2)' }}>
            {DSA_PROBLEMS.filter((p) => solvedIds.has(p.id)).length} / {DSA_PROBLEMS.length}
          </span>
        </div>
      </aside>

      {/* RIGHT MAIN STAGE */}
      <div className="stage-main">
        {/* Single-Line Zero-Wrap Top Workspace Bar */}
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 25,
            height: '60px',
            padding: '0 1.25rem',
            borderBottom: '1px solid var(--line)',
            background: 'var(--page)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexShrink: 0,
          }}
        >
          {/* Left: Sidebar Toggle + Clean Single-Line Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '12.5px', minWidth: 0, whiteSpace: 'nowrap' }}>
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="nav-icon-btn"
                style={{ width: '28px', height: '28px' }}
                title="Open sidebar"
              >
                <PanelLeftOpen size={13} />
              </button>
            )}
            <button
              type="button"
              onClick={() => navigateToPath('/')}
              style={{ color: 'rgb(var(--mute))', display: 'inline-flex', alignItems: 'center' }}
              title="Back to Home (/)"
            >
              <Home size={13} />
            </button>
            <span style={{ color: 'rgb(var(--mute) / 0.5)' }}>/</span>
            <span style={{ color: 'rgb(var(--mute))' }}>DSA</span>
            <span style={{ color: 'rgb(var(--mute) / 0.5)' }}>/</span>
            <span style={{ fontWeight: 600, color: 'rgb(var(--ink))', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentGroupTitle}
            </span>
          </div>

          {/* Right: Studios Switcher + Direct Code + Practice Toggles + Search + Solved + Theme */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
            {/* Compact Studios Switcher Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setStudioMenuOpen((o) => !o)}
                className="nav-link"
                style={{
                  padding: '0.32rem 0.62rem',
                  fontSize: '12px',
                  borderColor: studioMenuOpen ? 'rgb(var(--ink) / 0.2)' : 'rgb(var(--ink) / 0.1)',
                  background: studioMenuOpen ? 'rgb(var(--surface))' : 'transparent',
                }}
              >
                <Code2 size={13} style={{ color: 'rgb(var(--accent))' }} />
                <span>Studios</span>
                <ChevronDown size={12} style={{ opacity: 0.7 }} />
              </button>

              {studioMenuOpen && (
                <>
                  <div
                    onClick={() => setStudioMenuOpen(false)}
                    style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                  />
                  <div
                    className="sketch-border"
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 6px)',
                      right: 0,
                      width: '215px',
                      padding: '0.4rem',
                      background: 'rgb(var(--paper))',
                      zIndex: 50,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setStudioMenuOpen(false);
                        navigateToPath('/');
                      }}
                      className="nav-link"
                      style={{ width: '100%', justifyContent: 'flex-start', padding: '0.48rem 0.65rem' }}
                    >
                      <Home size={13} /> <span>Home</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStudioMenuOpen(false);
                        navigateToPath('/roadmap');
                      }}
                      className="nav-link"
                      style={{ width: '100%', justifyContent: 'flex-start', padding: '0.48rem 0.65rem' }}
                    >
                      <Code2 size={13} style={{ color: 'rgb(var(--done-stroke))' }} /> <span>DSA &amp; Logic Roadmap</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStudioMenuOpen(false);
                        navigateToPath('/foundations');
                      }}
                      className="nav-link"
                      style={{ width: '100%', justifyContent: 'flex-start', padding: '0.48rem 0.65rem' }}
                    >
                      <Compass size={13} style={{ color: 'rgb(var(--done-stroke))' }} /> <span>Visual Foundations</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStudioMenuOpen(false);
                        navigateToPath(`/code/${currentDsa.id}`);
                      }}
                      className="nav-link"
                      style={{ width: '100%', justifyContent: 'flex-start', padding: '0.48rem 0.65rem' }}
                    >
                      <Terminal size={13} style={{ color: 'rgb(var(--accent2))' }} /> <span>Code Practice</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStudioMenuOpen(false);
                        navigateToPath('/aptitude');
                      }}
                      className="nav-link"
                      style={{ width: '100%', justifyContent: 'flex-start', padding: '0.48rem 0.65rem' }}
                    >
                      <Sparkles size={13} style={{ color: 'rgb(var(--accent))' }} /> <span>Aptitude</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStudioMenuOpen(false);
                        navigateToPath('/progress');
                      }}
                      className="nav-link"
                      style={{ width: '100%', justifyContent: 'flex-start', padding: '0.48rem 0.65rem' }}
                    >
                      <BarChart3 size={13} /> <span>Study Momentum</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateToPath(`/code/${currentDsa.id}`)}
              className="nav-link"
              style={{
                padding: '0.32rem 0.72rem',
                fontSize: '12px',
                borderColor: 'rgb(var(--accent2) / 0.3)',
                background: 'rgb(var(--read-bg))',
                color: 'rgb(var(--accent2))',
                fontWeight: 700,
              }}
              title="Open this problem in Fieldwork Code Practice (C++ / Java / Python)"
            >
              <Terminal size={13} />
              <span>Code</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMockInterviewActive((m) => !m);
                setPlaying(false);
              }}
              className="nav-link"
              style={{
                padding: '0.32rem 0.62rem',
                fontSize: '12px',
                color: mockInterviewActive ? 'rgb(var(--accent))' : undefined,
                fontWeight: mockInterviewActive ? 700 : undefined,
                background: mockInterviewActive ? 'rgb(var(--accent) / 0.12)' : undefined,
                borderColor: mockInterviewActive ? 'rgb(var(--accent) / 0.45)' : 'transparent',
              }}
              title="Mock Interview Mode: Timer + Hidden Narration + State & Pointer Shift Predictions"
            >
              <Sparkles size={13} style={{ color: 'rgb(var(--accent))' }} />
              <span>{mockInterviewActive ? 'Exit Mock' : 'Mock Interview'}</span>
            </button>

            <button
              type="button"
              onClick={toggleHideSolutions}
              className="nav-icon-btn"
              style={{
                width: '30px',
                height: '30px',
                color: hideSolutions ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
                borderColor: hideSolutions ? 'rgb(var(--accent) / 0.45)' : 'rgb(var(--ink) / 0.12)',
                background: hideSolutions ? 'rgb(var(--accent) / 0.1)' : 'transparent',
              }}
              title={hideSolutions ? 'Solutions hidden (click to show)' : 'Hide solutions for practice'}
              aria-label={hideSolutions ? 'Show solutions' : 'Hide solutions'}
            >
              {hideSolutions ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="nav-search-btn"
              style={{ minWidth: 'auto', padding: '0.28rem 0.6rem', fontSize: '11.5px', gap: '0.45rem' }}
              title="Search problems and patterns (Ctrl+K / ⌘K)"
            >
              <Search size={12} />
              <kbd style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => navigateToPath('/progress')}
              className="status-pill"
              style={{
                padding: '0.28rem 0.68rem',
                fontSize: '11.5px',
                cursor: 'pointer',
                background: 'rgb(var(--done-bg))',
                borderColor: 'rgb(var(--done-stroke) / 0.25)',
                color: 'rgb(var(--done-stroke))',
              }}
              title={`${solvedIds.size} challenges solved · View Study Momentum & review queue`}
            >
              <Flame size={12} style={{ color: 'rgb(var(--done-stroke))' }} />
              <span>{solvedIds.size}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="nav-icon-btn"
              style={{ width: '30px', height: '30px' }}
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={13} /> : <Sun size={13} />}
            </button>
          </div>
        </header>

        {/* Stage Content Container */}
        <div style={{ padding: '0.9rem 1.75rem 1.1rem', maxWidth: '1380px', width: '100%', margin: '0 auto', flex: 1 }}>
          {/* Header Section (Matches screenshot: Category tag, Title, Description, ASKED AT, Approach row on left; step 1/13 + Watch/Read pill on right) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '0.65rem',
            }}
          >
            <div style={{ maxWidth: '780px' }}>
              <div
                style={{
                  fontSize: '11.5px',
                  color: 'rgb(var(--mute))',
                  marginBottom: '0.2rem',
                  fontWeight: 500,
                }}
              >
                {activeKindLabel}
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-hand)',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {activeTitle}
              </h1>

              <p
                style={{
                  fontSize: '13.5px',
                  color: 'rgb(var(--mute))',
                  lineHeight: 1.55,
                  marginTop: '0.35rem',
                }}
              >
                {activeStatement}
              </p>

              {/* ASKED AT Row */}
              {activeCompanies.length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    marginTop: '0.65rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      letterSpacing: '0.08em',
                      color: 'rgb(var(--mute))',
                      marginRight: '0.2rem',
                    }}
                  >
                    ASKED AT
                  </span>
                  {activeCompanies.map((c) => (
                    <span
                      key={c}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '4px',
                        border: '1px solid rgb(var(--ink) / 0.14)',
                        color: 'rgb(var(--sketch))',
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {/* Approach Switcher + Step Dots Row (`1/2 The class diagram, structure ● • • • •`) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.65rem',
                  marginTop: '0.75rem',
                }}
              >
                {approaches.map((app, idx) => {
                  const isSelected = idx === safeApproachIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setApproachIdx(idx);
                        setStepIdx(0);
                        setPlaying(false);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '12.5px',
                        fontWeight: isSelected ? 700 : 500,
                        color: isSelected ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
                        padding: approaches.length > 1 ? '0.25rem 0.6rem' : '0',
                        borderRadius: '6px',
                        background:
                          approaches.length > 1 && isSelected ? 'rgb(var(--ink) / 0.08)' : 'transparent',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
                        {idx + 1}/{approaches.length}
                      </span>
                      <span>{app.label}</span>
                    </button>
                  );
                })}

                {/* Mini Step Dots */}
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginLeft: '0.25rem' }}>
                  {Array.from({ length: Math.min(totalSteps, 18) }).map((_, dotIdx) => {
                    const isCurrent = dotIdx === safeStepIdx;
                    return (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => {
                          setPlaying(false);
                          setStepIdx(dotIdx);
                        }}
                        style={{
                          width: isCurrent ? '7px' : '5px',
                          height: isCurrent ? '7px' : '5px',
                          borderRadius: '999px',
                          background: isCurrent ? 'rgb(var(--ink))' : 'rgb(var(--ink) / 0.22)',
                          transition: 'all 160ms ease',
                        }}
                        title={`Step ${dotIdx + 1}`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setCustomInputOpen(true)}
                  className="ui-chip"
                  style={{
                    padding: '0.22rem 0.55rem',
                    fontSize: '11px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: customApproach ? 'rgb(var(--accent))' : undefined,
                    borderColor: customApproach ? 'rgb(var(--accent) / 0.5)' : undefined,
                    background: customApproach ? 'rgb(var(--accent) / 0.1)' : undefined,
                  }}
                  title="Type custom array or string and step through the algorithm"
                >
                  <FlaskConical size={12} style={{ color: 'rgb(var(--accent))' }} />
                  <span>{customApproach ? 'Custom Test Case Active' : 'Custom Input'}</span>
                </button>
              </div>
            </div>

            {/* Top-Right Step Pill + Share Button + Watch/Read Segmented Pill */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div
                className="sketch-border-soft"
                style={{
                  padding: '0.28rem 0.65rem',
                  background: 'rgb(var(--surface))',
                  textAlign: 'center',
                  lineHeight: 1.15,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', color: 'rgb(var(--mute))' }}>
                  step
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700 }}>
                  {safeStepIdx + 1}/{totalSteps}
                </div>
              </div>

              {/* Share Step Link Button */}
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="sketch-border-soft"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.35rem 0.65rem',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: copiedShareLink ? 'rgb(var(--done-stroke) / 0.12)' : 'rgb(var(--surface))',
                  color: copiedShareLink ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
                  borderColor: copiedShareLink ? 'rgb(var(--done-stroke) / 0.4)' : 'rgb(var(--ink) / 0.12)',
                  transition: 'all 150ms ease',
                }}
                title="Copy shareable link with exact step, approach and mode"
              >
                {copiedShareLink ? (
                  <>
                    <CheckCircle2 size={13} style={{ color: 'rgb(var(--done-stroke))' }} />
                    <span>Link copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 size={13} />
                    <span>Share step</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {mockInterviewActive && (
                <React.Suspense fallback={null}>
                  <MockInterviewOverlay
                    active={mockInterviewActive}
                    onExit={() => setMockInterviewActive(false)}
                    currentStepIdx={safeStepIdx}
                    totalSteps={totalSteps}
                    currentStep={currentApproach.steps[safeStepIdx]}
                    nextStep={currentApproach.steps[safeStepIdx + 1]}
                    onAdvanceStep={() => setStepIdx((s) => Math.min(totalSteps - 1, s + 1))}
                    onLogSpacedRepetition={() => handleMarkSolved(activeItemId)}
                    problemTitle={activeTitle}
                  />
                </React.Suspense>
              )}

              {/* CENTER SPLIT: Diagram Canvas on Left + Code & STATE Box on Right */}
              <div className="stage-split">
                {/* LEFT: Visual Diagram Stage (Exact Algo Lab Isometric Grid Surface) */}
                <div
                  className="algo-stage-canvas"
                  style={{
                    minHeight: '360px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '1.25rem 1rem',
                  }}
                >
                  {dsaStep && (
                    <DsaVisualizer
                      renderMode={currentDsa.render ?? 'cells'}
                      step={dsaStep}
                      defaultInput={currentDsa.input}
                      highlightedVar={highlightedVar}
                    />
                  )}
                </div>

                {/* RIGHT: Code Panel + STATE Card (Stacked vertically just like screenshot) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <PracticePanel
                    itemId={activeItemId}
                    approachLabel={currentApproach.label}
                    complexityBadge={complexityBadge}
                    codeLines={currentCodeLines}
                    activeLine={currentCodeLine}
                    rubric={activeRubric}
                    hideSolutionsGlobal={hideSolutions}
                    isSolved={solvedIds.has(activeItemId)}
                    onMarkSolved={handleMarkSolved}
                    highlightedVar={highlightedVar}
                  />

                  {/* STATE Card below Code Panel - Interactive click-to-trace variable inspections */}
                  <div
                    className="sketch-border"
                    style={{
                      background: 'rgb(var(--surface))',
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10.5px',
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: 'rgb(var(--mute))',
                          }}
                        >
                          STATE
                        </span>
                        {highlightedVar && (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '10px',
                              padding: '1px 6px',
                              borderRadius: '4px',
                              background: 'rgb(var(--accent) / 0.15)',
                              color: 'rgb(var(--accent))',
                              fontWeight: 700,
                            }}
                          >
                            Tracing: {highlightedVar}
                          </span>
                        )}
                      </div>
                      {highlightedVar ? (
                        <button
                          type="button"
                          onClick={() => setHighlightedVar(null)}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            color: 'rgb(var(--mute))',
                            textDecoration: 'underline',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '2px 4px',
                          }}
                          title="Clear active variable trace"
                        >
                          Clear trace
                        </button>
                      ) : (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            color: 'rgb(var(--mute) / 0.7)',
                          }}
                        >
                          click variable to trace
                        </span>
                      )}
                    </div>

                    {currentVars && currentVars.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        {currentVars.map(([k, v], i) => {
                          const isTraceActive = highlightedVar === k;
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setHighlightedVar(isTraceActive ? null : k)}
                              style={{
                                display: 'flex',
                                alignItems: 'baseline',
                                justifyContent: 'space-between',
                                gap: '0.75rem',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '12px',
                                background: isTraceActive
                                  ? 'rgb(var(--accent) / 0.14)'
                                  : 'rgb(var(--ink) / 0.02)',
                                border: isTraceActive
                                  ? '1px solid rgb(var(--accent))'
                                  : '1px solid transparent',
                                borderRadius: '4px',
                                padding: '3px 6px',
                                cursor: 'pointer',
                                textAlign: 'left',
                                transition: 'all 0.12s ease',
                              }}
                              title={
                                isTraceActive
                                  ? `Click to stop tracing "${k}"`
                                  : `Click to highlight "${k}" on canvas and code simultaneously`
                              }
                            >
                              <span
                                style={{
                                  color: isTraceActive ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                                  fontWeight: isTraceActive ? 700 : 500,
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                }}
                              >
                                {isTraceActive && (
                                  <span
                                    style={{
                                      width: '6px',
                                      height: '6px',
                                      borderRadius: '50%',
                                      background: 'rgb(var(--accent))',
                                      display: 'inline-block',
                                    }}
                                  />
                                )}
                                {k}
                              </span>
                              <span
                                style={{
                                  color: isTraceActive ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                                  fontWeight: 600,
                                  textAlign: 'right',
                                }}
                              >
                                {String(v)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
                        —
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* BOTTOM FULL-WIDTH NARRATION BAR (with ✦ sparkle icon) */}
              <div
                className="sketch-border"
                style={{
                  background: 'rgb(var(--surface))',
                  padding: '0.9rem 1.15rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <Sparkles size={16} style={{ color: 'rgb(var(--accent))', flexShrink: 0 }} />
                <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'rgb(var(--ink))' }}>
                  {mockInterviewActive && safeStepIdx < totalSteps - 1
                    ? '✦ Narration hidden in Mock Interview Mode — Predict the next state and pointer transition above.'
                    : currentNarration}
                </p>
              </div>

              {/* BOTTOM FULL-WIDTH PLAYBACK SCRUBBER BAR */}
              <PlaybackBar
                currentIndex={safeStepIdx}
                totalSteps={totalSteps}
                playing={playing}
                speed={speed}
                onTogglePlay={() => setPlaying((p) => !p)}
                onReset={() => {
                  setPlaying(false);
                  setStepIdx(0);
                }}
                onPrev={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.max(0, s - 1));
                }}
                onNext={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.min(totalSteps - 1, s + 1));
                }}
                onScrub={(idx) => {
                  setPlaying(false);
                  setStepIdx(idx);
                }}
                onChangeSpeed={setSpeed}
              />

              {/* Compact Prev / Next Lesson Footer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.25rem',
                }}
              >
                <button
                  type="button"
                  disabled={currentItemIndex <= 0}
                  onClick={() => {
                    if (currentItemIndex > 0) {
                      selectItem('dsa', flatTrackList[currentItemIndex - 1].id);
                    }
                  }}
                  className="ui-chip"
                  style={{
                    padding: '0.35rem 0.7rem',
                    opacity: currentItemIndex <= 0 ? 0.35 : 1,
                  }}
                >
                  <ChevronLeft size={13} />
                  {currentItemIndex > 0 ? flatTrackList[currentItemIndex - 1].title : 'Start of Track'}
                </button>

                <button
                  type="button"
                  disabled={currentItemIndex >= flatTrackList.length - 1}
                  onClick={() => {
                    if (currentItemIndex < flatTrackList.length - 1) {
                      selectItem('dsa', flatTrackList[currentItemIndex + 1].id);
                    }
                  }}
                  className="ui-chip"
                  style={{
                    padding: '0.35rem 0.7rem',
                    opacity: currentItemIndex >= flatTrackList.length - 1 ? 0.35 : 1,
                  }}
                >
                  {currentItemIndex < flatTrackList.length - 1
                    ? flatTrackList[currentItemIndex + 1].title
                    : 'End of Track'}
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
        </div>
      </div>

      {/* Global ⌘K Command Palette, Custom Input Modal, & PWA Offline/Install Banner (Lazy loaded on demand) */}
      <React.Suspense fallback={null}>
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
            onNavigate={navigateToPath}
          />
        )}
        {customInputOpen && (
          <CustomInputModal
            open={customInputOpen}
            onClose={() => setCustomInputOpen(false)}
            problemId={currentDsa.id}
            patternId={currentDsa.patternId}
            onApplyCustomApproach={(app) => {
              setCustomApproach(app);
              setApproachIdx(0);
              setStepIdx(0);
            }}
            onResetDefault={() => {
              setCustomApproach(null);
              setApproachIdx(0);
              setStepIdx(0);
            }}
            isCustomActive={Boolean(customApproach)}
          />
        )}
        <PwaBanner />
      </React.Suspense>
    </div>
  );
};
