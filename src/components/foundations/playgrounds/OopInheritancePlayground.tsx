import React, { useState } from 'react';
import { Layers, RotateCcw, Sparkles } from 'lucide-react';

export const OopInheritancePlayground: React.FC = () => {
  const [tab, setTab] = useState<'tree' | 'composition'>('tree');

  // Tab 1: Inheritance + Overriding
  const [highlightedTrait, setHighlightedTrait] = useState<string>('Speed');
  const [testRefuel, setTestRefuel] = useState<boolean>(false);

  // Tab 2: Composition (HAS-A) Builder
  const [movement, setMovement] = useState<string>('Wheels (Fast Road)');
  const [power, setPower] = useState<string>('Solar Panel (Clean)');
  const [tool, setTool] = useState<string>('HD Camera (Scout)');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Sub-mode switcher */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
        <div
          style={{
            display: 'inline-flex',
            padding: '3px',
            borderRadius: '8px',
            background: 'rgb(var(--surface-alt))',
            border: '1px solid rgb(var(--ink) / 0.1)',
          }}
        >
          <button
            type="button"
            onClick={() => setTab('tree')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'tree' ? 700 : 500,
              background: tab === 'tree' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'tree' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'tree' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Parent → Child &amp; Overriding
          </button>
          <button
            type="button"
            onClick={() => setTab('composition')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'composition' ? 700 : 500,
              background: tab === 'composition' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'composition' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'composition' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Composition (HAS-A Modules)
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setHighlightedTrait('Speed');
            setTestRefuel(false);
            setMovement('Wheels (Fast Road)');
            setPower('Solar Panel (Clean)');
            setTool('HD Camera (Scout)');
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'tree' ? (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
              Click any Parent trait to watch it flow down — or test <strong>Method Overriding</strong> on <strong>Refuel()</strong>!
            </span>
            <button
              type="button"
              onClick={() => {
                setHighlightedTrait('Refuel()');
                setTestRefuel((v) => !v);
              }}
              className="cc-btn-solid"
              style={{ padding: '0.38rem 0.85rem', fontSize: '12px' }}
            >
              <Sparkles size={13} /> {testRefuel ? 'Hide Override Output' : 'Run Refuel() on All'}
            </button>
          </div>

          {/* Parent Blueprint */}
          <div
            style={{
              maxWidth: '460px',
              width: '100%',
              margin: '0 auto',
              padding: '0.85rem 1rem',
              borderRadius: '10px',
              border: '2px solid rgb(var(--accent2))',
              background: 'rgb(var(--read-bg))',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent2))' }}>
              PARENT BLUEPRINT · VEHICLE
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              {['Speed', 'Brake()', 'Refuel()'].map((trait) => (
                <button
                  key={trait}
                  type="button"
                  onClick={() => setHighlightedTrait(trait)}
                  className="ui-chip"
                  style={{
                    padding: '0.26rem 0.65rem',
                    fontWeight: 800,
                    borderColor: highlightedTrait === trait ? 'rgb(var(--accent))' : 'rgb(var(--accent2))',
                    background: highlightedTrait === trait ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                    color: highlightedTrait === trait ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                  }}
                >
                  {trait}
                </button>
              ))}
            </div>
            {testRefuel && (
              <div style={{ marginTop: '0.55rem', fontSize: '12px', fontWeight: 700, color: 'rgb(var(--accent2))' }}>
                Default Refuel() → "Pour Gasoline into tank"
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'rgb(var(--mute))' }}>
            ↙ IS-A Vehicle (inherits automatically) ↘
          </div>

          {/* Two Children */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.8rem' }}>
            {[
              {
                name: 'Electric Car',
                unique: ['+ Battery Pack', '+ Autopilot'],
                overrideRefuel: 'OVERRIDDEN Refuel() → "Plug into Fast Charger ⚡"',
              },
              {
                name: 'Bicycle',
                unique: ['+ Pedals', '+ Handlebar Bell'],
                overrideRefuel: 'OVERRIDDEN Refuel() → "Rider drinks water & pedals!"',
              },
            ].map((child) => (
              <div
                key={child.name}
                style={{
                  padding: '0.9rem',
                  borderRadius: '10px',
                  border: '2px solid rgb(var(--ink) / 0.16)',
                  background: 'rgb(var(--surface))',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '14.5px' }}>{child.name}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {['Speed', 'Brake()', 'Refuel()'].map((t) => {
                    const isOverridden = t === 'Refuel()';
                    return (
                      <span
                        key={t}
                        className="ui-chip"
                        style={{
                          fontWeight: 700,
                          borderColor:
                            highlightedTrait === t
                              ? 'rgb(var(--accent))'
                              : isOverridden
                                ? 'rgb(var(--gold-stroke))'
                                : 'rgb(var(--accent2) / 0.45)',
                          background:
                            highlightedTrait === t
                              ? 'rgb(var(--active-bg))'
                              : isOverridden
                                ? 'rgb(var(--gold-bg))'
                                : 'rgb(var(--read-bg))',
                          color: highlightedTrait === t ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                        }}
                      >
                        {t} {isOverridden ? '(custom)' : '(inherited)'}
                      </span>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {child.unique.map((u) => (
                    <span
                      key={u}
                      className="ui-chip"
                      style={{
                        fontWeight: 700,
                        borderColor: 'rgb(var(--done-stroke))',
                        background: 'rgb(var(--done-bg))',
                        color: 'rgb(var(--done-stroke))',
                      }}
                    >
                      {u}
                    </span>
                  ))}
                </div>
                {testRefuel && (
                  <div
                    style={{
                      padding: '0.45rem 0.65rem',
                      borderRadius: '6px',
                      background: 'rgb(var(--gold-bg))',
                      border: '1px solid rgb(var(--gold-stroke))',
                      fontSize: '11.5px',
                      fontWeight: 700,
                    }}
                  >
                    {child.overrideRefuel}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
            <strong>Composition ("HAS-A")</strong> snaps independent parts together without creating rigid parent-child trees. Swap any module live:
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.7rem' }}>
            {[
              {
                label: 'HAS-A Movement Part',
                value: movement,
                set: setMovement,
                options: ['Wheels (Fast Road)', 'Wings (Flies High)', 'Treads (Climbs Rocks)'],
              },
              {
                label: 'HAS-A Power Part',
                value: power,
                set: setPower,
                options: ['Solar Panel (Clean)', 'Lithium Pack (Turbo)', 'Hydro Cell (Long Range)'],
              },
              {
                label: 'HAS-A Tool Part',
                value: tool,
                set: setTool,
                options: ['HD Camera (Scout)', 'Laser Welder (Repair)', 'Grabber Claw (Lift)'],
              },
            ].map((slot) => (
              <div key={slot.label} style={{ padding: '0.75rem', borderRadius: '9px', background: 'rgb(var(--surface))', border: '1px solid rgb(var(--ink) / 0.14)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent2))' }}>
                  {slot.label}
                </div>
                {slot.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => slot.set(opt)}
                    className="ui-chip"
                    style={{
                      justifyContent: 'flex-start',
                      padding: '0.3rem 0.55rem',
                      fontWeight: slot.value === opt ? 800 : 500,
                      borderColor: slot.value === opt ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.12)',
                      background: slot.value === opt ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
                      color: slot.value === opt ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink))',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '0.8rem 1rem',
              borderRadius: '9px',
              border: '2px solid rgb(var(--done-stroke))',
              background: 'rgb(var(--done-bg))',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '13px',
              fontWeight: 700,
              color: 'rgb(var(--done-stroke))',
            }}
          >
            <Layers size={16} />
            Assembled Custom Drone = [ {movement} ] + [ {power} ] + [ {tool} ] — zero messy subclass explosion!
          </div>
        </div>
      )}
    </div>
  );
};
