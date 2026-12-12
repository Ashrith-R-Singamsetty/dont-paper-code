import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BarChart2,
  Blocks,
  Box,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cog,
  Compass,
  Copy,
  Cpu,
  Eye,
  GitBranch,
  GitFork,
  KeyRound,
  Layers,
  LayoutGrid,
  Link2,
  Lock,
  LucideIcon,
  Moon,
  Network,
  Repeat,
  Rocket,
  ShieldAlert,
  Sparkles,
  Sun,
  Terminal,
  TrendingUp,
  Type,
  XCircle,
} from 'lucide-react';
import {
  FOUNDATION_CHAPTER_ALIASES,
  FOUNDATION_CHAPTERS,
  FOUNDATION_UNITS,
  FoundationIconName,
} from './foundationsCatalog';
import { VariablesPlayground } from './playgrounds/VariablesPlayground';
import { OperatorsPlayground } from './playgrounds/OperatorsPlayground';
import { ConditionalsPlayground } from './playgrounds/ConditionalsPlayground';
import { LoopsPlayground } from './playgrounds/LoopsPlayground';
import { FunctionsPlayground } from './playgrounds/FunctionsPlayground';
import { ErrorHandlingPlayground } from './playgrounds/ErrorHandlingPlayground';
import { ArraysPlayground } from './playgrounds/ArraysPlayground';
import { StringsPlayground } from './playgrounds/StringsPlayground';
import { LinkedListsPlayground } from './playgrounds/LinkedListsPlayground';
import { StacksPlayground } from './playgrounds/StacksPlayground';
import { QueuesPlayground } from './playgrounds/QueuesPlayground';
import { MapsSetsPlayground } from './playgrounds/MapsSetsPlayground';
import { OopClassesPlayground } from './playgrounds/OopClassesPlayground';
import { OopEncapsulationPlayground } from './playgrounds/OopEncapsulationPlayground';
import { OopInheritancePlayground } from './playgrounds/OopInheritancePlayground';
import { OopPolymorphismPlayground } from './playgrounds/OopPolymorphismPlayground';
import { OopAbstractionPlayground } from './playgrounds/OopAbstractionPlayground';
import { SortingPlayground } from './playgrounds/SortingPlayground';
import { RecursionPlayground } from './playgrounds/RecursionPlayground';
import { TreesGraphsPlayground } from './playgrounds/TreesGraphsPlayground';
import { MemoryIoAsyncPlayground } from './playgrounds/MemoryIoAsyncPlayground';
import { ComplexityPlayground } from './playgrounds/ComplexityPlayground';

export const FOUNDATIONS_DONE_KEY = 'dpc:foundations_done';

export interface FoundationsViewProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  onLaunchDsa: (dsaId: string) => void;
  initialChapterId?: string;
}

const CHAPTER_ICONS: Record<FoundationIconName, LucideIcon> = {
  Box,
  Calculator,
  GitBranch,
  Repeat,
  Cog,
  ShieldAlert,
  LayoutGrid,
  Type,
  Link2,
  Layers,
  ArrowLeftRight,
  KeyRound,
  Blocks,
  Lock,
  GitFork,
  Sparkles,
  Eye,
  BarChart2,
  Copy,
  Network,
  Cpu,
  TrendingUp,
};

