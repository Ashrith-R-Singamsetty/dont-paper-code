import React, { useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Shield, ShieldAlert, ShieldOff, XCircle } from 'lucide-react';

interface ErrorScenario {
  id: string;
  label: string;
  riskyAction: string;
  fails: boolean;
  errorTitle?: string;
  catchRecovery?: string;
  successResult?: string;
}

const SCENARIOS: ErrorScenario[] = [
  {
    id: 'safe-divide',
    label: 'Divide 100 ÷ 4 (Safe)',
    riskyAction: 'Open calculator & divide 100 by 4',
    fails: false,
    successResult: 'Result = 25 cleanly! Catch net is skipped.',
  },
  {
    id: 'zero-divide',
    label: 'Divide 100 ÷ 0 (Error!)',
    riskyAction: 'Attempt dividing 100 by 0',
    fails: true,
    errorTitle: 'Zero Division Error!',
    catchRecovery: 'Caught! Show friendly message "Cannot divide by zero" and return safe fallback.',
  },
  {
    id: 'missing-file',
    label: 'Open Missing File (Error!)',
    riskyAction: 'Open "budget.csv" from disk',
    fails: true,
    errorTitle: 'File Not Found Error!',
    catchRecovery: 'Caught! Create a blank default budget file so the user loses no work.',
  },
  {
    id: 'bad-age',
    label: 'Validate Age = −5 (Guard)',
    riskyAction: 'Check rule: Age must be ≥ 0',
    fails: true,
    errorTitle: 'Invalid Input Value Error!',
    catchRecovery: 'Caught! Ask user to enter a valid non-negative age instead of saving corrupt data.',
  },
];

