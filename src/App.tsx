import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Code2,
  Cpu,
  Eye,
  EyeOff,
  Flame,
  FlaskConical,
  Home,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Share2,
  Sparkles,
  Sun,
} from 'lucide-react';
import { FOUNDATIONS_PROBLEMS, FOUNDATIONS_TOPICS } from './data/foundationsProblems';
import { DSA_PATTERNS, DSA_PROBLEMS } from './data/dsaProblems';
import { SYSTEM_DESIGN_LESSONS, SYSTEM_DESIGN_MODULES } from './data/systemDesignLessons';
import { DsaApproach, TrackKind } from './types/curriculum';
import { DsaVisualizer } from './components/visualizers/DsaVisualizer';
import { SystemDesignVisualizer } from './components/visualizers/SystemDesignVisualizer';
import { PracticePanel } from './components/stage/PracticePanel';
import { PlaybackBar } from './components/stage/PlaybackBar';
import { LandingView } from './components/stage/LandingView';
import { MarkdownRenderer } from './components/stage/MarkdownRenderer';

// Code-split heavy views into lazy chunks so initial load remains ultra-fast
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

type PageRoute = 'landing' | 'foundations' | 'dsa' | 'system-design' | 'design-system' | 'aptitude' | 'progress';

interface QueryParams {
  step?: number;
  approach?: number;
  mode?: 'watch' | 'read';
}

function parseQueryParams(search: string): QueryParams {
  const params = new URLSearchParams(search);
  const stepVal = params.get('step');
  const approachVal = params.get('approach');
  const modeVal = params.get('mode');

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

  const mode = modeVal === 'read' || modeVal === 'watch' ? modeVal : undefined;
  return { step, approach, mode };
}

function parseLocationPath(pathname: string): {
  route: PageRoute;
  foundationsId?: string;
  dsaId?: string;
  sdId?: string;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/progress') {
    return { route: 'progress' };
  }
  if (clean === '/design-system') {
    return { route: 'design-system' };
  }
  if (clean === '/aptitude' || clean.startsWith('/aptitude/')) {
    return { route: 'aptitude' };
  }
  if (clean === '/foundations' || clean.startsWith('/foundations/')) {
    const slug = clean.slice('/foundations/'.length);
    const match = slug ? FOUNDATIONS_PROBLEMS.find((p) => p.id === slug) : undefined;
    return { route: 'foundations', foundationsId: match?.id };
  }
  if (clean === '/dsa' || clean.startsWith('/dsa/')) {
    const slug = clean.slice('/dsa/'.length);
    const match = slug ? DSA_PROBLEMS.find((p) => p.id === slug) : undefined;
    return { route: 'dsa', dsaId: match?.id };
  }
  if (
    clean === '/system-design' ||
    clean.startsWith('/system-design/') ||
    clean === '/lld' ||
    clean.startsWith('/lld/')
  ) {
    const parts = clean.split('/').filter(Boolean);
    const slug = parts.length >= 2 ? parts[parts.length - 1] : undefined;
    const match = slug ? SYSTEM_DESIGN_LESSONS.find((l) => l.id === slug) : undefined;
    return { route: 'system-design', sdId: match?.id };
  }
  return { route: 'landing' };
}