const CHAPTER_CODE_BRIDGES: Record<string, Array<{ codeId: string; label: string; tag: string }>> = {
  'variables-memory': [{ codeId: 'fnd-swap-math', label: 'Arithmetic, Floor Division & Modulo', tag: 'Core Basics' }],
  'operators-expressions': [{ codeId: 'fnd-swap-math', label: 'Arithmetic, Floor Division & Modulo', tag: 'Operators' }],
  conditionals: [
    { codeId: 'fnd-grade-ladder', label: 'Student Grade Ladder (If / Else-If)', tag: 'Branching' },
    { codeId: 'fnd-day-switch', label: 'Weekday Switch Statement', tag: 'Switch' },
    { codeId: 'fnd-leap-year', label: 'Leap Year Boolean Logic', tag: 'AND / OR / NOT' },
  ],
  loops: [
    { codeId: 'pat-01-rect-star', label: 'Start All 22 Striver Star & Number Patterns', tag: '22 Patterns' },
    { codeId: 'fnd-count-digits', label: 'Count Digits & Digit Sum', tag: 'Basic Maths' },
    { codeId: 'fnd-prime-check', label: 'Check Prime & All Divisors', tag: 'Loops' },
  ],
  functions: [
    { codeId: 'fnd-nth-fibonacci', label: 'Reusable Function: Nth Fibonacci', tag: 'Functions' },
    { codeId: 'fnd-gcd-lcm', label: 'GCD & LCM Helper Function', tag: 'Basic Maths' },
  ],
  'error-handling': [{ codeId: 'fnd-safe-divide', label: 'Safe Division Guard (Zero Protection)', tag: 'Error Guard' }],
  arrays: [
    { codeId: 'fnd-second-largest', label: 'Largest & Second-Largest Distinct', tag: 'Arrays' },
    { codeId: 'fnd-reverse-array', label: 'Reverse Array (Two-Pointer Swap)', tag: 'Arrays' },
  ],
  strings: [
    { codeId: 'fnd-count-vowels', label: 'Count Vowels & Consonants', tag: 'Strings' },
    { codeId: 'fnd-remove-dup-chars', label: 'Remove Duplicate Chars Preserving Order', tag: 'Strings' },
  ],
  'linked-lists': [{ codeId: 'fnd-list-length-sum', label: 'Linked List Walk: Count & Sum', tag: 'ListNode' }],
  stacks: [{ codeId: 'fnd-stack-reverse-str', label: 'Reverse String Using a LIFO Stack', tag: 'Stack' }],
  queues: [{ codeId: 'fnd-queue-simulate', label: 'Simulate FIFO Ticket Queue', tag: 'Queue' }],
  'maps-sets': [{ codeId: 'fnd-most-frequent', label: 'Most Frequent Element via Hash Map', tag: 'Hashing' }],
  'oop-classes-objects': [{ codeId: 'fnd-oop-class', label: 'OOP 1: Build Rectangle Class & Constructor', tag: 'Class / Object' }],
  'oop-encapsulation': [{ codeId: 'fnd-oop-encapsulation', label: 'OOP 2: Build Guarded BankAccount', tag: 'Encapsulation' }],
  'oop-inheritance': [{ codeId: 'fnd-oop-inheritance', label: 'OOP 3: Vehicle → Car & Bike Inheritance', tag: 'Inheritance' }],
  'oop-polymorphism': [{ codeId: 'fnd-oop-polymorphism', label: 'OOP 4: Polymorphic Shape Area Dispatch', tag: 'Polymorphism' }],
  'oop-abstraction': [{ codeId: 'fnd-oop-abstraction', label: 'OOP 5: Swappable DiscountPolicy Interface', tag: 'Abstraction' }],
  sorting: [
    { codeId: 'fnd-bubble-sort', label: 'Implement Bubble Sort From Scratch', tag: 'Sorting' },
    { codeId: 'fnd-selection-sort', label: 'Implement Selection Sort From Scratch', tag: 'Sorting' },
  ],
  recursion: [{ codeId: 'fnd-recursion-sum-fact', label: 'Recursive Sum 1..N & Factorial N!', tag: 'Recursion' }],
  'trees-graphs': [{ codeId: 'maximum-depth', label: 'Binary Tree Maximum Depth (DFS)', tag: 'TreeNode' }],
  'memory-io-async': [{ codeId: 'scratchpad', label: 'Free C++ / Java / Python Scratchpad', tag: 'Sandbox' }],
  'complexity-bridge': [{ codeId: 'binary-search', label: 'Binary Search O(log N) in Code', tag: 'Big-O' }],
};