export const ErrorHandlingPlayground: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState<number>(1);
  const [safetyNetOn, setSafetyNetOn] = useState<boolean>(true);
  const [hasRun, setHasRun] = useState<boolean>(true);

  const scenario = SCENARIOS[scenarioIdx];
  const crashed = hasRun && scenario.fails && !safetyNetOn;
  const caught = hasRun && scenario.fails && safetyNetOn;
  const succeeded = hasRun && !scenario.fails;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Scenario buttons & Safety Net Toggle */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {SCENARIOS.map((sc, idx) => {
            const active = idx === scenarioIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setHasRun(true);
                }}
                className="ui-chip"
                style={{
                  padding: '0.35rem 0.72rem',
                  fontSize: '12px',
                  fontWeight: 700,
                  borderColor: active ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                  background: active ? 'rgb(var(--active-bg))' : 'rgb(var(--paper))',
                  color: active ? 'rgb(var(--accent))' : 'rgb(var(--sketch))',
                }}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setSafetyNetOn((v) => !v);
            setHasRun(true);
          }}
          className="ui-chip"
          style={{
            padding: '0.36rem 0.78rem',
            fontSize: '12px',
            fontWeight: 800,
            borderColor: safetyNetOn ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
            background: safetyNetOn ? 'rgb(var(--done-bg))' : 'rgb(var(--dead-bg))',
            color: safetyNetOn ? 'rgb(var(--done-stroke))' : 'rgb(var(--dead-stroke))',
          }}
        >
          {safetyNetOn ? <Shield size={13} /> : <ShieldOff size={13} />}
          Try / Catch Net: {safetyNetOn ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Visual Execution Chambers */}
      <div
        className="sketch-border-soft"
        style={{
          padding: '1.1rem',
          background: 'rgb(var(--paper))',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '0.85rem',
        }}
      >
        {/* 1. TRY CHAMBER */}
        <div
          style={{
            padding: '0.9rem',
            borderRadius: '10px',
            border: `2px solid ${
              !hasRun
                ? 'rgb(var(--ink) / 0.16)'
                : scenario.fails
                  ? 'rgb(var(--dead-stroke))'
                  : 'rgb(var(--done-stroke))'
            }`,
            background: !hasRun
              ? 'rgb(var(--surface))'
              : scenario.fails
                ? 'rgb(var(--dead-bg))'
                : 'rgb(var(--done-bg))',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'rgb(var(--mute))' }}>
            1. TRY (RISKY ZONE)
          </span>
          <div style={{ fontWeight: 700, fontSize: '13px' }}>{scenario.riskyAction}</div>
          <div style={{ fontSize: '12px', color: scenario.fails ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))', fontWeight: 700 }}>
            {hasRun
              ? scenario.fails
                ? `⚡ Raised: ${scenario.errorTitle}`
                : `✓ ${scenario.successResult}`
              : 'Waiting to run...'}
          </div>
        </div>

        {/* 2. CATCH OR CRASH CHAMBER */}
        <div
          style={{
            padding: '0.9rem',
            borderRadius: '10px',
            border: `2px solid ${
              crashed
                ? 'rgb(var(--dead-stroke))'
                : caught
                  ? 'rgb(var(--accent))'
                  : 'rgb(var(--ink) / 0.14)'
            }`,
            background: crashed
              ? 'rgb(var(--dead-bg))'
              : caught
                ? 'rgb(var(--active-bg))'
                : 'rgb(var(--surface))',
            opacity: succeeded ? 0.55 : 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              fontWeight: 800,
              color: crashed ? 'rgb(var(--dead-stroke))' : caught ? 'rgb(var(--accent))' : 'rgb(var(--mute))',
            }}
          >
            {safetyNetOn ? '2. CATCH (SAFETY NET)' : '2. NO SAFETY NET'}
          </span>

          {crashed ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 800, color: 'rgb(var(--dead-stroke))', fontSize: '13px' }}>
                <XCircle size={15} /> PROGRAM CRASHED!
              </div>
              <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))' }}>
                With Try/Catch turned OFF, the error bubbled all the way out and killed the entire app!
              </div>
            </>
          ) : caught ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 800, color: 'rgb(var(--accent))', fontSize: '13px' }}>
                <ShieldAlert size={15} /> Error Safely Caught
              </div>
              <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))' }}>{scenario.catchRecovery}</div>
            </>
          ) : (
            <div style={{ fontSize: '12px', color: 'rgb(var(--mute))' }}>
              Skipped cleanly because no error occurred inside Try!
            </div>
          )}
        </div>

        {/* 3. FINALLY CLEANUP CHAMBER */}
        <div
          style={{
            padding: '0.9rem',
            borderRadius: '10px',
            border: `2px solid ${
              safetyNetOn && hasRun ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.14)'
            }`,
            background: safetyNetOn && hasRun ? 'rgb(var(--read-bg))' : 'rgb(var(--surface))',
            opacity: crashed ? 0.4 : 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'rgb(var(--accent2))' }}>
            3. FINALLY (ALWAYS RUNS)
          </span>
          <div style={{ fontWeight: 700, fontSize: '13px' }}>Close open files &amp; release locks</div>
          <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))' }}>
            {crashed
              ? 'Never reached cleanly because program crashed unhandled!'
              : 'Executed automatically whether Try succeeded OR Catch ran!'}
          </div>
        </div>
      </div>

      {/* Outcome Bar */}
      <div
        style={{
          padding: '0.7rem 0.95rem',
          borderRadius: '8px',
          background: crashed ? 'rgb(var(--dead-bg))' : 'rgb(var(--done-bg))',
          border: `1px solid ${crashed ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          fontSize: '12.5px',
          fontWeight: 700,
          color: crashed ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          {crashed ? <XCircle size={15} /> : <CheckCircle2 size={15} />}
          {crashed
            ? 'Final Outcome: App terminated abruptly. Flip Safety Net ON above to protect it!'
            : 'Final Outcome: App stayed alive, cleaned up resources, and continued serving the user.'}
        </span>

        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={() => setHasRun(true)}
            className="ui-chip"
            style={{ padding: '0.28rem 0.6rem', fontWeight: 700 }}
          >
            <Play size={11} /> Re-Run
          </button>
          <button
            type="button"
            onClick={() => {
              setScenarioIdx(1);
              setSafetyNetOn(true);
              setHasRun(true);
            }}
            className="ui-chip"
            style={{ padding: '0.28rem 0.6rem' }}
          >
            <RotateCcw size={11} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
};
