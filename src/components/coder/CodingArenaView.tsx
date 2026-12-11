import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Cpu,
  Eye,
  Loader2,
  Moon,
  Play,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Sun,
  Terminal,
  XCircle,
} from 'lucide-react';
import { DSA_PROBLEMS } from '../../data/dsaProblems';
import {
  CHALLENGE_BY_ID,
  CODING_CHALLENGES,
  DSA_CODING_CHALLENGES,
  FOUNDATIONS_CODING_CHALLENGES,
  FREE_SCRATCHPAD_STARTERS,
} from '../../data/codingChallenges';
import { runGradedChallenge, runRawCode } from '../../services/codeExecution/executionClient';
import {
  ChallengeTestCase,
  CodeLanguage,
  GradedRunResult,
  LANGUAGE_META,
  RawExecuteResponse,
} from '../../services/codeExecution/types';
import { CodeEditor } from './CodeEditor';

export interface CodingArenaViewProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  onLaunchDsa: (dsaId: string) => void;
  initialProblemId?: string;
  solvedIds: Set<string>;
  onMarkSolved: (id: string) => void;
}

const LANGUAGES: CodeLanguage[] = ['cpp', 'java', 'python'];
const STORAGE_LANG_KEY = 'dpc:coder:lang';

const FOUNDATION_SUBFILTERS = [
  { id: 'all', label: 'All (50)' },
  { id: 'logic-patterns', label: '22 Star Patterns' },
  { id: 'core-basics', label: 'Basics' },
  { id: 'core-conditionals', label: 'Conditionals' },
  { id: 'basic-maths', label: 'Loops & Maths' },
  { id: 'functions-errors', label: 'Functions' },
  { id: 'ds-basics', label: 'DS Basics' },
  { id: 'complete-oop', label: 'Complete OOP' },
  { id: 'recursion-sorting', label: 'Recursion & Sort' },
];

function resolveInitialId(raw?: string): { id: string; trackTab: 'foundations' | 'dsa'; subFilter: string } {
  if (!raw) {
    return { id: DSA_CODING_CHALLENGES[0].problemId, trackTab: 'dsa', subFilter: 'all' };
  }
  if (raw === 'foundations') {
    return { id: FOUNDATIONS_CODING_CHALLENGES[0].problemId, trackTab: 'foundations', subFilter: 'all' };
  }
  if (raw === 'patterns') {
    return { id: 'pat-01-rect-star', trackTab: 'foundations', subFilter: 'logic-patterns' };
  }
  if (raw === 'oop') {
    return { id: 'fnd-oop-class', trackTab: 'foundations', subFilter: 'complete-oop' };
  }
  const spec = CHALLENGE_BY_ID[raw];
  if (spec) {
    return {
      id: spec.problemId,
      trackTab: spec.track === 'foundations' ? 'foundations' : 'dsa',
      subFilter: 'all',
    };
  }
  return { id: raw, trackTab: 'dsa', subFilter: 'all' };
}

function draftStorageKey(problemKey: string, lang: CodeLanguage): string {
  return `dpc:code:${problemKey}:${lang}`;
}

function difficultyColor(diff: string): { text: string; bg: string; border: string } {
  if (diff === 'Easy') {
    return { text: 'rgb(var(--done-stroke))', bg: 'rgb(var(--done-bg))', border: 'rgb(var(--done-stroke) / 0.45)' };
  }
  if (diff === 'Hard') {
    return { text: 'rgb(var(--dead-stroke))', bg: 'rgb(var(--dead-bg))', border: 'rgb(var(--dead-stroke) / 0.45)' };
  }
  return { text: 'rgb(var(--accent))', bg: 'rgb(var(--active-bg))', border: 'rgb(var(--accent) / 0.45)' };
}