export const App: React.FC = () => {
  const initialParsed = useMemo(() => parseLocationPath(window.location.pathname), []);
  const initialQuery = useMemo(() => parseQueryParams(window.location.search), []);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('dpc:theme') as 'light' | 'dark') || 'dark';
  });
  const [viewMode, setViewMode] = useState<PageRoute>(initialParsed.route);
  const [track, setTrack] = useState<TrackKind>(
    initialParsed.route === 'foundations'
      ? 'foundations'
      : initialParsed.route === 'dsa'
        ? 'dsa'
        : 'system-design'
  );
  const [selectedFoundationsId, setSelectedFoundationsId] = useState<string>(
    initialParsed.foundationsId ?? FOUNDATIONS_PROBLEMS[0].id
  );
  const [selectedDsaId, setSelectedDsaId] = useState<string>(
    initialParsed.dsaId ?? DSA_PROBLEMS[0].id
  );
  const [selectedSdId, setSelectedSdId] = useState<string>(
    initialParsed.sdId ?? SYSTEM_DESIGN_LESSONS[0].id
  );

  const [approachIdx, setApproachIdx] = useState(initialQuery.approach ?? 0);
  const [stepIdx, setStepIdx] = useState(initialQuery.step ?? 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const [sdMode, setSdMode] = useState<'watch' | 'read'>(initialQuery.mode ?? 'watch');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [highlightedVar, setHighlightedVar] = useState<string | null>(null);
  const [customInputOpen, setCustomInputOpen] = useState(false);
  const [customApproach, setCustomApproach] = useState<DsaApproach | null>(null);
  const [mockInterviewActive, setMockInterviewActive] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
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
    localStorage.setItem('dpc:theme', theme);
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

  // Current active item
  const currentFoundations = useMemo(
    () => FOUNDATIONS_PROBLEMS.find((p) => p.id === selectedFoundationsId) ?? FOUNDATIONS_PROBLEMS[0],
    [selectedFoundationsId]
  );
  const currentDsa = useMemo(
    () => DSA_PROBLEMS.find((p) => p.id === selectedDsaId) ?? DSA_PROBLEMS[0],
    [selectedDsaId]
  );
  const currentSd = useMemo(
    () => SYSTEM_DESIGN_LESSONS.find((l) => l.id === selectedSdId) ?? SYSTEM_DESIGN_LESSONS[0],
    [selectedSdId]
  );

  const isVisualCodeTrack = track === 'foundations' || track === 'dsa';
  const currentCodeProblem = track === 'foundations' ? currentFoundations : currentDsa;

  const approaches = useMemo(() => {
    if (track === 'foundations') {
      return currentFoundations.approaches;
    }
    if (track === 'dsa') {
      return customApproach ? [customApproach, ...currentDsa.approaches] : currentDsa.approaches;
    }
    return currentSd.approaches;
  }, [track, customApproach, currentFoundations.approaches, currentDsa.approaches, currentSd.approaches]);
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
    if (parsed.route === 'foundations') {
      setTrack('foundations');
      if (parsed.foundationsId) setSelectedFoundationsId(parsed.foundationsId);
    } else if (parsed.route === 'dsa') {
      setTrack('dsa');
      if (parsed.dsaId) setSelectedDsaId(parsed.dsaId);
    } else if (parsed.route === 'system-design') {
      setTrack('system-design');
      if (parsed.sdId) setSelectedSdId(parsed.sdId);
    }
    setApproachIdx(q.approach ?? 0);
    setStepIdx(q.step ?? 0);
    setSdMode(q.mode ?? 'watch');
    setPlaying(false);
  };

  const selectItem = (targetTrack: TrackKind, id: string, targetStep = 0, targetApproach = 0) => {
    setTrack(targetTrack);
    const nextPath =
      targetTrack === 'foundations'
        ? `/foundations/${id}`
        : targetTrack === 'dsa'
          ? `/dsa/${id}`
          : `/system-design/${id}`;
    const nextSearch = `?step=${targetStep + 1}${targetApproach > 0 ? `&approach=${targetApproach + 1}` : ''}`;
    const fullUrl = `${nextPath}${nextSearch}`;
    if (`${window.location.pathname}${window.location.search}` !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }
    if (targetTrack === 'foundations') {
      setSelectedFoundationsId(id);
      setViewMode('foundations');
    } else if (targetTrack === 'dsa') {
      setSelectedDsaId(id);
      setViewMode('dsa');
    } else {
      setSelectedSdId(id);
      setViewMode('system-design');
    }
    setApproachIdx(targetApproach);
    setStepIdx(targetStep);
    setPlaying(false);
    setSdMode('watch');
  };

  // Sync browser Back / Forward buttons (popstate)
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocationPath(window.location.pathname);
      const q = parseQueryParams(window.location.search);
      setViewMode(parsed.route);
      if (parsed.route === 'foundations') {
        setTrack('foundations');
        if (parsed.foundationsId) setSelectedFoundationsId(parsed.foundationsId);
      } else if (parsed.route === 'dsa') {
        setTrack('dsa');
        if (parsed.dsaId) setSelectedDsaId(parsed.dsaId);
      } else if (parsed.route === 'system-design') {
        setTrack('system-design');
        if (parsed.sdId) setSelectedSdId(parsed.sdId);
      }
      setApproachIdx(q.approach ?? 0);
      setStepIdx(q.step ?? 0);
      setSdMode(q.mode ?? 'watch');
      setPlaying(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Synchronize active step, approach, and mode to URL query parameters in real time
  useEffect(() => {
    if (viewMode !== 'foundations' && viewMode !== 'dsa' && viewMode !== 'system-design') return;

    const currentPath = window.location.pathname;
    const params = new URLSearchParams();

    // 1-based index for clean, human-readable URLs: ?step=1, ?step=2...
    params.set('step', String(safeStepIdx + 1));
    if (safeApproachIdx > 0) {
      params.set('approach', String(safeApproachIdx + 1));
    }
    if (track === 'system-design' && sdMode === 'read') {
      params.set('mode', 'read');
    }

    const newSearch = `?${params.toString()}`;
    const newUrl = `${currentPath}${newSearch}`;

    if (`${window.location.pathname}${window.location.search}` !== newUrl) {
      window.history.replaceState({}, '', newUrl);
    }
  }, [viewMode, safeStepIdx, safeApproachIdx, sdMode, track, selectedFoundationsId, selectedDsaId, selectedSdId]);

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

  // Clear variable trace highlight, custom test case, and mock interview when switching problem or module
  useEffect(() => {
    setHighlightedVar(null);
    setCustomApproach(null);
    setMockInterviewActive(false);
  }, [selectedFoundationsId, selectedDsaId, selectedSdId]);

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
      if (viewMode !== 'foundations' && viewMode !== 'dsa' && viewMode !== 'system-design') return;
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
            Loading Aptitude Studio...
          </div>
        }
      >
        <AptitudeView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onNavigateHome={() => navigateToPath('/')}
          onNavigateFoundations={() => navigateToPath('/foundations')}
          onNavigateDSA={() => navigateToPath('/dsa')}
          onNavigateSystemDesign={() => navigateToPath('/system-design')}
          onNavigateDesignSystem={() => navigateToPath('/design-system')}
        />
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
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
            Loading Progress Dashboard...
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
            />
          )}
          <PwaBanner />
        </React.Suspense>
      </>
    );
  }

  const activeItemId = isVisualCodeTrack ? currentCodeProblem.id : currentSd.id;
  const activeTitle = isVisualCodeTrack ? currentCodeProblem.title : currentSd.title;
  const activeStatement = isVisualCodeTrack ? currentCodeProblem.statement : currentSd.statement;
  const activeCompanies = (isVisualCodeTrack ? currentCodeProblem.companies : currentSd.companies) ?? [];
  const activeDifficulty =
    (isVisualCodeTrack
      ? currentCodeProblem.leetcode?.difficulty ?? currentCodeProblem.difficulty
      : currentSd.difficulty) ?? 'Medium';
  const activeKindLabel = isVisualCodeTrack
    ? `${currentCodeProblem.kind === 'concept' ? 'Concept' : 'Problem'} · ${activeDifficulty}`
    : `${currentSd.kind === 'concept' ? 'Concept' : currentSd.kind === 'pattern' ? 'Pattern' : 'Case Study'} · ${activeDifficulty}`;

  const currentGroupTitle =
    track === 'foundations'
      ? FOUNDATIONS_TOPICS.find((t) => t.id === currentFoundations.patternId)?.title ?? 'Foundations Visual'
      : track === 'dsa'
        ? DSA_PATTERNS.find((p) => p.id === currentDsa.patternId)?.title ?? 'DSA Visual'
        : SYSTEM_DESIGN_MODULES.find((m) => m.id === (currentSd.moduleId ?? currentSd.patternId))?.title ?? 'LLD Visual';

  const defaultRubric = {
    prompt: `Write the core pseudocode or design contract for "${activeTitle}".`,
    starterHint: '// Write your logic here...',
    requiredGroups: [{ concept: 'Core logic', keywords: ['(', '='], missingHint: 'Write a complete block.' }],
  };
  const activeRubric = (isVisualCodeTrack ? currentCodeProblem.rubric : currentSd.rubric) ?? defaultRubric;

  const dsaStep = isVisualCodeTrack ? (currentApproach as DsaApproach).steps[safeStepIdx] : null;
  const sdStep = track === 'system-design' ? currentSd.approaches[safeApproachIdx].steps[safeStepIdx] : null;

  const currentNarration = dsaStep ? dsaStep.narration : sdStep?.narration ?? '';
  const currentVars = dsaStep ? dsaStep.vars : sdStep?.vars ?? [];
  const currentCodeLines = isVisualCodeTrack
    ? (currentApproach as DsaApproach).pseudocode
    : currentSd.approaches[safeApproachIdx].code;
  const currentCodeLine = (dsaStep ? dsaStep.codeLine : sdStep?.codeLine) ?? 1;
  const complexityBadge = isVisualCodeTrack
    ? `${(currentApproach as DsaApproach).complexity.time} · ${(currentApproach as DsaApproach).complexity.space}`
    : currentSd.approaches[safeApproachIdx].badge;

  const flatTrackList =
    track === 'foundations'
      ? FOUNDATIONS_PROBLEMS
      : track === 'dsa'
        ? DSA_PROBLEMS
        : SYSTEM_DESIGN_LESSONS;
  const currentItemIndex = flatTrackList.findIndex((i) => i.id === activeItemId);

  return (
    <div className="app-shell">
      {/* LEFT CURRICULUM SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        {/* Top Brand Row */}
        <div
          style={{
            padding: '0.75rem 0.9rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            type="button"
            onClick={() => navigateToPath('/')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}
          >
            <span
              style={{
                fontFamily: 'var(--font-hand)',
                fontWeight: 800,
                fontSize: '14.5px',
                color: 'rgb(var(--accent))',
              }}
            >
              Don&apos;t Paper
            </span>
            <span style={{ fontFamily: 'var(--font-hand)', fontWeight: 700, fontSize: '14.5px' }}>
              Visual
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            title="Collapse sidebar"
            style={{ color: 'rgb(var(--mute))', padding: '4px' }}
          >
            <PanelLeftClose size={15} />
          </button>
        </div>

        {/* Track Switcher Box */}
        <div style={{ padding: '0 0.75rem 0.75rem', borderBottom: '1px solid rgb(var(--ink) / 0.08)' }}>
          <div
            className="sketch-border-soft"
            style={{
              padding: '0.5rem 0.65rem',
              background: 'rgb(var(--paper))',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              {track === 'foundations' ? (
                <BookOpen size={15} style={{ color: 'rgb(var(--done-stroke))' }} />
              ) : track === 'dsa' ? (
                <Code2 size={15} style={{ color: 'rgb(var(--accent))' }} />
              ) : (
                <Cpu size={15} style={{ color: 'rgb(var(--accent2))' }} />
              )}
              <div>
                <div style={{ fontSize: '9.5px', color: 'rgb(var(--mute))', textTransform: 'uppercase' }}>
                  Track
                </div>
                <div style={{ fontSize: '12.5px', fontWeight: 700 }}>
                  {track === 'foundations'
                    ? 'Foundations Visual'
                    : track === 'dsa'
                      ? 'DSA Visual'
                      : 'LLD & HLD Visual'}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' }}>
              <button
                type="button"
                onClick={() => selectItem('foundations', selectedFoundationsId)}
                className="ui-chip"
                style={{
                  justifyContent: 'center',
                  padding: '3px 6px',
                  fontSize: '10px',
                  borderColor: track === 'foundations' ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.1)',
                  background: track === 'foundations' ? 'rgb(var(--done-stroke) / 0.12)' : 'transparent',
                  color: track === 'foundations' ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
                  fontWeight: track === 'foundations' ? 700 : 500,
                }}
              >
                Found.
              </button>
              <button
                type="button"
                onClick={() => selectItem('dsa', selectedDsaId)}
                className="ui-chip"
                style={{
                  justifyContent: 'center',
                  padding: '3px 6px',
                  fontSize: '10px',
                  borderColor: track === 'dsa' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.1)',
                  background: track === 'dsa' ? 'rgb(var(--accent) / 0.12)' : 'transparent',
                  color: track === 'dsa' ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                  fontWeight: track === 'dsa' ? 700 : 500,
                }}
              >
                DSA
              </button>
              <button
                type="button"
                onClick={() => selectItem('system-design', selectedSdId)}
                className="ui-chip"
                style={{
                  justifyContent: 'center',
                  padding: '3px 6px',
                  fontSize: '10px',
                  borderColor: track === 'system-design' ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.1)',
                  background: track === 'system-design' ? 'rgb(var(--accent2) / 0.12)' : 'transparent',
                  color: track === 'system-design' ? 'rgb(var(--accent2))' : 'rgb(var(--mute))',
                  fontWeight: track === 'system-design' ? 700 : 500,
                }}
              >
                LLD
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Section Tree */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.65rem 0.6rem' }}>
          {track === 'foundations'
            ? FOUNDATIONS_TOPICS.map((topic) => {
                const items = FOUNDATIONS_PROBLEMS.filter((p) => p.patternId === topic.id);
                const isCollapsed = Boolean(collapsedGroups[topic.id]);
                return (
                  <div key={topic.id} style={{ marginBottom: '0.85rem' }}>
                    <button
                      type="button"
                      onClick={() => toggleSidebarGroup(topic.id)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'rgb(var(--mute))',
                        padding: '0.25rem 0.35rem',
                        marginBottom: '0.2rem',
                      }}
                    >
                      <ChevronDown
                        size={11}
                        style={{
                          transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
                          transition: 'transform 160ms ease',
                        }}
                      />
                      <span>{topic.title}</span>
                    </button>
                    {!isCollapsed && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {items.map((item) => {
                          const active = item.id === currentFoundations.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectItem('foundations', item.id)}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                padding: '0.42rem 0.65rem',
                                borderRadius: '6px',
                                fontSize: '12.5px',
                                fontWeight: active ? 600 : 400,
                                background: active ? 'rgb(var(--ink) / 0.08)' : 'transparent',
                                color: active ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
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
              })
            : track === 'dsa'
            ? DSA_PATTERNS.map((pat) => {
                const items = DSA_PROBLEMS.filter((p) => p.patternId === pat.id);
                const isCollapsed = Boolean(collapsedGroups[pat.id]);
                return (
                  <div key={pat.id} style={{ marginBottom: '0.85rem' }}>
                    <button
                      type="button"
                      onClick={() => toggleSidebarGroup(pat.id)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'rgb(var(--mute))',
                        padding: '0.25rem 0.35rem',
                        marginBottom: '0.2rem',
                      }}
                    >
                      <ChevronDown
                        size={11}
                        style={{
                          transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
                          transition: 'transform 160ms ease',
                        }}
                      />
                      <span>{pat.title}</span>
                    </button>
                    {!isCollapsed && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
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
                                padding: '0.42rem 0.65rem',
                                borderRadius: '6px',
                                fontSize: '12.5px',
                                fontWeight: active ? 600 : 400,
                                background: active ? 'rgb(var(--ink) / 0.08)' : 'transparent',
                                color: active ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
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
              })
            : SYSTEM_DESIGN_MODULES.map((mod) => {
                const items = SYSTEM_DESIGN_LESSONS.filter((l) => (l.moduleId ?? l.patternId) === mod.id);
                const isCollapsed = Boolean(collapsedGroups[mod.id]);
                return (
                  <div key={mod.id} style={{ marginBottom: '0.85rem' }}>
                    <button
                      type="button"
                      onClick={() => toggleSidebarGroup(mod.id)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'rgb(var(--mute))',
                        padding: '0.25rem 0.35rem',
                        marginBottom: '0.2rem',
                      }}
                    >
                      <ChevronDown
                        size={11}
                        style={{
                          transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
                          transition: 'transform 160ms ease',
                        }}
                      />
                      <span>{mod.title}</span>
                    </button>
                    {!isCollapsed && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {items.map((item) => {
                          const active = item.id === currentSd.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectItem('system-design', item.id)}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                padding: '0.42rem 0.65rem',
                                borderRadius: '6px',
                                fontSize: '12.5px',
                                fontWeight: active ? 600 : 400,
                                background: active ? 'rgb(var(--ink) / 0.08)' : 'transparent',
                                color: active ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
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
      </aside>

      {/* RIGHT MAIN STAGE */}
      <div className="stage-main">
        {/* Top Breadcrumb Bar (Matches "LLD Visual › Getting started" + right utility bar) */}
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 20,
            padding: '0.55rem 1.5rem',
            borderBottom: '1px solid rgb(var(--ink) / 0.08)',
            background: 'rgb(var(--paper) / 0.92)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '12.5px' }}>
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="ui-chip"
                title="Open sidebar"
              >
                <PanelLeftOpen size={13} />
              </button>
            )}
            <button
              type="button"
              onClick={() => navigateToPath('/')}
              style={{ color: 'rgb(var(--mute))', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              title="Back to Home (/)"
            >
              <Home size={13} />
            </button>
            <span style={{ color: 'rgb(var(--mute))' }}>
              {track === 'foundations' ? '/foundations' : track === 'dsa' ? '/dsa' : '/system-design'}
            </span>
            <span style={{ color: 'rgb(var(--mute) / 0.5)' }}>›</span>
            <span style={{ fontWeight: 600, color: 'rgb(var(--ink))' }}>{currentGroupTitle}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            {track !== 'foundations' && (
              <button
                type="button"
                onClick={() => navigateToPath('/foundations')}
                className="nav-link"
                style={{ padding: '0.25rem 0.6rem', fontSize: '12px' }}
              >
                <BookOpen size={13} style={{ color: 'rgb(var(--done-stroke))' }} />
                <span>Foundations</span>
              </button>
            )}
            {track !== 'dsa' && (
              <button
                type="button"
                onClick={() => navigateToPath('/dsa')}
                className="nav-link"
                style={{ padding: '0.25rem 0.6rem', fontSize: '12px' }}
              >
                <Code2 size={13} style={{ color: 'rgb(var(--accent))' }} />
                <span>DSA Stages</span>
              </button>
            )}
            {track !== 'system-design' && (
              <button
                type="button"
                onClick={() => navigateToPath('/system-design')}
                className="nav-link"
                style={{ padding: '0.25rem 0.6rem', fontSize: '12px' }}
              >
                <Cpu size={13} style={{ color: 'rgb(var(--accent2))' }} />
                <span>System Design</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => navigateToPath('/aptitude')}
              className="nav-link"
              style={{ padding: '0.25rem 0.6rem', fontSize: '12px' }}
            >
              <Sparkles size={13} style={{ color: 'rgb(var(--accent))' }} />
              <span>Aptitude</span>
            </button>

            <button
              type="button"
              onClick={() => navigateToPath('/progress')}
              className="nav-link"
              style={{ padding: '0.25rem 0.6rem', fontSize: '12px' }}
              title="Track problem completion, playlists, and spaced repetition"
            >
              <BarChart3 size={13} style={{ color: 'rgb(var(--accent))' }} />
              <span>Progress</span>
            </button>

            {track === 'dsa' && (
              <button
                type="button"
                onClick={() => {
                  setMockInterviewActive((m) => !m);
                  setPlaying(false);
                }}
                className="nav-link"
                style={{
                  padding: '0.25rem 0.6rem',
                  fontSize: '12px',
                  color: mockInterviewActive ? 'rgb(var(--accent))' : undefined,
                  fontWeight: mockInterviewActive ? 700 : undefined,
                  background: mockInterviewActive ? 'rgb(var(--accent) / 0.12)' : undefined,
                  borderColor: mockInterviewActive ? 'rgb(var(--accent) / 0.45)' : undefined,
                }}
                title="Mock Interview Mode: Timer + Hidden Narration + State & Pointer Shift Predictions"
              >
                <Sparkles size={13} style={{ color: 'rgb(var(--accent))' }} />
                <span>{mockInterviewActive ? 'Exit Interview' : 'Mock Interview'}</span>
              </button>
            )}

            <div style={{ width: '1px', height: '16px', background: 'rgb(var(--ink) / 0.1)', margin: '0 2px' }} />

            <button
              type="button"
              onClick={toggleHideSolutions}
              className="nav-link"
              style={{
                padding: '0.25rem 0.55rem',
                fontSize: '12px',
                color: hideSolutions ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
              }}
              title={hideSolutions ? 'Show solutions' : 'Hide solutions for practice'}
            >
              {hideSolutions ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{hideSolutions ? 'Solutions hidden' : 'Hide solutions'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="nav-search-btn"
              style={{ minWidth: 'auto', padding: '0.25rem 0.55rem', fontSize: '11.5px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Search size={12} />
                <span>Search</span>
              </div>
              <kbd style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))' }}>⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="nav-icon-btn"
              style={{ width: '28px', height: '28px' }}
              title="Toggle theme"
            >
              {theme === 'light' ? <Moon size={13} /> : <Sun size={13} />}
            </button>

            <button
              type="button"
              onClick={() => navigateToPath('/progress')}
              className="status-pill"
              style={{
                padding: '0.2rem 0.55rem',
                fontSize: '11px',
                cursor: 'pointer',
                background: 'transparent',
                border: '1px solid rgb(var(--ink) / 0.1)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
              title={`${solvedIds.size} challenges solved · View progress & review queue`}
            >
              <Flame size={12} style={{ color: 'rgb(var(--accent))' }} /> {solvedIds.size}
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

                {track === 'dsa' && (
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
                )}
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

              {track === 'system-design' && (
                <div
                  className="sketch-border-soft"
                  style={{
                    display: 'inline-flex',
                    padding: '3px',
                    background: 'rgb(var(--surface))',
                    borderRadius: '8px',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setSdMode('watch')}
                    style={{
                      padding: '0.32rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: 700,
                      background: sdMode === 'watch' ? 'rgb(var(--ink))' : 'transparent',
                      color: sdMode === 'watch' ? 'rgb(var(--paper))' : 'rgb(var(--mute))',
                    }}
                  >
                    Watch
                  </button>
                  <button
                    type="button"
                    onClick={() => setSdMode('read')}
                    style={{
                      padding: '0.32rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: 700,
                      background: sdMode === 'read' ? 'rgb(var(--ink))' : 'transparent',
                      color: sdMode === 'read' ? 'rgb(var(--paper))' : 'rgb(var(--mute))',
                    }}
                  >
                    Read
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Read Mode (Markdown Architecture Theory) vs Watch Mode (Interactive Stage) */}
          {track === 'system-design' && sdMode === 'read' ? (
            <div
              className="sketch-border"
              style={{
                background: 'rgb(var(--surface))',
                padding: '1.75rem',
                maxWidth: '880px',
                lineHeight: 1.75,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'rgb(var(--accent))',
                  fontWeight: 700,
                  marginBottom: '0.75rem',
                }}
              >
                SYSTEM DESIGN ARCHITECTURE NOTES · {currentSd.title.toUpperCase()}
              </div>
              <MarkdownRenderer markdown={currentSd.theory ?? currentSd.theoryMarkdown ?? ''} />
            </div>
          ) : (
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
                {/* LEFT: Visual Diagram Stage */}
                <div
                  style={{
                    minHeight: '350px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '0.5rem 0.25rem',
                  }}
                >
                  {isVisualCodeTrack && dsaStep && (
                    <DsaVisualizer
                      renderMode={currentCodeProblem.render ?? 'cells'}
                      step={dsaStep}
                      defaultInput={currentCodeProblem.input}
                      highlightedVar={highlightedVar}
                    />
                  )}
                  {track === 'system-design' && sdStep && (
                    <SystemDesignVisualizer step={sdStep} highlightedVar={highlightedVar} />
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
                      selectItem(track, flatTrackList[currentItemIndex - 1].id);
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
                      selectItem(track, flatTrackList[currentItemIndex + 1].id);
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
          )}
        </div>
      </div>

      {/* Global ⌘K Command Palette, Custom Input Modal, & PWA Offline/Install Banner (Lazy loaded on demand) */}
      <React.Suspense fallback={null}>
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelect={selectItem}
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
