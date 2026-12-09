import React, { useState } from 'react';
import { BatteryCharging, Footprints, MessageCircle, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';

interface RobotObj {
  id: number;
  name: string;
  color: string;
  colorLabel: string;
  battery: number;
  steps: number;
  speech: string;
}

const COLOR_OPTIONS = [
  { label: 'Cobalt', hex: '#2563eb' },
  { label: 'Amber', hex: '#d97706' },
  { label: 'Emerald', hex: '#16a34a' },
  { label: 'Coral', hex: '#e11d48' },
];

const NAME_PRESETS = ['Nova', 'Bolt', 'Echo', 'Pixel', 'Atlas'];

const INITIAL_ROBOTS: RobotObj[] = [
  { id: 1, name: 'Nova', color: '#2563eb', colorLabel: 'Cobalt', battery: 80, steps: 0, speech: 'Born via Constructor!' },
  { id: 2, name: 'Bolt', color: '#d97706', colorLabel: 'Amber', battery: 60, steps: 0, speech: 'Independent state!' },
];

export const OopClassesPlayground: React.FC = () => {
  const [robots, setRobots] = useState<RobotObj[]>(INITIAL_ROBOTS);
  const [nextId, setNextId] = useState<number>(3);
  const [nameIdx, setNameIdx] = useState<number>(2);
  const [colorIdx, setColorIdx] = useState<number>(2);
  const [startBat, setStartBat] = useState<number>(100);
  const [selfHighlight, setSelfHighlight] = useState<{ id: number; text: string } | null>(null);

  const handleStamp = () => {
    if (robots.length >= 3) return;
    const chosenName = NAME_PRESETS[nameIdx % NAME_PRESETS.length];
    const chosenColor = COLOR_OPTIONS[colorIdx % COLOR_OPTIONS.length];
    const created: RobotObj = {
      id: nextId,
      name: chosenName,
      color: chosenColor.hex,
      colorLabel: chosenColor.label,
      battery: startBat,
      steps: 0,
      speech: `Constructor set me to ${startBat}%!`,
    };
    setRobots((prev) => [...prev, created]);
    setSelfHighlight({
      id: created.id,
      text: `Constructor stamped NEW Object #${created.id} (${created.name}) with its own private battery locker (${startBat}%)!`,
    });
    setNextId((id) => id + 1);
    setNameIdx((i) => (i + 1) % NAME_PRESETS.length);
    setColorIdx((i) => (i + 1) % COLOR_OPTIONS.length);
  };

  const triggerAction = (robot: RobotObj, action: 'walk' | 'charge' | 'greet') => {
    setRobots((prev) =>
      prev.map((r) => {
        if (r.id !== robot.id) return r;
        if (action === 'walk') {
          if (r.battery < 20) return { ...r, speech: 'Too low! Charge me first.' };
          return { ...r, battery: r.battery - 20, steps: r.steps + 1, speech: `Walked step #${r.steps + 1}!` };
        }
        if (action === 'charge') {
          const next = Math.min(100, r.battery + 30);
          return { ...r, battery: next, speech: `Recharged to ${next}%!` };
        }
        return { ...r, speech: `Hi! My SELF is ${r.name} (${r.colorLabel}).` };
      })
    );
    setSelfHighlight({
      id: robot.id,
      text: `SELF / THIS pointed strictly to Object #${robot.id} (${robot.name}) — every other robot stayed untouched!`,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Top SELF / Constructor Trace Banner */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.6rem',
          padding: '0.65rem 0.9rem',
          borderRadius: '8px',
          background: selfHighlight ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))',
          border: `1px solid ${selfHighlight ? 'rgb(var(--done-stroke) / 0.45)' : 'rgb(var(--ink) / 0.1)'}`,
        }}
      >
        <span style={{ fontSize: '12.5px', fontWeight: 600, color: selfHighlight ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={13} />
          {selfHighlight
            ? selfHighlight.text
            : 'Click Walk on Nova or stamp a fresh Robot via Constructor to see independent Object state!'}
        </span>
        <button
          type="button"
          onClick={() => {
            setRobots(INITIAL_ROBOTS);
            setSelfHighlight(null);
          }}
          className="ui-chip"
          style={{ padding: '0.28rem 0.6rem' }}
        >
          <RotateCcw size={11} /> Reset
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', alignItems: 'start' }}>
        {/* Left: CLASS Blueprint + Constructor */}
        <div
          className="sketch-border-soft"
          style={{
            padding: '1rem',
            background: 'rgb(var(--read-bg))',
            borderColor: 'rgb(var(--accent2))',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent2))' }}>
              CLASS (SINGLE REUSABLE BLUEPRINT)
            </span>
            <h4 style={{ fontFamily: 'var(--font-hand)', fontSize: '20px', marginTop: '0.15rem' }}>
              Robot Blueprint
            </h4>
          </div>

          <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <div><strong>Attributes (Each Object’s Own Data):</strong> Name, Color, Battery, Steps</div>
            <div><strong>Methods (Shared Actions):</strong> Walk (−20%), Charge (+30%), Greet</div>
          </div>

          <div
            style={{
              padding: '0.8rem',
              borderRadius: '8px',
              background: 'rgb(var(--surface))',
              border: '1px solid rgb(var(--ink) / 0.14)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'rgb(var(--accent))' }}>
              CONSTRUCTOR INPUTS (BIRTH SETUP)
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
              {NAME_PRESETS.map((nm, i) => (
                <button
                  key={nm}
                  type="button"
                  onClick={() => setNameIdx(i)}
                  className="ui-chip"
                  style={{
                    padding: '0.2rem 0.52rem',
                    fontWeight: nameIdx === i ? 800 : 500,
                    borderColor: nameIdx === i ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.14)',
                  }}
                >
                  {nm}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                {COLOR_OPTIONS.map((c, i) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setColorIdx(i)}
                    aria-label={c.label}
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '999px',
                      background: c.hex,
                      border: colorIdx === i ? '3px solid rgb(var(--ink))' : '2px solid transparent',
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', color: 'rgb(var(--mute))' }}>Battery:</span>
                {[60, 80, 100].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setStartBat(b)}
                    className="ui-chip"
                    style={{
                      padding: '0.16rem 0.42rem',
                      fontWeight: startBat === b ? 800 : 500,
                      borderColor: startBat === b ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
                    }}
                  >
                    {b}%
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleStamp}
              disabled={robots.length >= 3}
              className="cc-btn-solid"
              style={{ padding: '0.44rem 0.85rem', fontSize: '12px', justifyContent: 'center', opacity: robots.length >= 3 ? 0.5 : 1 }}
            >
              <Plus size={14} /> {robots.length >= 3 ? 'Max 3 Stamped Objects' : 'Run Constructor → Stamp Object'}
            </button>
          </div>
        </div>

        {/* Right: Stamped Independent OBJECTS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--mute))' }}>
            STAMPED OBJECTS IN MEMORY ({robots.length})
          </div>

          {robots.map((robot) => {
            const isHighlighted = selfHighlight?.id === robot.id;
            return (
              <div
                key={robot.id}
                className="sketch-border-soft"
                style={{
                  padding: '0.85rem',
                  background: isHighlighted ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
                  borderColor: isHighlighted ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                  transition: 'all 180ms ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '9px',
                        background: robot.color,
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 800,
                        fontSize: '13.5px',
                      }}
                    >
                      {robot.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '14px' }}>
                        {robot.name}{' '}
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))', fontWeight: 600 }}>
                          Object #{robot.id} · {robot.steps} steps
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))' }}>"{robot.speech}"</div>
                    </div>
                  </div>
                  {robots.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setRobots((p) => p.filter((x) => x.id !== robot.id))}
                      className="ui-chip"
                      style={{ padding: '0.24rem 0.45rem' }}
                      aria-label={`Remove ${robot.name}`}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', minWidth: '56px' }}>
                    Battery
                  </span>
                  <div style={{ flex: 1, height: '10px', borderRadius: '999px', background: 'rgb(var(--surface))', border: '1px solid rgb(var(--ink) / 0.14)', overflow: 'hidden' }}>
                    <div style={{ width: `${robot.battery}%`, height: '100%', background: robot.battery <= 20 ? 'rgb(var(--dead-stroke))' : robot.color, transition: 'width 200ms ease' }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 800, minWidth: '34px', textAlign: 'right' }}>
                    {robot.battery}%
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button type="button" onClick={() => triggerAction(robot, 'walk')} className="ui-chip" style={{ padding: '0.28rem 0.6rem', fontWeight: 700 }}>
                    <Footprints size={12} /> Walk (−20%)
                  </button>
                  <button type="button" onClick={() => triggerAction(robot, 'charge')} className="ui-chip" style={{ padding: '0.28rem 0.6rem', fontWeight: 700 }}>
                    <BatteryCharging size={12} /> Charge (+30%)
                  </button>
                  <button type="button" onClick={() => triggerAction(robot, 'greet')} className="ui-chip" style={{ padding: '0.28rem 0.6rem', fontWeight: 700 }}>
                    <MessageCircle size={12} /> Greet
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