export const CodingArenaView: React.FC<CodingArenaViewProps> = ({
  theme,
  onToggleTheme,
  onNavigate,
  onLaunchDsa,
  initialProblemId,
  solvedIds,
  onMarkSolved,
}) => {
  const init = useMemo(() => resolveInitialId(initialProblemId), []);
  const [selectedId, setSelectedId] = useState<string>(init.id);
  const [pickerTrack, setPickerTrack] = useState<'foundations' | 'dsa'>(init.trackTab);
  const [foundationSubFilter, setFoundationSubFilter] = useState<string>(init.subFilter);

  const [language, setLanguage] = useState<CodeLanguage>(() => {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'cpp' || saved === 'java' || saved === 'python' ? saved : 'python';
  });
  const [fontSize, setFontSize] = useState<number>(13.5);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [pickerQuery, setPickerQuery] = useState<string>('');

  // Console state
  const [consoleTab, setConsoleTab] = useState<'testcases' | 'result'>('testcases');
  const [selectedCaseIdx, setSelectedCaseIdx] = useState<number>(0);
  const [customArgsDraft, setCustomArgsDraft] = useState<string>('');
  const [customExpectedDraft, setCustomExpectedDraft] = useState<string>('');
  const [useCustomCase, setUseCustomCase] = useState<boolean>(false);

  // Scratchpad stdin/output state
  const [scratchStdin, setScratchStdin] = useState<string>('Learner');
  const [scratchResult, setScratchResult] = useState<RawExecuteResponse | null>(null);

  // Graded run state
  const [running, setRunning] = useState<'sample' | 'submit' | 'scratch' | null>(null);
  const [gradedResult, setGradedResult] = useState<GradedRunResult | null>(null);
  const [activeResultCaseIdx, setActiveResultCaseIdx] = useState<number>(0);

  useEffect(() => {
    if (initialProblemId) {
      const resolved = resolveInitialId(initialProblemId);
      setSelectedId(resolved.id);
      setPickerTrack(resolved.trackTab);
      if (resolved.subFilter !== 'all') setFoundationSubFilter(resolved.subFilter);
    }
  }, [initialProblemId]);

  const activeSpec = CHALLENGE_BY_ID[selectedId] ?? null;
  const linkedDsa = useMemo(
    () => DSA_PROBLEMS.find((p) => p.id === selectedId) ?? null,
    [selectedId]
  );
  const isScratchpad = !activeSpec;
  const isPatternChallenge = activeSpec?.signature.returnType === 'void_stdout';
  const activeKey = activeSpec ? activeSpec.problemId : linkedDsa ? `scratch-${linkedDsa.id}` : 'scratchpad';

  const starterForCurrent = useMemo(() => {
    if (activeSpec) return activeSpec.starters[language];
    return FREE_SCRATCHPAD_STARTERS[language];
  }, [activeSpec, language]);

  const [code, setCode] = useState<string>(() => {
    return localStorage.getItem(draftStorageKey(activeKey, language)) ?? starterForCurrent;
  });

  useEffect(() => {
    const saved = localStorage.getItem(draftStorageKey(activeKey, language));
    setCode(saved ?? starterForCurrent);
    setGradedResult(null);
    setScratchResult(null);
    setSelectedCaseIdx(0);
    setUseCustomCase(false);
    setConsoleTab('testcases');
    if (activeSpec && activeSpec.sampleCases[0]) {
      setCustomArgsDraft(JSON.stringify(activeSpec.sampleCases[0].args));
      setCustomExpectedDraft(JSON.stringify(activeSpec.sampleCases[0].expected));
    }
  }, [activeKey, language, starterForCurrent, activeSpec]);

  const handleCodeChange = (next: string) => {
    setCode(next);
    try {
      localStorage.setItem(draftStorageKey(activeKey, language), next);
    } catch {
      // ignore quota errors
    }
  };

  const handleLanguageChange = (next: CodeLanguage) => {
    setLanguage(next);
    localStorage.setItem(STORAGE_LANG_KEY, next);
  };

  const selectProblem = (nextId: string) => {
    setSelectedId(nextId);
    const spec = CHALLENGE_BY_ID[nextId];
    if (spec) {
      setPickerTrack(spec.track === 'foundations' ? 'foundations' : 'dsa');
    }
    setPickerOpen(false);
    setPickerQuery('');
    const nextPath = `/code/${nextId}`;
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
  };

  // Next / Prev navigation within the active track
  const activeTrackList = activeSpec?.track === 'foundations' ? FOUNDATIONS_CODING_CHALLENGES : DSA_CODING_CHALLENGES;
  const activePosInTrack = activeSpec ? activeTrackList.findIndex((c) => c.problemId === activeSpec.problemId) : -1;

  const handleRun = async (mode: 'sample' | 'submit') => {
    if (running) return;
    if (isScratchpad || !activeSpec) {
      setRunning('scratch');
      setConsoleTab('result');
      const res = await runRawCode({ language, code, stdin: scratchStdin });
      setScratchResult(res);
      setRunning(null);
      return;
    }

    let overrideCases: ChallengeTestCase[] | undefined;
    if (mode === 'sample' && useCustomCase && !isPatternChallenge) {
      try {
        const parsedArgs = JSON.parse(customArgsDraft);
        const parsedExp = JSON.parse(customExpectedDraft);
        if (!Array.isArray(parsedArgs) || parsedArgs.length !== activeSpec.signature.params.length) {
          setGradedResult({
            verdict: 'Execution Error',
            mode: 'sample',
            provider: 'validation',
            passedCount: 0,
            totalCount: 1,
            runtimeError: `Custom Args must be a JSON array with exactly ${activeSpec.signature.params.length} item(s): [${activeSpec.signature.params.map((p) => p.name).join(', ')}]`,
            cases: [],
          });
          setConsoleTab('result');
          return;
        }
        overrideCases = [{ label: 'Custom', args: parsedArgs, expected: parsedExp }];
      } catch {
        setGradedResult({
          verdict: 'Execution Error',
          mode: 'sample',
          provider: 'validation',
          passedCount: 0,
          totalCount: 1,
          runtimeError: 'Custom Testcase JSON could not be parsed. Check brackets and quotes.',
          cases: [],
        });
        setConsoleTab('result');
        return;
      }
    }

    setRunning(mode);
    setConsoleTab('result');
    const result = await runGradedChallenge(language, code, activeSpec, mode, overrideCases);
    setGradedResult(result);
    const firstFailed = result.cases.findIndex((c) => !c.passed);
    setActiveResultCaseIdx(firstFailed >= 0 ? firstFailed : 0);
    if (mode === 'submit' && result.verdict === 'Accepted') {
      onMarkSolved(activeSpec.problemId);
    }
    setRunning(null);
  };

  const filteredPickerList = useMemo(() => {
    const base = pickerTrack === 'foundations' ? FOUNDATIONS_CODING_CHALLENGES : DSA_CODING_CHALLENGES;
    const bySub =
      pickerTrack === 'foundations' && foundationSubFilter !== 'all'
        ? base.filter((c) => c.patternId === foundationSubFilter)
        : base;
    const q = pickerQuery.trim().toLowerCase();
    if (!q) return bySub;
    return bySub.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.patternTitle.toLowerCase().includes(q) ||
        c.difficulty.toLowerCase().includes(q)
    );
  }, [pickerTrack, foundationSubFilter, pickerQuery]);

  const solvedFoundationsCount = useMemo(
    () => FOUNDATIONS_CODING_CHALLENGES.filter((c) => solvedIds.has(c.problemId)).length,
    [solvedIds]
  );
  const solvedDsaCount = useMemo(
    () => DSA_CODING_CHALLENGES.filter((c) => solvedIds.has(c.problemId)).length,
    [solvedIds]
  );

  const activeDiff = activeSpec
    ? activeSpec.difficulty
    : linkedDsa?.leetcode?.difficulty ?? linkedDsa?.difficulty ?? 'Medium';
  const diffStyle = difficultyColor(activeDiff);

  return (
    <div style={{ minHeight: '100vh', background: 'rgb(var(--paper))', color: 'rgb(var(--ink))', display: 'flex', flexDirection: 'column' }}>
      {/* Top Arena Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 35,
          height: '60px',
          background: 'rgb(var(--paper) / 0.94)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgb(var(--ink) / 0.1)',
          padding: '0 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.65rem',
        }}
      >
        {/* Left: Brand + Problem Picker + Quick Track Pills + Prev/Next */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', minWidth: 0 }}>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}
            title="Home"
          >
            <span
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '7px',
                background: 'rgb(var(--ink))',
                color: 'rgb(var(--paper))',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontWeight: 800,
                fontSize: '12px',
              }}
            >
              !P
            </span>
          </button>

          {/* Problem Picker Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setPickerOpen((v) => !v)}
              className="ui-chip"
              style={{
                padding: '0.35rem 0.68rem',
                fontSize: '12px',
                fontWeight: 700,
                color: 'rgb(var(--ink))',
                background: 'rgb(var(--surface))',
                maxWidth: '280px',
              }}
            >
              <Terminal size={13} style={{ color: activeSpec?.track === 'foundations' ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent))', flexShrink: 0 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {activeSpec ? activeSpec.title : linkedDsa ? `${linkedDsa.title} (Scratchpad)` : 'Free C++/Java/Py Scratchpad'}
              </span>
              <ChevronDown size={13} style={{ flexShrink: 0 }} />
            </button>

            {pickerOpen && (
              <>
                <div onClick={() => setPickerOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 45 }} />
                <div
                  className="sketch-border"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: 0,
                    zIndex: 50,
                    width: '420px',
                    maxWidth: '92vw',
                    maxHeight: '76vh',
                    background: 'rgb(var(--paper))',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    boxShadow: '0 14px 36px rgba(0,0,0,0.32)',
                  }}
                >
                  {/* Track Tabs inside Picker */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '4px',
                      padding: '0.5rem 0.55rem 0',
                      background: 'rgb(var(--surface-alt))',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setPickerTrack('foundations')}
                      style={{
                        padding: '0.4rem 0.5rem',
                        borderRadius: '7px 7px 0 0',
                        fontSize: '11.5px',
                        fontWeight: pickerTrack === 'foundations' ? 800 : 600,
                        background: pickerTrack === 'foundations' ? 'rgb(var(--paper))' : 'transparent',
                        color: pickerTrack === 'foundations' ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))',
                        border: pickerTrack === 'foundations' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
                        borderBottom: 'none',
                      }}
                    >
                      Foundations &amp; 22 Patterns ({solvedFoundationsCount}/{FOUNDATIONS_CODING_CHALLENGES.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerTrack('dsa')}
                      style={{
                        padding: '0.4rem 0.5rem',
                        borderRadius: '7px 7px 0 0',
                        fontSize: '11.5px',
                        fontWeight: pickerTrack === 'dsa' ? 800 : 600,
                        background: pickerTrack === 'dsa' ? 'rgb(var(--paper))' : 'transparent',
                        color: pickerTrack === 'dsa' ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
                        border: pickerTrack === 'dsa' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
                        borderBottom: 'none',
                      }}
                    >
                      DSA Patterns ({solvedDsaCount}/{DSA_CODING_CHALLENGES.length})
                    </button>
                  </div>

                  {/* Search Box */}
                  <div style={{ padding: '0.55rem 0.65rem', borderBottom: '1px solid rgb(var(--ink) / 0.1)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Search size={13} style={{ color: 'rgb(var(--mute))' }} />
                    <input
                      autoFocus
                      type="text"
                      value={pickerQuery}
                      onChange={(e) => setPickerQuery(e.target.value)}
                      placeholder={
                        pickerTrack === 'foundations'
                          ? 'Search 50 foundations, OOP & star patterns...'
                          : 'Search 30 DSA coding challenges...'
                      }
                      style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: '12.5px' }}
                    />
                  </div>

                  {/* Foundations Sub-Filter Pills */}
                  {pickerTrack === 'foundations' && (
                    <div
                      style={{
                        padding: '0.45rem 0.55rem',
                        borderBottom: '1px solid rgb(var(--ink) / 0.08)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.3rem',
                        background: 'rgb(var(--surface-alt))',
                      }}
                    >
                      {FOUNDATION_SUBFILTERS.map((sf) => {
                        const active = foundationSubFilter === sf.id;
                        return (
                          <button
                            key={sf.id}
                            type="button"
                            onClick={() => setFoundationSubFilter(sf.id)}
                            className="ui-chip"
                            style={{
                              padding: '0.18rem 0.48rem',
                              fontSize: '10px',
                              fontWeight: active ? 800 : 600,
                              borderColor: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
                              background: active ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
                              color: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
                            }}
                          >
                            {sf.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Challenges List */}
                  <div style={{ overflowY: 'auto', padding: '0.45rem', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <button
                      type="button"
                      onClick={() => selectProblem('scratchpad')}
                      style={{
                        textAlign: 'left',
                        padding: '0.46rem 0.62rem',
                        borderRadius: '7px',
                        background: selectedId === 'scratchpad' ? 'rgb(var(--active-bg))' : 'rgb(var(--surface-alt))',
                        border: `1px solid ${selectedId === 'scratchpad' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.1)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '4px',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: 700 }}>Free C++ / Java / Python Scratchpad</div>
                        <div style={{ fontSize: '10px', color: 'rgb(var(--mute))' }}>Write any program with custom stdin</div>
                      </div>
                      <span className="ui-chip" style={{ fontSize: '9.5px', color: 'rgb(var(--accent2))', fontWeight: 700 }}>Sandbox</span>
                    </button>

                    {filteredPickerList.map((c, idx) => {
                      const active = c.problemId === selectedId;
                      const isDone = solvedIds.has(c.problemId);
                      const ds = difficultyColor(c.difficulty);
                      return (
                        <button
                          key={c.problemId}
                          type="button"
                          onClick={() => selectProblem(c.problemId)}
                          style={{
                            textAlign: 'left',
                            padding: '0.44rem 0.62rem',
                            borderRadius: '7px',
                            background: active ? 'rgb(var(--ink) / 0.08)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.5rem',
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: '12px', fontWeight: active ? 800 : 600, display: 'flex', alignItems: 'center', gap: '5px' }}>
                              {isDone && <CheckCircle2 size={12} style={{ color: 'rgb(var(--done-stroke))', flexShrink: 0 }} />}
                              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {idx + 1}. {c.title}
                              </span>
                            </div>
                            <div style={{ fontSize: '10px', color: 'rgb(var(--mute))' }}>{c.patternTitle}</div>
                          </div>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '4px', color: ds.text, background: ds.bg, flexShrink: 0 }}>
                            {c.difficulty}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Prev / Next quick switcher */}
          {activePosInTrack >= 0 && (
            <div style={{ display: 'inline-flex', gap: '2px', flexShrink: 0 }}>
              <button
                type="button"
                disabled={activePosInTrack <= 0}
                onClick={() => selectProblem(activeTrackList[activePosInTrack - 1].problemId)}
                className="nav-icon-btn"
                style={{ width: '28px', height: '28px', opacity: activePosInTrack <= 0 ? 0.35 : 1 }}
                title="Previous challenge"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                disabled={activePosInTrack >= activeTrackList.length - 1}
                onClick={() => selectProblem(activeTrackList[activePosInTrack + 1].problemId)}
                className="nav-icon-btn"
                style={{ width: '28px', height: '28px', opacity: activePosInTrack >= activeTrackList.length - 1 ? 0.35 : 1 }}
                title="Next challenge"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* Quick Jump Pills: 22 Patterns & OOP */}
          <div style={{ display: 'inline-flex', gap: '0.3rem', flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => {
                setPickerTrack('foundations');
                setFoundationSubFilter('logic-patterns');
                selectProblem('pat-01-rect-star');
              }}
              className="ui-chip"
              style={{
                padding: '0.26rem 0.55rem',
                fontSize: '10.5px',
                fontWeight: 700,
                borderColor: activeSpec?.patternId === 'logic-patterns' ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
                background: activeSpec?.patternId === 'logic-patterns' ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))',
                color: activeSpec?.patternId === 'logic-patterns' ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
              }}
              title="Jump to all 22 Striver Star & Number Patterns"
            >
              ★ 22 Patterns
            </button>
            <button
              type="button"
              onClick={() => {
                setPickerTrack('foundations');
                setFoundationSubFilter('complete-oop');
                selectProblem('fnd-oop-class');
              }}
              className="ui-chip"
              style={{
                padding: '0.26rem 0.55rem',
                fontSize: '10.5px',
                fontWeight: 700,
                borderColor: activeSpec?.patternId === 'complete-oop' ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
                background: activeSpec?.patternId === 'complete-oop' ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))',
                color: activeSpec?.patternId === 'complete-oop' ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
              }}
              title="Jump to Complete OOP coding challenges"
            >
              OOP Lab
            </button>
          </div>
        </div>

        {/* Right Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => onNavigate('/foundations')} className="nav-link" style={{ fontSize: '12px', padding: '0.28rem 0.55rem' }}>
            <Compass size={13} style={{ color: 'rgb(var(--done-stroke))' }} /> Foundations
          </button>
          <button type="button" onClick={() => onNavigate('/dsa')} className="nav-link" style={{ fontSize: '12px', padding: '0.28rem 0.55rem' }}>
            <Code2 size={13} style={{ color: 'rgb(var(--accent))' }} /> DSA
          </button>
          <button type="button" onClick={() => onNavigate('/code')} className="nav-link active" style={{ fontSize: '12px', padding: '0.28rem 0.55rem' }}>
            <Terminal size={13} /> Code Arena
          </button>
          <button type="button" onClick={() => onNavigate('/aptitude')} className="nav-link" style={{ fontSize: '12px', padding: '0.28rem 0.55rem' }}>
            <Sparkles size={13} style={{ color: 'rgb(var(--accent))' }} /> Aptitude
          </button>
          <button type="button" onClick={onToggleTheme} className="nav-icon-btn" aria-label="Toggle theme" title="Toggle light/dark theme">
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </header>

      {/* Main LeetCode Split-Pane Workspace */}
      <div className="coder-workspace">
        {/* LEFT PANE: Problem Statement, Visual Examples & Constraints */}
        <section
          className="ui-card coder-pane-scroll"
          style={{
            padding: '1.15rem 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: 'rgb(var(--surface))',
          }}
        >
          {/* Badges & Visual Studio Bridges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.38rem' }}>
              <span
                className="ui-chip"
                style={{ fontWeight: 700, color: diffStyle.text, background: diffStyle.bg, borderColor: diffStyle.border }}
              >
                {activeSpec ? activeDiff : 'Sandbox'}
              </span>
              {activeSpec && (
                <span
                  className="ui-chip"
                  style={{
                    fontWeight: 700,
                    color: activeSpec.track === 'foundations' ? 'rgb(var(--done-stroke))' : 'rgb(var(--accent2))',
                  }}
                >
                  {activeSpec.patternTitle}
                </span>
              )}
              {activeSpec && solvedIds.has(activeSpec.problemId) && (
                <span className="ui-chip" style={{ fontWeight: 700, color: 'rgb(var(--done-stroke))', background: 'rgb(var(--done-bg))', borderColor: 'rgb(var(--done-stroke) / 0.45)' }}>
                  <CheckCircle2 size={11} /> Solved
                </span>
              )}
            </div>

            {activeSpec?.foundationChapterId && (
              <button
                type="button"
                onClick={() => onNavigate(`/foundations/${activeSpec.foundationChapterId}`)}
                className="ui-chip"
                style={{
                  padding: '0.28rem 0.62rem',
                  fontWeight: 700,
                  borderColor: 'rgb(var(--done-stroke) / 0.45)',
                  background: 'rgb(var(--done-bg))',
                  color: 'rgb(var(--done-stroke))',
                }}
              >
                <Compass size={12} /> Visual Concept Lab <ArrowRight size={11} />
              </button>
            )}

            {!activeSpec?.foundationChapterId && linkedDsa && (
              <button
                type="button"
                onClick={() => onLaunchDsa(linkedDsa.id)}
                className="ui-chip"
                style={{
                  padding: '0.28rem 0.62rem',
                  fontWeight: 700,
                  borderColor: 'rgb(var(--accent) / 0.45)',
                  background: 'rgb(var(--active-bg))',
                  color: 'rgb(var(--accent))',
                }}
              >
                <Eye size={12} /> Watch Visual Stepper <ArrowRight size={11} />
              </button>
            )}
          </div>

          {/* Title & Companies */}
          <div>
            <h1 style={{ fontFamily: 'var(--font-hand)', fontSize: '1.42rem', fontWeight: 800, lineHeight: 1.2 }}>
              {activeSpec
                ? activeSpec.title
                : linkedDsa
                  ? linkedDsa.title
                  : 'Free Multi-Language Scratchpad'}
            </h1>
            {activeSpec?.companies && activeSpec.companies.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.45rem' }}>
                {activeSpec.companies.map((c) => (
                  <span key={c} className="ui-chip" style={{ fontSize: '10px', color: 'rgb(var(--mute))' }}>
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: 'rgb(var(--sketch))' }}>
            {activeSpec
              ? activeSpec.statement
              : linkedDsa
                ? linkedDsa.statement
                : 'Experiment freely in C++17, Java 17, or Python 3 using our zero-Docker cloud compiler. Provide optional standard input below and inspect live stdout, stderr, and compiler diagnostics.'}
          </p>

          {!activeSpec && linkedDsa && (
            <div
              className="sketch-border-soft"
              style={{
                padding: '0.75rem 0.9rem',
                background: 'rgb(var(--read-bg))',
                borderColor: 'rgb(var(--accent2) / 0.45)',
                fontSize: '12px',
                color: 'rgb(var(--sketch))',
                lineHeight: 1.5,
              }}
            >
              <strong style={{ color: 'rgb(var(--accent2))' }}>Free Run Mode:</strong> This problem is open in full stdin/stdout compiler mode. Pick any of the <strong>{CODING_CHALLENGES.length} Auto-Graded</strong> challenges (50 Foundations &amp; Star Patterns + 30 DSA) from the dropdown above!
            </div>
          )}

          {/* Examples (ASCII Art Pre-blocks for Patterns!) */}
          {activeSpec && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'rgb(var(--mute))', textTransform: 'uppercase' }}>
                {isPatternChallenge ? 'Visual Pattern Examples' : 'Examples'}
              </div>
              {activeSpec.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="sketch-border-soft"
                  style={{
                    padding: '0.75rem 0.9rem',
                    background: 'rgb(var(--paper))',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                  }}
                >
                  <div>
                    <strong style={{ color: 'rgb(var(--mute))' }}>Input: </strong>
                    <span>{ex.inputText}</span>
                  </div>
                  {isPatternChallenge ? (
                    <div>
                      <strong style={{ color: 'rgb(var(--done-stroke))' }}>Expected Pattern:</strong>
                      <pre
                        style={{
                          marginTop: '0.35rem',
                          padding: '0.65rem 0.85rem',
                          borderRadius: '7px',
                          background: 'rgb(var(--surface-alt))',
                          border: '1px solid rgb(var(--ink) / 0.1)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '13px',
                          lineHeight: 1.38,
                          letterSpacing: '0.03em',
                          whiteSpace: 'pre',
                          overflowX: 'auto',
                          color: 'rgb(var(--ink))',
                        }}
                      >
                        {ex.outputText}
                      </pre>
                    </div>
                  ) : (
                    <div>
                      <strong style={{ color: 'rgb(var(--done-stroke))' }}>Output: </strong>
                      <span>{ex.outputText}</span>
                    </div>
                  )}
                  {ex.explanation && (
                    <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '12px', color: 'rgb(var(--sketch))', marginTop: '2px' }}>
                      <strong>Explanation:</strong> {ex.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Constraints */}
          {activeSpec && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'rgb(var(--mute))', textTransform: 'uppercase' }}>
                Constraints &amp; Auto-Grader
              </div>
              <ul style={{ paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
                {activeSpec.constraints.map((c) => (
                  <li key={c} style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                    {c}
                  </li>
                ))}
              </ul>
              <div style={{ fontSize: '11.5px', color: 'rgb(var(--mute))', marginTop: '0.2rem' }}>
                Includes <strong>{activeSpec.sampleCases.length} sample</strong> +{' '}
                <strong>{activeSpec.hiddenCases.length} hidden</strong> test cases evaluated in one batched cloud run.
              </div>
            </div>
          )}
        </section>

        {/* RIGHT PANE: Editor (Top) + Testcase/Result Console (Bottom) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minHeight: 0 }}>
          {/* TOP RIGHT: CodeMirror 6 Editor Card */}
          <section
            className="sketch-border"
            style={{
              flex: '1.25 1 0',
              minHeight: '300px',
              background: 'rgb(var(--surface))',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Editor Toolbar */}
            <div
              style={{
                padding: '0.48rem 0.8rem',
                background: 'rgb(var(--surface-alt))',
                borderBottom: '1px solid rgb(var(--ink) / 0.1)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                {LANGUAGES.map((lang) => {
                  const active = language === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleLanguageChange(lang)}
                      style={{
                        padding: '0.28rem 0.7rem',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        fontWeight: active ? 800 : 600,
                        background: active ? 'rgb(var(--ink))' : 'transparent',
                        color: active ? 'rgb(var(--paper))' : 'rgb(var(--sketch))',
                        border: `1px solid ${active ? 'rgb(var(--ink))' : 'rgb(var(--ink) / 0.14)'}`,
                      }}
                    >
                      {LANGUAGE_META[lang].label}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setFontSize((s) => (s >= 16 ? 12.5 : s + 1.5))}
                  className="ui-chip"
                  style={{ padding: '0.26rem 0.5rem', fontSize: '10.5px' }}
                  title="Cycle editor font size"
                >
                  {fontSize}px
                </button>
                <button
                  type="button"
                  onClick={() => handleCodeChange(starterForCurrent)}
                  className="ui-chip"
                  style={{ padding: '0.26rem 0.55rem', fontSize: '11px' }}
                  title="Reset to starter template"
                >
                  <RotateCcw size={11} /> Reset
                </button>
                <button
                  type="button"
                  disabled={running !== null}
                  onClick={() => handleRun('sample')}
                  className="cc-btn-outline"
                  style={{ padding: '0.34rem 0.78rem', fontSize: '12px', opacity: running ? 0.6 : 1 }}
                  title="Run sample test cases (Ctrl+Enter / ⌘+Enter)"
                >
                  {running === 'sample' || running === 'scratch' ? <Loader2 size={13} /> : <Play size={13} />}
                  {isScratchpad ? 'Run Code' : 'Run'}
                </button>
                {!isScratchpad && (
                  <button
                    type="button"
                    disabled={running !== null}
                    onClick={() => handleRun('submit')}
                    className="cc-btn-solid"
                    style={{
                      padding: '0.34rem 0.85rem',
                      fontSize: '12px',
                      background: 'rgb(var(--done-stroke))',
                      color: '#fff',
                      opacity: running ? 0.6 : 1,
                    }}
                  >
                    {running === 'submit' ? <Loader2 size={13} /> : <Send size={12} />}
                    Submit
                  </button>
                )}
              </div>
            </div>

            {/* CodeMirror 6 Mount */}
            <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
              <CodeEditor
                value={code}
                language={language}
                theme={theme}
                fontSize={fontSize}
                onChange={handleCodeChange}
                onRunShortcut={() => handleRun('sample')}
              />
            </div>

            <div
              style={{
                padding: '0.32rem 0.8rem',
                borderTop: '1px solid rgb(var(--ink) / 0.08)',
                background: 'rgb(var(--surface-alt))',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                color: 'rgb(var(--mute))',
              }}
            >
              <span>
                {LANGUAGE_META[language].fileName} · Zero-Docker Cloud Sandbox · Draft auto-saved
              </span>
              <span>Ctrl/⌘ + Enter to Run</span>
            </div>
          </section>

          {/* BOTTOM RIGHT: Testcase & Result Console */}
          <section
            className="ui-card"
            style={{
              flex: '0.9 1 0',
              minHeight: '220px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              background: 'rgb(var(--surface))',
            }}
          >
            {/* Console Tabs */}
            <div
              style={{
                padding: '0.42rem 0.8rem',
                background: 'rgb(var(--surface-alt))',
                borderBottom: '1px solid rgb(var(--ink) / 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  onClick={() => setConsoleTab('testcases')}
                  style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: consoleTab === 'testcases' ? 800 : 600,
                    background: consoleTab === 'testcases' ? 'rgb(var(--surface))' : 'transparent',
                    color: consoleTab === 'testcases' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
                    border: consoleTab === 'testcases' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
                  }}
                >
                  {isScratchpad ? 'Custom Stdin' : 'Testcases'}
                </button>
                <button
                  type="button"
                  onClick={() => setConsoleTab('result')}
                  style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: consoleTab === 'result' ? 800 : 600,
                    background: consoleTab === 'result' ? 'rgb(var(--surface))' : 'transparent',
                    color: consoleTab === 'result' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
                    border: consoleTab === 'result' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
                  }}
                >
                  {isScratchpad ? 'Output Console' : 'Test Result'}
                </button>
              </div>

              {gradedResult && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))' }}>
                  {gradedResult.provider}{gradedResult.compilerId ? ` · ${gradedResult.compilerId}` : ''}
                </span>
              )}
            </div>

            {/* Console Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0.85rem 0.95rem' }}>
              {consoleTab === 'testcases' ? (
                isScratchpad || !activeSpec ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))', fontWeight: 700 }}>
                      STANDARD INPUT (STDIN) PASSED TO YOUR PROGRAM:
                    </label>
                    <textarea
                      value={scratchStdin}
                      onChange={(e) => setScratchStdin(e.target.value)}
                      rows={4}
                      placeholder="Enter custom input lines here..."
                      className="sketch-border-soft"
                      style={{
                        width: '100%',
                        padding: '0.6rem',
                        background: 'rgb(var(--paper))',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        outline: 'none',
                      }}
                    />
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {activeSpec.sampleCases.map((sc, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setUseCustomCase(false);
                            setSelectedCaseIdx(idx);
                          }}
                          className="ui-chip"
                          style={{
                            padding: '0.26rem 0.65rem',
                            fontWeight: !useCustomCase && selectedCaseIdx === idx ? 800 : 600,
                            borderColor: !useCustomCase && selectedCaseIdx === idx ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                            background: !useCustomCase && selectedCaseIdx === idx ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
                          }}
                        >
                          {sc.label || `Case ${idx + 1}`}
                        </button>
                      ))}
                      {!isPatternChallenge && (
                        <button
                          type="button"
                          onClick={() => setUseCustomCase(true)}
                          className="ui-chip"
                          style={{
                            padding: '0.26rem 0.65rem',
                            fontWeight: useCustomCase ? 800 : 600,
                            borderColor: useCustomCase ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.14)',
                            background: useCustomCase ? 'rgb(var(--read-bg))' : 'rgb(var(--paper))',
                            color: useCustomCase ? 'rgb(var(--accent2))' : 'rgb(var(--ink))',
                          }}
                        >
                          + Custom Case
                        </button>
                      )}
                    </div>

                    {useCustomCase && !isPatternChallenge ? (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', marginBottom: '4px' }}>
                            Args JSON [{activeSpec.signature.params.map((p) => p.name).join(', ')}]:
                          </div>
                          <input
                            type="text"
                            value={customArgsDraft}
                            onChange={(e) => setCustomArgsDraft(e.target.value)}
                            className="sketch-border-soft"
                            style={{ width: '100%', padding: '0.45rem 0.6rem', background: 'rgb(var(--paper))', fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                          />
                        </div>
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', marginBottom: '4px' }}>
                            Expected JSON:
                          </div>
                          <input
                            type="text"
                            value={customExpectedDraft}
                            onChange={(e) => setCustomExpectedDraft(e.target.value)}
                            className="sketch-border-soft"
                            style={{ width: '100%', padding: '0.45rem 0.6rem', background: 'rgb(var(--paper))', fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {activeSpec.signature.params.map((p, pIdx) => (
                          <div key={p.name} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))' }}>
                              {p.name} ({p.type}) =
                            </span>
                            <div style={{ padding: '0.42rem 0.65rem', borderRadius: '6px', background: 'rgb(var(--paper))', border: '1px solid rgb(var(--ink) / 0.1)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                              {JSON.stringify(activeSpec.sampleCases[selectedCaseIdx]?.args[pIdx])}
                            </div>
                          </div>
                        ))}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--done-stroke))' }}>
                            {isPatternChallenge ? 'Expected Pattern Output:' : 'Expected Output ='}
                          </span>
                          {isPatternChallenge ? (
                            <pre
                              style={{
                                padding: '0.55rem 0.75rem',
                                borderRadius: '6px',
                                background: 'rgb(var(--done-bg))',
                                border: '1px solid rgb(var(--done-stroke) / 0.35)',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '12.5px',
                                lineHeight: 1.35,
                                whiteSpace: 'pre',
                                overflowX: 'auto',
                              }}
                            >
                              {String(activeSpec.sampleCases[selectedCaseIdx]?.expected ?? '')}
                            </pre>
                          ) : (
                            <div style={{ padding: '0.42rem 0.65rem', borderRadius: '6px', background: 'rgb(var(--done-bg))', border: '1px solid rgb(var(--done-stroke) / 0.35)', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700 }}>
                              {JSON.stringify(activeSpec.sampleCases[selectedCaseIdx]?.expected)}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              ) : running ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '1.2rem 0', fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'rgb(var(--accent))' }}>
                  <Loader2 size={16} />
                  Compiling &amp; running {LANGUAGE_META[language].label} in cloud sandbox...
                </div>
              ) : isScratchpad ? (
                scratchResult ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '13px',
                          fontWeight: 800,
                          color:
                            !scratchResult.ok || scratchResult.compileError || scratchResult.exitCode !== 0
                              ? 'rgb(var(--dead-stroke))'
                              : 'rgb(var(--done-stroke))',
                        }}
                      >
                        {scratchResult.transportError
                          ? 'Execution Error'
                          : scratchResult.compileError
                            ? 'Compile Error'
                            : scratchResult.exitCode === 0
                              ? 'Executed Cleanly (Exit 0)'
                              : `Exited with Code ${scratchResult.exitCode}`}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))' }}>
                        {scratchResult.provider}
                        {scratchResult.runtimeMs !== undefined ? ` · ${scratchResult.runtimeMs} ms` : ''}
                      </span>
                    </div>

                    {scratchResult.transportError && (
                      <pre style={{ padding: '0.65rem', borderRadius: '7px', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))', fontFamily: 'var(--font-mono)', fontSize: '11.5px', whiteSpace: 'pre-wrap' }}>
                        {scratchResult.transportError}
                      </pre>
                    )}
                    {scratchResult.compileError && (
                      <pre style={{ padding: '0.65rem', borderRadius: '7px', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))', fontFamily: 'var(--font-mono)', fontSize: '11.5px', whiteSpace: 'pre-wrap' }}>
                        {scratchResult.compileError}
                      </pre>
                    )}
                    {scratchResult.stdout && (
                      <div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))', marginBottom: '3px' }}>STDOUT:</div>
                        <pre style={{ padding: '0.65rem', borderRadius: '7px', background: 'rgb(var(--paper))', border: '1px solid rgb(var(--ink) / 0.12)', fontFamily: 'var(--font-mono)', fontSize: '12px', whiteSpace: 'pre-wrap' }}>
                          {scratchResult.stdout}
                        </pre>
                      </div>
                    )}
                    {scratchResult.stderr && (
                      <div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--dead-stroke))', marginBottom: '3px' }}>STDERR:</div>
                        <pre style={{ padding: '0.65rem', borderRadius: '7px', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))', fontFamily: 'var(--font-mono)', fontSize: '11.5px', whiteSpace: 'pre-wrap' }}>
                          {scratchResult.stderr}
                        </pre>
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ padding: '1rem 0', fontSize: '12.5px', color: 'rgb(var(--mute))' }}>
                    Click <strong>Run Code</strong> (or press <strong>Ctrl/⌘ + Enter</strong>) to compile and execute in the cloud.
                  </div>
                )
              ) : gradedResult ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {/* Verdict Banner + Next Challenge shortcut on Accepted */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {gradedResult.verdict === 'Accepted' ? (
                        <CheckCircle2 size={18} style={{ color: 'rgb(var(--done-stroke))' }} />
                      ) : gradedResult.verdict === 'Wrong Answer' ? (
                        <XCircle size={18} style={{ color: 'rgb(var(--dead-stroke))' }} />
                      ) : (
                        <AlertTriangle size={18} style={{ color: 'rgb(var(--dead-stroke))' }} />
                      )}
                      <span
                        style={{
                          fontFamily: 'var(--font-hand)',
                          fontSize: '1.15rem',
                          fontWeight: 800,
                          color: gradedResult.verdict === 'Accepted' ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
                        }}
                      >
                        {gradedResult.verdict}
                      </span>
                      <span className="ui-chip" style={{ fontWeight: 700 }}>
                        {gradedResult.passedCount} / {gradedResult.totalCount} passed
                      </span>
                      {gradedResult.verdict === 'Accepted' && activePosInTrack >= 0 && activePosInTrack < activeTrackList.length - 1 && (
                        <button
                          type="button"
                          onClick={() => selectProblem(activeTrackList[activePosInTrack + 1].problemId)}
                          className="ui-chip"
                          style={{
                            padding: '0.24rem 0.6rem',
                            fontWeight: 800,
                            borderColor: 'rgb(var(--done-stroke))',
                            background: 'rgb(var(--done-bg))',
                            color: 'rgb(var(--done-stroke))',
                          }}
                        >
                          Next Challenge <ArrowRight size={11} />
                        </button>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.55rem', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgb(var(--mute))' }}>
                      {gradedResult.totalRuntimeMs !== undefined && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                          <Clock size={11} /> {gradedResult.totalRuntimeMs} ms
                        </span>
                      )}
                      {gradedResult.memoryKb !== undefined && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                          <Cpu size={11} /> {(gradedResult.memoryKb / 1024).toFixed(1)} MB
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Compiler / Fatal Runtime Error Box */}
                  {(gradedResult.compileError || (gradedResult.cases.length === 0 && gradedResult.runtimeError)) && (
                    <pre
                      style={{
                        padding: '0.7rem 0.85rem',
                        borderRadius: '8px',
                        background: 'rgb(var(--dead-bg))',
                        border: '1px solid rgb(var(--dead-stroke) / 0.45)',
                        color: 'rgb(var(--dead-stroke))',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        whiteSpace: 'pre-wrap',
                        overflowX: 'auto',
                      }}
                    >
                      {gradedResult.compileError || gradedResult.runtimeError}
                    </pre>
                  )}

                  {/* Per-case pills + Side-by-Side Diff (ASCII Pre for Patterns!) */}
                  {gradedResult.cases.length > 0 && (
                    <>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {gradedResult.cases.map((c) => {
                          const active = c.index === activeResultCaseIdx;
                          return (
                            <button
                              key={c.index}
                              type="button"
                              onClick={() => setActiveResultCaseIdx(c.index)}
                              className="ui-chip"
                              style={{
                                padding: '0.24rem 0.6rem',
                                fontWeight: active ? 800 : 600,
                                borderColor: active
                                  ? c.passed
                                    ? 'rgb(var(--done-stroke))'
                                    : 'rgb(var(--dead-stroke))'
                                  : 'rgb(var(--ink) / 0.14)',
                                background: c.passed ? 'rgb(var(--done-bg))' : 'rgb(var(--dead-bg))',
                                color: c.passed ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
                              }}
                            >
                              {c.passed ? '✓' : '✗'} Case {c.index + 1}
                            </button>
                          );
                        })}
                      </div>

                      {(() => {
                        const c = gradedResult.cases[activeResultCaseIdx];
                        if (!c) return null;
                        return (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                            <div>
                              <span style={{ fontSize: '10px', color: 'rgb(var(--mute))' }}>INPUT:</span>
                              <div style={{ padding: '0.4rem 0.6rem', borderRadius: '6px', background: 'rgb(var(--paper))', border: '1px solid rgb(var(--ink) / 0.1)', marginTop: '2px' }}>
                                {activeSpec?.signature.params
                                  .map((p, i) => `${p.name} = ${JSON.stringify(c.args[i])}`)
                                  .join(', ')}
                              </div>
                            </div>

                            {c.error ? (
                              <div style={{ padding: '0.5rem 0.65rem', borderRadius: '6px', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))' }}>
                                Runtime Error: {c.error}
                              </div>
                            ) : isPatternChallenge ? (
                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.6rem' }}>
                                <div>
                                  <span style={{ fontSize: '10px', color: c.passed ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))' }}>
                                    YOUR PATTERN:
                                  </span>
                                  <pre
                                    style={{
                                      padding: '0.55rem 0.7rem',
                                      borderRadius: '6px',
                                      background: c.passed ? 'rgb(var(--done-bg))' : 'rgb(var(--dead-bg))',
                                      border: `1px solid ${c.passed ? 'rgb(var(--done-stroke) / 0.4)' : 'rgb(var(--dead-stroke) / 0.4)'}`,
                                      marginTop: '3px',
                                      fontSize: '12.5px',
                                      lineHeight: 1.35,
                                      whiteSpace: 'pre',
                                      overflowX: 'auto',
                                    }}
                                  >
                                    {c.actualRaw || '(nothing printed)'}
                                  </pre>
                                </div>
                                <div>
                                  <span style={{ fontSize: '10px', color: 'rgb(var(--done-stroke))' }}>EXPECTED PATTERN:</span>
                                  <pre
                                    style={{
                                      padding: '0.55rem 0.7rem',
                                      borderRadius: '6px',
                                      background: 'rgb(var(--paper))',
                                      border: '1px solid rgb(var(--ink) / 0.14)',
                                      marginTop: '3px',
                                      fontSize: '12.5px',
                                      lineHeight: 1.35,
                                      whiteSpace: 'pre',
                                      overflowX: 'auto',
                                    }}
                                  >
                                    {String(c.expected ?? '')}
                                  </pre>
                                </div>
                              </div>
                            ) : (
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
                                <div>
                                  <span style={{ fontSize: '10px', color: c.passed ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))' }}>
                                    YOUR OUTPUT:
                                  </span>
                                  <div
                                    style={{
                                      padding: '0.4rem 0.6rem',
                                      borderRadius: '6px',
                                      background: c.passed ? 'rgb(var(--done-bg))' : 'rgb(var(--dead-bg))',
                                      border: `1px solid ${c.passed ? 'rgb(var(--done-stroke) / 0.4)' : 'rgb(var(--dead-stroke) / 0.4)'}`,
                                      marginTop: '2px',
                                      fontWeight: 700,
                                    }}
                                  >
                                    {c.actualRaw || '(empty)'}
                                  </div>
                                </div>
                                <div>
                                  <span style={{ fontSize: '10px', color: 'rgb(var(--done-stroke))' }}>EXPECTED:</span>
                                  <div style={{ padding: '0.4rem 0.6rem', borderRadius: '6px', background: 'rgb(var(--paper))', border: '1px solid rgb(var(--ink) / 0.1)', marginTop: '2px', fontWeight: 700 }}>
                                    {JSON.stringify(c.expected)}
                                  </div>
                                </div>
                              </div>
                            )}

                            {c.stdout && (
                              <div>
                                <span style={{ fontSize: '10px', color: 'rgb(var(--accent2))' }}>DEBUG STDOUT:</span>
                                <pre style={{ padding: '0.45rem 0.6rem', borderRadius: '6px', background: 'rgb(var(--read-bg))', marginTop: '2px', whiteSpace: 'pre-wrap' }}>
                                  {c.stdout}
                                </pre>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </>
                  )}
                </div>
              ) : (
                <div style={{ padding: '1rem 0', fontSize: '12.5px', color: 'rgb(var(--mute))' }}>
                  Run sample cases or click <strong>Submit</strong> to execute all visible + hidden tests in one cloud run!
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