function loadCompletedChapters(): string[] {
  try {
    const raw = localStorage.getItem(FOUNDATIONS_DONE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(FOUNDATION_CHAPTERS.map((c) => c.id));
    const normalized = parsed
      .filter((x): x is string => typeof x === 'string')
      .map((id) => FOUNDATION_CHAPTER_ALIASES[id] ?? id)
      .filter((id) => validIds.has(id));
    return Array.from(new Set(normalized));
  } catch {
    return [];
  }
}

function renderPlayground(chapterId: string): React.ReactNode {
  switch (chapterId) {
    case 'variables-memory':
      return <VariablesPlayground />;
    case 'operators-expressions':
      return <OperatorsPlayground />;
    case 'conditionals':
      return <ConditionalsPlayground />;
    case 'loops':
      return <LoopsPlayground />;
    case 'functions':
      return <FunctionsPlayground />;
    case 'error-handling':
      return <ErrorHandlingPlayground />;
    case 'arrays':
      return <ArraysPlayground />;
    case 'strings':
      return <StringsPlayground />;
    case 'linked-lists':
      return <LinkedListsPlayground />;
    case 'stacks':
      return <StacksPlayground />;
    case 'queues':
      return <QueuesPlayground />;
    case 'maps-sets':
      return <MapsSetsPlayground />;
    case 'oop-classes-objects':
      return <OopClassesPlayground />;
    case 'oop-encapsulation':
      return <OopEncapsulationPlayground />;
    case 'oop-inheritance':
      return <OopInheritancePlayground />;
    case 'oop-polymorphism':
      return <OopPolymorphismPlayground />;
    case 'oop-abstraction':
      return <OopAbstractionPlayground />;
    case 'sorting':
      return <SortingPlayground />;
    case 'recursion':
      return <RecursionPlayground />;
    case 'trees-graphs':
      return <TreesGraphsPlayground />;
    case 'memory-io-async':
      return <MemoryIoAsyncPlayground />;
    case 'complexity-bridge':
      return <ComplexityPlayground />;
    default:
      return <VariablesPlayground />;
  }
}

export const FoundationsView: React.FC<FoundationsViewProps> = ({
  theme,
  onToggleTheme,
  onNavigate,
  onLaunchDsa,
  initialChapterId,
}) => {
  const resolveChapterIdx = (rawId?: string) => {
    if (!rawId) return 0;
    const mapped = FOUNDATION_CHAPTER_ALIASES[rawId] ?? rawId;
    const found = FOUNDATION_CHAPTERS.findIndex((c) => c.id === mapped);
    return found >= 0 ? found : 0;
  };

  const [activeIdx, setActiveIdx] = useState<number>(() => resolveChapterIdx(initialChapterId));
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompletedChapters());
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [studyTab, setStudyTab] = useState<'models' | 'quiz' | 'practice'>('models');
  const [openUnitId, setOpenUnitId] = useState<string>(
    () => (FOUNDATION_CHAPTERS[resolveChapterIdx(initialChapterId)] ?? FOUNDATION_CHAPTERS[0]).unitId
  );

  useEffect(() => {
    if (initialChapterId) {
      const idx = resolveChapterIdx(initialChapterId);
      setActiveIdx(idx);
      setSelectedQuizOption(null);
      setStudyTab('models');
      const nextUnit = FOUNDATION_CHAPTERS[idx]?.unitId;
      if (nextUnit) setOpenUnitId(nextUnit);
    }
  }, [initialChapterId]);

  useEffect(() => {
    try {
      localStorage.setItem(FOUNDATIONS_DONE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage quota failures
    }
  }, [completedIds]);

  const activeChapter = FOUNDATION_CHAPTERS[activeIdx] || FOUNDATION_CHAPTERS[0];
  const activeUnit = FOUNDATION_UNITS.find((u) => u.id === activeChapter.unitId) ?? FOUNDATION_UNITS[0];
  const isCompleted = completedIds.includes(activeChapter.id);
  const progressPct = Math.round((completedIds.length / FOUNDATION_CHAPTERS.length) * 100);
  const ActiveIcon = CHAPTER_ICONS[activeChapter.iconName];

  const selectChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(FOUNDATION_CHAPTERS.length - 1, idx));
    const next = FOUNDATION_CHAPTERS[clamped];
    setActiveIdx(clamped);
    setSelectedQuizOption(null);
    setStudyTab('models');
    setOpenUnitId(next.unitId);
    const nextPath = `/foundations/${next.id}`;
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markChapterDone = (chapterId: string) => {
    setCompletedIds((prev) => (prev.includes(chapterId) ? prev : [...prev, chapterId]));
  };

  const toggleChapterDone = (chapterId: string) => {
    setCompletedIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleQuizSelect = (optionIdx: number) => {
    setSelectedQuizOption(optionIdx);
    if (optionIdx === activeChapter.quiz.correctIndex) {
      markChapterDone(activeChapter.id);
    }
  };

  const codeBridges = CHAPTER_CODE_BRIDGES[activeChapter.id] ?? [];
  const practiceCount = codeBridges.length + activeChapter.dsaBridges.length;

  return (
    <div style={{ minHeight: '100vh', background: 'rgb(var(--paper))', color: 'rgb(var(--ink))' }}>
      {/* Unified Fieldwork Top Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          height: '62px',
          background: 'rgb(var(--surface) / 0.92)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgb(var(--ink) / 0.08)',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            height: '100%',
            margin: '0 auto',
            padding: '0 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* Left: Brand + Studio Pill Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', minWidth: 0 }}>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', textAlign: 'left', flexShrink: 0 }}
            >
              <span
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: 'rgb(var(--accent))',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-hand)',
                  fontWeight: 800,
                  fontSize: '12px',
                  letterSpacing: '-0.02em',
                }}
              >
                FW
              </span>
              <span style={{ fontFamily: 'var(--font-hand)', fontWeight: 800, fontSize: '16.5px', letterSpacing: '-0.025em' }}>
                Fieldwork
              </span>
            </button>

            <nav style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', overflowX: 'auto' }} aria-label="Primary studios">
              <button type="button" onClick={() => onNavigate('/')} className="nav-link">
                Home
              </button>
              <button type="button" onClick={() => onNavigate('/roadmap')} className="nav-link">
                Roadmap
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/foundations')}
                className="nav-link active"
                style={{
                  color: 'rgb(var(--done-stroke))',
                  background: 'rgb(var(--done-bg))',
                  borderColor: 'rgb(var(--done-stroke) / 0.25)',
                }}
              >
                <Compass size={13} />
                <span>Foundations</span>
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
              <button type="button" onClick={() => onNavigate('/progress')} className="nav-link">
                Progress
              </button>
            </nav>
          </div>

          {/* Right: Compact Progress + Theme */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
            <span
              className="status-pill"
              style={{
                borderColor: 'rgb(var(--done-stroke) / 0.4)',
                background: 'rgb(var(--done-bg))',
                color: 'rgb(var(--done-stroke))',
              }}
            >
              <CheckCircle2 size={12} />
              <span>
                {completedIds.length} / {FOUNDATION_CHAPTERS.length} Explored
              </span>
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="nav-icon-btn"
              title="Toggle light/dark theme"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Shell */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 1.5rem 3.5rem' }}>
        {/* Mobile Horizontal Chapter Selector */}
        <div className="foundations-mobile-strip" style={{ marginBottom: '1rem' }}>
          {FOUNDATION_CHAPTERS.map((chap, idx) => {
            const active = idx === activeIdx;
            const done = completedIds.includes(chap.id);
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => selectChapter(idx)}
                className="ui-chip"
                style={{
                  flexShrink: 0,
                  padding: '0.38rem 0.72rem',
                  fontWeight: active ? 800 : 600,
                  borderColor: active
                    ? 'rgb(var(--done-stroke))'
                    : done
                      ? 'rgb(var(--done-stroke) / 0.4)'
                      : 'rgb(var(--ink) / 0.14)',
                  background: active ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
                  color: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink))',
                }}
              >
                {chap.number}. {chap.shortTitle}
                {done && <Check size={12} />}
              </button>
            );
          })}
        </div>

        <div className="foundations-grid" style={{ gap: '2rem' }}>
          {/* Left Desktop Collapsible 4-Unit Chapter Rail */}
          <aside className="foundations-rail">
            <div
              style={{
                padding: '1.1rem',
                borderRadius: '16px',
                border: '1px solid rgb(var(--ink) / 0.08)',
                background: 'rgb(var(--surface))',
                boxShadow: '0 1px 2px rgb(var(--ink) / 0.04), 0 6px 18px -10px rgb(var(--ink) / 0.07)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.95rem',
              }}
            >
              {/* Rail Progress */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, color: 'rgb(var(--mute))', letterSpacing: '0.07em' }}>
                    VISUAL FOUNDATIONS
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'rgb(var(--done-stroke))' }}>
                    {progressPct}%
                  </span>
                </div>
                <div style={{ height: '4px', borderRadius: '999px', background: 'rgb(var(--ink) / 0.1)', overflow: 'hidden' }}>
                  <div style={{ width: `${progressPct}%`, height: '100%', background: 'rgb(var(--done-stroke))', transition: 'width 240ms ease' }} />
                </div>
              </div>

              {/* 4 Collapsible Units (only active unit open by default) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {FOUNDATION_UNITS.map((unit, uIdx) => {
                  const unitChapters = FOUNDATION_CHAPTERS.filter((c) => c.unitId === unit.id);
                  const unitDone = unitChapters.filter((c) => completedIds.includes(c.id)).length;
                  const isUnitOpen = openUnitId === unit.id;
                  const containsActive = activeChapter.unitId === unit.id;

                  return (
                    <div
                      key={unit.id}
                      style={{
                        borderRadius: '11px',
                        border: `1px solid ${containsActive ? 'rgb(var(--done-stroke) / 0.3)' : 'rgb(var(--ink) / 0.08)'}`,
                        background: isUnitOpen ? 'rgb(var(--paper))' : 'transparent',
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenUnitId(isUnitOpen ? '' : unit.id)}
                        style={{
                          width: '100%',
                          padding: '0.6rem 0.7rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          textAlign: 'left',
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, color: containsActive ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))', letterSpacing: '0.05em' }}>
                            UNIT 0{uIdx + 1} · {unitDone}/{unitChapters.length}
                          </div>
                          <div
                            style={{
                              fontSize: '12px',
                              fontWeight: 700,
                              color: 'rgb(var(--ink))',
                              marginTop: '1px',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {unit.title.replace(/^Unit \d+\s*[·:]\s*/i, '')}
                          </div>
                        </div>
                        {isUnitOpen ? (
                          <ChevronDown size={13} style={{ color: 'rgb(var(--sketch))', flexShrink: 0 }} />
                        ) : (
                          <ChevronRight size={13} style={{ color: 'rgb(var(--mute))', flexShrink: 0 }} />
                        )}
                      </button>

                      {isUnitOpen && (
                        <div style={{ padding: '0 0.4rem 0.45rem', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          {unitChapters.map((chap) => {
                            const globalIdx = FOUNDATION_CHAPTERS.findIndex((c) => c.id === chap.id);
                            const Icon = CHAPTER_ICONS[chap.iconName];
                            const active = globalIdx === activeIdx;
                            const done = completedIds.includes(chap.id);
                            return (
                              <button
                                key={chap.id}
                                type="button"
                                onClick={() => selectChapter(globalIdx)}
                                style={{
                                  textAlign: 'left',
                                  padding: '0.45rem 0.55rem',
                                  borderRadius: '6px',
                                  borderLeft: `2px solid ${active ? 'rgb(var(--done-stroke))' : 'transparent'}`,
                                  background: active ? 'rgb(var(--done-bg))' : 'transparent',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem',
                                  transition: 'background-color 140ms ease',
                                }}
                              >
                                <span
                                  style={{
                                    width: '20px',
                                    height: '20px',
                                    borderRadius: '5px',
                                    flexShrink: 0,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: active || done ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
                                  }}
                                >
                                  {done ? <Check size={12} /> : <Icon size={12} />}
                                </span>
                                <span
                                  style={{
                                    fontSize: '12.5px',
                                    fontWeight: active ? 700 : 500,
                                    color: active ? 'rgb(var(--ink))' : 'rgb(var(--sketch))',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', opacity: 0.65, marginRight: '5px' }}>
                                    {chap.number}
                                  </span>
                                  {chap.shortTitle}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quiet Next-Studio Links */}
              <div style={{ borderTop: '1px solid rgb(var(--ink) / 0.08)', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('/code/patterns')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.45rem 0.6rem',
                    borderRadius: '7px',
                    border: '1px solid rgb(var(--accent2) / 0.35)',
                    background: 'rgb(var(--read-bg))',
                    color: 'rgb(var(--accent2))',
                    fontSize: '12px',
                    fontWeight: 700,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Terminal size={13} /> 22 Star Patterns &amp; OOP
                  </span>
                  <ArrowRight size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/dsa')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.42rem 0.6rem',
                    borderRadius: '7px',
                    border: '1px solid rgb(var(--ink) / 0.1)',
                    background: 'rgb(var(--surface))',
                    color: 'rgb(var(--sketch))',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  <span>Open Visual DSA</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </aside>

          {/* Right Main Explorable Canvas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: 0 }}>
            {/* 1. Calm Open Chapter Header (no nested box, no 3 competing chips) */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, color: 'rgb(var(--done-stroke))', letterSpacing: '0.03em' }}>
                  {activeUnit.title.toUpperCase()} · CHAPTER {activeChapter.number} OF {FOUNDATION_CHAPTERS.length} · ZERO SYNTAX
                </div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <button
                    type="button"
                    onClick={() => toggleChapterDone(activeChapter.id)}
                    className="ui-chip"
                    style={{
                      padding: '0.32rem 0.72rem',
                      fontWeight: 700,
                      borderColor: isCompleted ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.16)',
                      background: isCompleted ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
                      color: isCompleted ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
                    }}
                  >
                    <CheckCircle2 size={13} />
                    <span>{isCompleted ? 'Understood' : 'Mark Understood'}</span>
                  </button>

                  <div style={{ display: 'inline-flex', gap: '4px' }}>
                    <button
                      type="button"
                      disabled={activeIdx <= 0}
                      onClick={() => selectChapter(activeIdx - 1)}
                      className="nav-icon-btn"
                      style={{ width: '30px', height: '30px', opacity: activeIdx <= 0 ? 0.35 : 1 }}
                      title="Previous chapter"
                      aria-label="Previous chapter"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={activeIdx >= FOUNDATION_CHAPTERS.length - 1}
                      onClick={() => selectChapter(activeIdx + 1)}
                      className="nav-icon-btn"
                      style={{ width: '30px', height: '30px', opacity: activeIdx >= FOUNDATION_CHAPTERS.length - 1 ? 0.35 : 1 }}
                      title="Next chapter"
                      aria-label="Next chapter"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '9px',
                    background: 'rgb(var(--done-bg))',
                    border: '1px solid rgb(var(--done-stroke) / 0.4)',
                    color: 'rgb(var(--done-stroke))',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ActiveIcon size={18} />
                </span>
                <div>
                  <h1 style={{ fontFamily: 'var(--font-hand)', fontSize: 'clamp(1.5rem, 2.5vw, 1.95rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                    {activeChapter.title}
                  </h1>
                  <div style={{ fontSize: '12.5px', color: 'rgb(var(--accent))', fontWeight: 600, marginTop: '2px' }}>
                    Visual Metaphor: {activeChapter.metaphor}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: 'rgb(var(--sketch))', maxWidth: '760px' }}>
                {activeChapter.overview}
              </p>
            </section>

            {/* 2. Interactive Visual Sandbox Centerpiece */}
            <section className="sketch-border" style={{ background: 'rgb(var(--surface))', overflow: 'hidden' }}>
              <div
                style={{
                  padding: '0.68rem 1.15rem',
                  background: 'rgb(var(--surface-alt))',
                  borderBottom: '1px solid rgb(var(--ink) / 0.08)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgb(var(--ink))' }}>
                  Interactive Visual Lab
                </span>
                <span style={{ fontSize: '12px', color: 'rgb(var(--mute))' }}>
                  Click, drag, and experiment with zero syntax
                </span>
              </div>

              <div key={activeChapter.id} style={{ padding: '1.25rem' }}>
                {renderPlayground(activeChapter.id)}
              </div>
            </section>

            {/* 3. Tabbed Study Shelf (replaces 4 stacked vertical walls) */}
            <section>
              <div
                role="tablist"
                aria-label="Chapter study tools"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  borderBottom: '1px solid rgb(var(--ink) / 0.12)',
                  marginBottom: '1.15rem',
                  overflowX: 'auto',
                }}
              >
                {(
                  [
                    { id: 'models', label: `Mental Models (${activeChapter.mentalModels.length})` },
                    {
                      id: 'quiz',
                      label:
                        selectedQuizOption === activeChapter.quiz.correctIndex
                          ? 'Intuition Check ✓'
                          : 'Intuition Check',
                    },
                    { id: 'practice', label: `Practice in Code & DSA (${practiceCount})` },
                  ] as Array<{ id: 'models' | 'quiz' | 'practice'; label: string }>
                ).map((t) => {
                  const active = studyTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStudyTab(t.id)}
                      style={{
                        padding: '0.65rem 0.1rem 0.75rem',
                        fontSize: '13.5px',
                        fontWeight: 700,
                        color: active ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
                        borderBottom: `2px solid ${active ? 'rgb(var(--done-stroke))' : 'transparent'}`,
                        marginBottom: '-1px',
                        whiteSpace: 'nowrap',
                        transition: 'color 140ms ease, border-color 140ms ease',
                      }}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Panel 1: Mental Models */}
              {studyTab === 'models' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.9rem' }}>
                  {activeChapter.mentalModels.map((model) => (
                    <div
                      key={model.title}
                      className="ui-card"
                      style={{
                        padding: '1.05rem 1.15rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.45rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          fontWeight: 700,
                          color: 'rgb(var(--accent))',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {model.badge}
                      </span>
                      <h3 style={{ fontFamily: 'var(--font-hand)', fontSize: '15.5px', fontWeight: 700, lineHeight: 1.25 }}>
                        {model.title}
                      </h3>
                      <p style={{ fontSize: '13px', lineHeight: 1.55, color: 'rgb(var(--sketch))' }}>
                        {model.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab Panel 2: Quick Intuition Check */}
              {studyTab === 'quiz' && (
                <div
                  className="ui-card"
                  style={{
                    padding: '1.25rem 1.35rem',
                    background: 'rgb(var(--surface-alt))',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--accent2))', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      Quick Intuition Check
                    </span>
                    {selectedQuizOption === activeChapter.quiz.correctIndex && (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'rgb(var(--done-stroke))' }}>
                        ✓ Spot on! Chapter marked explored
                      </span>
                    )}
                  </div>

                  <div style={{ fontSize: '14.5px', fontWeight: 700, lineHeight: 1.45, color: 'rgb(var(--ink))' }}>
                    {activeChapter.quiz.question}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {activeChapter.quiz.options.map((opt, idx) => {
                      const isChosen = selectedQuizOption === idx;
                      const isCorrect = idx === activeChapter.quiz.correctIndex;
                      const answered = selectedQuizOption !== null;

                      let border = 'rgb(var(--ink) / 0.14)';
                      let bg = 'rgb(var(--surface))';
                      if (answered && isCorrect) {
                        border = 'rgb(var(--done-stroke))';
                        bg = 'rgb(var(--done-bg))';
                      } else if (isChosen && !isCorrect) {
                        border = 'rgb(var(--dead-stroke))';
                        bg = 'rgb(var(--dead-bg))';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleQuizSelect(idx)}
                          style={{
                            textAlign: 'left',
                            padding: '0.72rem 0.95rem',
                            borderRadius: '8px',
                            border: `1.5px solid ${border}`,
                            background: bg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.75rem',
                            fontSize: '13.5px',
                            fontWeight: isChosen || (answered && isCorrect) ? 700 : 500,
                            transition: 'all 150ms ease',
                          }}
                        >
                          <span>{opt}</span>
                          {answered && isCorrect && <CheckCircle2 size={16} style={{ color: 'rgb(var(--done-stroke))', flexShrink: 0 }} />}
                          {isChosen && !isCorrect && <XCircle size={16} style={{ color: 'rgb(var(--dead-stroke))', flexShrink: 0 }} />}
                        </button>
                      );
                    })}
                  </div>

                  {selectedQuizOption !== null && (
                    <div
                      style={{
                        padding: '0.75rem 0.95rem',
                        borderRadius: '8px',
                        background: 'rgb(var(--surface))',
                        borderLeft: `3px solid ${
                          selectedQuizOption === activeChapter.quiz.correctIndex
                            ? 'rgb(var(--done-stroke))'
                            : 'rgb(var(--accent))'
                        }`,
                        fontSize: '13px',
                        lineHeight: 1.55,
                        color: 'rgb(var(--sketch))',
                      }}
                    >
                      <strong style={{ color: 'rgb(var(--ink))' }}>Why: </strong>
                      {activeChapter.quiz.explanation}
                    </div>
                  )}
                </div>
              )}

              {/* Tab Panel 3: Practice in Code & DSA Bridges */}
              {studyTab === 'practice' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {codeBridges.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--accent2))', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                          Code Practice (C++ / Java / Python)
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate('/code/foundations')}
                          style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, color: 'rgb(var(--accent2))', textDecoration: 'underline' }}
                        >
                          Browse all 50 Foundations &amp; Pattern drills →
                        </button>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
                        {codeBridges.map((item) => (
                          <button
                            key={item.codeId}
                            type="button"
                            onClick={() => onNavigate(`/code/${item.codeId}`)}
                            className="ui-card curriculum-card"
                            style={{
                              textAlign: 'left',
                              padding: '0.9rem 1.05rem',
                              borderColor: 'rgb(var(--accent2) / 0.35)',
                              background: 'rgb(var(--read-bg))',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '0.75rem',
                            }}
                          >
                            <div>
                              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, color: 'rgb(var(--accent2))', marginBottom: '3px' }}>
                                {item.tag} · C++ / Java / Python
                              </div>
                              <div style={{ fontFamily: 'var(--font-hand)', fontSize: '14.5px', fontWeight: 700, color: 'rgb(var(--ink))' }}>
                                {item.label}
                              </div>
                            </div>
                            <Terminal size={15} style={{ color: 'rgb(var(--accent2))', flexShrink: 0 }} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--mute))', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      Where This Appears in DSA
                    </span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
                      {activeChapter.dsaBridges.map((bridge) => (
                        <button
                          key={bridge.dsaId}
                          type="button"
                          onClick={() => onLaunchDsa(bridge.dsaId)}
                          className="ui-card curriculum-card"
                          style={{
                            textAlign: 'left',
                            padding: '0.9rem 1.05rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.75rem',
                          }}
                        >
                          <div>
                            <div style={{ fontFamily: 'var(--font-hand)', fontSize: '14.5px', fontWeight: 700, color: 'rgb(var(--ink))' }}>
                              {bridge.label}
                            </div>
                            <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))', marginTop: '2px' }}>
                              {bridge.reason}
                            </div>
                          </div>
                          <ArrowRight size={15} style={{ color: 'rgb(var(--accent))', flexShrink: 0 }} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* 4. Prev / Next Chapter Footer */}
            <footer
              style={{
                paddingTop: '1rem',
                borderTop: '1px solid rgb(var(--ink) / 0.1)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              {activeIdx > 0 ? (
                <button
                  type="button"
                  onClick={() => selectChapter(activeIdx - 1)}
                  className="cc-btn-outline"
                  style={{ padding: '0.58rem 1rem', fontSize: '13px' }}
                >
                  <ArrowLeft size={14} /> {FOUNDATION_CHAPTERS[activeIdx - 1].number}. {FOUNDATION_CHAPTERS[activeIdx - 1].shortTitle}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="cc-btn-outline"
                  style={{ padding: '0.58rem 1rem', fontSize: '13px' }}
                >
                  <ArrowLeft size={14} /> Back to Home
                </button>
              )}

              {activeIdx < FOUNDATION_CHAPTERS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => selectChapter(activeIdx + 1)}
                  className="cc-btn-solid"
                  style={{ padding: '0.58rem 1.1rem', fontSize: '13px' }}
                >
                  Next: {FOUNDATION_CHAPTERS[activeIdx + 1].number}. {FOUNDATION_CHAPTERS[activeIdx + 1].shortTitle}
                  <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('/dsa')}
                  className="cc-btn-solid"
                  style={{
                    padding: '0.62rem 1.2rem',
                    fontSize: '13.5px',
                    background: 'rgb(var(--done-stroke))',
                    color: '#fff',
                  }}
                >
                  <Rocket size={15} /> Ready for DSA! Launch DSA Patterns Studio
                </button>
              )}
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
};
