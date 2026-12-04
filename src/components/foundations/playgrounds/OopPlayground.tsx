import React, { useState } from 'react';
import {
  BatteryCharging,
  Eye,
  EyeOff,
  Footprints,
  Lock,
  MessageCircle,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trash2,
} from 'lucide-react';

interface RobotInstance {
  id: number;
  name: string;
  color: string;
  colorLabel: string;
  battery: number;
  steps: number;
  speech: string;
}

const COLOR_OPTIONS = [
  { label: 'Amber', hex: '#d97706' },
  { label: 'Cobalt', hex: '#2563eb' },
  { label: 'Emerald', hex: '#16a34a' },
  { label: 'Coral', hex: '#e11d48' },
];

const NAME_PRESETS = ['Nova', 'Bolt', 'Echo', 'Pixel', 'Atlas'];

const INITIAL_ROBOTS: RobotInstance[] = [
  { id: 1, name: 'Nova', color: '#2563eb', colorLabel: 'Cobalt', battery: 80, steps: 0, speech: 'Ready!' },
  { id: 2, name: 'Bolt', color: '#d97706', colorLabel: 'Amber', battery: 60, steps: 0, speech: 'Beep!' },
];

type PillarKey = 'encapsulation' | 'inheritance' | 'polymorphism' | 'abstraction';

export const OopPlayground: React.FC = () => {
  const [tab, setTab] = useState<'factory' | 'pillars'>('factory');

  // Factory state
  const [robots, setRobots] = useState<RobotInstance[]>(INITIAL_ROBOTS);
  const [nextId, setNextId] = useState<number>(3);
  const [draftNameIdx, setDraftNameIdx] = useState<number>(2);
  const [draftColorIdx, setDraftColorIdx] = useState<number>(2);

  // Pillars state
  const [pillar, setPillar] = useState<PillarKey>('encapsulation');

  // Encapsulation state
  const [balance, setBalance] = useState<number>(250);
  const [vaultNote, setVaultNote] = useState<string>('Try tampering directly vs. using the safe public Deposit/Withdraw controls.');
  const [tamperBlocked, setTamperBlocked] = useState<boolean>(false);

  // Inheritance state
  const [highlightedTrait, setHighlightedTrait] = useState<string>('Move()');

  // Polymorphism state
  const [polyActive, setPolyActive] = useState<boolean>(false);

  // Abstraction state
  const [xrayOn, setXrayOn] = useState<boolean>(false);
  const [carSpeed, setCarSpeed] = useState<number>(0);

  const handleStampRobot = () => {
    if (robots.length >= 3) return;
    const chosenName = NAME_PRESETS[draftNameIdx % NAME_PRESETS.length];
    const chosenColor = COLOR_OPTIONS[draftColorIdx % COLOR_OPTIONS.length];
    setRobots((prev) => [
      ...prev,
      {
        id: nextId,
        name: chosenName,
        color: chosenColor.hex,
        colorLabel: chosenColor.label,
        battery: 100,
        steps: 0,
        speech: `Hi, I'm ${chosenName}!`,
      },
    ]);
    setNextId((id) => id + 1);
    setDraftNameIdx((i) => (i + 1) % NAME_PRESETS.length);
    setDraftColorIdx((i) => (i + 1) % COLOR_OPTIONS.length);
  };

  const actOnRobot = (id: number, action: 'walk' | 'charge' | 'greet') => {
    setRobots((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        if (action === 'walk') {
          if (r.battery < 20) return { ...r, speech: 'Low battery! Charge me.' };
          return { ...r, battery: r.battery - 20, steps: r.steps + 1, speech: `Walked step #${r.steps + 1}!` };
        }
        if (action === 'charge') {
          const nextBat = Math.min(100, r.battery + 30);
          return { ...r, battery: nextBat, speech: `Charged to ${nextBat}%!` };
        }
        return { ...r, speech: `Hello from ${r.name} (${r.colorLabel})!` };
      })
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Sub-mode switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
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
            onClick={() => setTab('factory')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'factory' ? 700 : 500,
              background: tab === 'factory' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'factory' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'factory' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Class Blueprint → Objects
          </button>
          <button
            type="button"
            onClick={() => setTab('pillars')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'pillars' ? 700 : 500,
              background: tab === 'pillars' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'pillars' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'pillars' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. The 4 OOP Pillars
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setRobots(INITIAL_ROBOTS);
            setBalance(250);
            setTamperBlocked(false);
            setPolyActive(false);
            setCarSpeed(0);
            setXrayOn(false);
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'factory' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', alignItems: 'start' }}>
          {/* Class Blueprint Card */}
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
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, color: 'rgb(var(--accent2))', textTransform: 'uppercase' }}>
                CLASS (Shared Blueprint)
              </span>
              <h4 style={{ margin: '0.15rem 0 0', fontFamily: 'var(--font-hand)', fontSize: '20px' }}>
                Robot Blueprint
              </h4>
            </div>

            <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div>
                <strong>Data (Attributes):</strong> Name, Paint Color, Battery %, Steps
              </div>
              <div>
                <strong>Actions (Methods):</strong> Walk (−20%), Charge (+30%), Greet
              </div>
            </div>

            {/* Customize & Stamp new Object */}
            <div
              style={{
                padding: '0.75rem',
                borderRadius: '8px',
                background: 'rgb(var(--surface))',
                border: '1px solid rgb(var(--ink) / 0.12)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
              }}
            >
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'rgb(var(--sketch))' }}>
                Pick traits for a new Robot Object:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {NAME_PRESETS.map((nm, idx) => (
                  <button
                    key={nm}
                    type="button"
                    onClick={() => setDraftNameIdx(idx)}
                    className="ui-chip"
                    style={{
                      padding: '0.2rem 0.52rem',
                      fontSize: '11px',
                      fontWeight: draftNameIdx === idx ? 800 : 500,
                      borderColor: draftNameIdx === idx ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.15)',
                    }}
                  >
                    {nm}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                {COLOR_OPTIONS.map((c, idx) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setDraftColorIdx(idx)}
                    aria-label={c.label}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '999px',
                      background: c.hex,
                      border: draftColorIdx === idx ? '3px solid rgb(var(--ink))' : '2px solid transparent',
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleStampRobot}
                disabled={robots.length >= 3}
                className="cc-btn-solid"
                style={{ padding: '0.44rem 0.85rem', fontSize: '12px', justifyContent: 'center', opacity: robots.length >= 3 ? 0.5 : 1 }}
              >
                <Plus size={14} /> {robots.length >= 3 ? 'Max 3 Robots Stamped' : 'Stamp New Robot Object'}
              </button>
            </div>
          </div>

          {/* Stamped Objects Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--mute))', textTransform: 'uppercase' }}>
              OBJECTS ({robots.length} Independent Instances — each owns its own battery!)
            </div>

            {robots.map((robot) => (
              <div
                key={robot.id}
                className="sketch-border-soft"
                style={{
                  padding: '0.85rem',
                  background: 'rgb(var(--paper))',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    {/* Mini Robot Badge */}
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
                        fontSize: '14px',
                        flexShrink: 0,
                      }}
                    >
                      {robot.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '14px', color: 'rgb(var(--ink))' }}>
                        {robot.name}{' '}
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', fontWeight: 500 }}>
                          · {robot.steps} steps
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))' }}>"{robot.speech}"</div>
                    </div>
                  </div>

                  {robots.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setRobots((prev) => prev.filter((r) => r.id !== robot.id))}
                      className="ui-chip"
                      style={{ padding: '0.25rem 0.45rem' }}
                      aria-label={`Remove ${robot.name}`}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>

                {/* Independent Battery Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', minWidth: '58px' }}>
                    Battery
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: '10px',
                      borderRadius: '999px',
                      background: 'rgb(var(--surface-alt))',
                      overflow: 'hidden',
                      border: '1px solid rgb(var(--ink) / 0.12)',
                    }}
                  >
                    <div
                      style={{
                        width: `${robot.battery}%`,
                        height: '100%',
                        background: robot.battery <= 20 ? 'rgb(var(--dead-stroke))' : robot.color,
                        transition: 'width 200ms ease',
                      }}
                    />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 800, minWidth: '34px', textAlign: 'right' }}>
                    {robot.battery}%
                  </span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => actOnRobot(robot.id, 'walk')}
                    className="ui-chip"
                    style={{ padding: '0.28rem 0.6rem', fontSize: '11.5px', fontWeight: 700 }}
                  >
                    <Footprints size={12} /> Walk (−20%)
                  </button>
                  <button
                    type="button"
                    onClick={() => actOnRobot(robot.id, 'charge')}
                    className="ui-chip"
                    style={{ padding: '0.28rem 0.6rem', fontSize: '11.5px', fontWeight: 700 }}
                  >
                    <BatteryCharging size={12} /> Charge (+30%)
                  </button>
                  <button
                    type="button"
                    onClick={() => actOnRobot(robot.id, 'greet')}
                    className="ui-chip"
                    style={{ padding: '0.28rem 0.6rem', fontSize: '11.5px', fontWeight: 700 }}
                  >
                    <MessageCircle size={12} /> Greet
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* 4 OOP Pillars Explorer */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {(
              [
                { id: 'encapsulation', label: '1. Encapsulation' },
                { id: 'inheritance', label: '2. Inheritance' },
                { id: 'polymorphism', label: '3. Polymorphism' },
                { id: 'abstraction', label: '4. Abstraction' },
              ] as { id: PillarKey; label: string }[]
            ).map((p) => {
              const active = pillar === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPillar(p.id)}
                  className="ui-chip"
                  style={{
                    padding: '0.38rem 0.78rem',
                    fontSize: '12px',
                    fontWeight: 700,
                    borderColor: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)',
                    background: active ? 'rgb(var(--done-bg))' : 'rgb(var(--paper))',
                    color: active ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="sketch-border-soft" style={{ padding: '1.1rem', background: 'rgb(var(--paper))' }}>
            {pillar === 'encapsulation' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ fontSize: '13px', color: 'rgb(var(--sketch))' }}>
                  <strong>Encapsulation = Protective Vault:</strong> Keep sensitive internal data locked inside, and allow changes ONLY through safe public rules.
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem', alignItems: 'center' }}>
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: '10px',
                      border: `2px solid ${tamperBlocked ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))'}`,
                      background: tamperBlocked ? 'rgb(var(--dead-bg))' : 'rgb(var(--done-bg))',
                      textAlign: 'center',
                      transition: 'all 180ms ease',
                    }}
                  >
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: tamperBlocked ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))' }}>
                      {tamperBlocked ? <ShieldAlert size={14} /> : <Lock size={14} />}
                      PRIVATE VAULT BALANCE
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '30px', fontWeight: 800, marginTop: '0.35rem' }}>
                      ${balance}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setTamperBlocked(false);
                          setBalance((b) => b + 50);
                          setVaultNote('Public Deposit (+$50) passed validation and updated the vault safely.');
                        }}
                        className="cc-btn-solid"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '12px' }}
                      >
                        Public: Deposit +$50
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (balance < 50) {
                            setTamperBlocked(true);
                            setVaultNote('Guard Rule Triggered: Cannot withdraw $50 when balance is too low!');
                          } else {
                            setTamperBlocked(false);
                            setBalance((b) => b - 50);
                            setVaultNote('Public Withdraw (−$50) verified sufficient funds and succeeded.');
                          }
                        }}
                        className="cc-btn-outline"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '12px' }}
                      >
                        Public: Withdraw −$50
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setTamperBlocked(true);
                        setVaultNote('BLOCKED! Outside callers cannot force private Balance to −$999 directly.');
                      }}
                      className="ui-chip"
                      style={{
                        padding: '0.38rem 0.75rem',
                        fontSize: '12px',
                        fontWeight: 700,
                        borderColor: 'rgb(var(--dead-stroke))',
                        background: 'rgb(var(--dead-bg))',
                        color: 'rgb(var(--dead-stroke))',
                        alignSelf: 'flex-start',
                      }}
                    >
                      <ShieldAlert size={13} /> Attempt Direct Hack: Set Balance = −$999
                    </button>
                  </div>
                </div>

                <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>{vaultNote}</div>
              </div>
            )}

            {pillar === 'inheritance' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <div style={{ fontSize: '13px', color: 'rgb(var(--sketch))' }}>
                  <strong>Inheritance = Shared Family Traits:</strong> Click any trait on the Parent Blueprint to watch it light up inside both specialized children automatically!
                </div>

                {/* Parent Card */}
                <div
                  style={{
                    maxWidth: '420px',
                    margin: '0 auto',
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: '10px',
                    border: '2px solid rgb(var(--accent2))',
                    background: 'rgb(var(--read-bg))',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, color: 'rgb(var(--accent2))' }}>
                    PARENT BLUEPRINT · VEHICLE
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                    {['Speed', 'Move()', 'Stop()'].map((trait) => (
                      <button
                        key={trait}
                        type="button"
                        onClick={() => setHighlightedTrait(trait)}
                        className="ui-chip"
                        style={{
                          padding: '0.28rem 0.65rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          borderColor: highlightedTrait === trait ? 'rgb(var(--accent))' : 'rgb(var(--accent2))',
                          background: highlightedTrait === trait ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                          color: highlightedTrait === trait ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                        }}
                      >
                        {trait}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Connector arrows */}
                <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgb(var(--mute))' }}>
                  ↙ inherits everything automatically ↘
                </div>

                {/* Two Children */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.8rem' }}>
                  {[
                    { title: 'Electric Car', unique: ['+ Battery Pack', '+ Autopilot'] },
                    { title: 'Bicycle', unique: ['+ Pedals', '+ Handlebar Bell'] },
                  ].map((child) => (
                    <div
                      key={child.title}
                      style={{
                        padding: '0.85rem',
                        borderRadius: '10px',
                        border: '2px solid rgb(var(--ink) / 0.16)',
                        background: 'rgb(var(--surface))',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                      }}
                    >
                      <div style={{ fontWeight: 800, fontSize: '14px' }}>{child.title}</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {['Speed', 'Move()', 'Stop()'].map((t) => (
                          <span
                            key={t}
                            className="ui-chip"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              fontWeight: 700,
                              borderColor: highlightedTrait === t ? 'rgb(var(--accent))' : 'rgb(var(--accent2) / 0.45)',
                              background: highlightedTrait === t ? 'rgb(var(--active-bg))' : 'rgb(var(--read-bg))',
                              color: highlightedTrait === t ? 'rgb(var(--accent))' : 'rgb(var(--accent2))',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {child.unique.map((u) => (
                          <span
                            key={u}
                            className="ui-chip"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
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
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pillar === 'polymorphism' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                  <div style={{ fontSize: '13px', color: 'rgb(var(--sketch))' }}>
                    <strong>Polymorphism = One Command, Many Forms:</strong> Send the exact same <strong>Move()</strong> signal to three different objects!
                  </div>
                  <button
                    type="button"
                    onClick={() => setPolyActive((p) => !p)}
                    className="cc-btn-solid"
                    style={{ padding: '0.44rem 0.95rem', fontSize: '12.5px' }}
                  >
                    <Sparkles size={14} /> {polyActive ? 'Reset Vehicles' : 'Press Shared Move() Button'}
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.75rem' }}>
                  {[
                    { name: 'Car', idle: 'Parked on asphalt road', active: 'Drives forward on 4 wheels →→', shift: 'translateX(22px)' },
                    { name: 'Boat', idle: 'Floating at harbor dock', active: 'Glides across ocean waves ~~→', shift: 'translateX(16px) translateY(-3px)' },
                    { name: 'Drone', idle: 'Resting on launch pad', active: 'Spins rotors & lifts into sky ↑↑', shift: 'translateY(-14px)' },
                  ].map((v) => (
                    <div
                      key={v.name}
                      style={{
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: `2px solid ${polyActive ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.14)'}`,
                        background: polyActive ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        minHeight: '110px',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-hand)',
                          fontSize: '19px',
                          fontWeight: 700,
                          transform: polyActive ? v.shift : 'none',
                          transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      >
                        {v.name}
                      </div>
                      <div style={{ fontSize: '12px', color: polyActive ? 'rgb(var(--done-stroke))' : 'rgb(var(--mute))', fontWeight: polyActive ? 700 : 500 }}>
                        {polyActive ? v.active : v.idle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pillar === 'abstraction' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
                  <div style={{ fontSize: '13px', color: 'rgb(var(--sketch))' }}>
                    <strong>Abstraction = Clean Controls, Hidden Complexity:</strong> A driver only touches the pedal — toggle X-Ray to peek inside!
                  </div>
                  <button
                    type="button"
                    onClick={() => setXrayOn((x) => !x)}
                    className="ui-chip"
                    style={{
                      padding: '0.36rem 0.78rem',
                      fontSize: '12px',
                      fontWeight: 700,
                      borderColor: xrayOn ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.18)',
                      background: xrayOn ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                      color: xrayOn ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                    }}
                  >
                    {xrayOn ? <EyeOff size={13} /> : <Eye size={13} />}
                    {xrayOn ? 'Hide Internal Machinery' : 'Turn On X-Ray View'}
                  </button>
                </div>

                {/* Simple Public Dashboard */}
                <div
                  style={{
                    padding: '0.9rem 1rem',
                    borderRadius: '10px',
                    border: '2px solid rgb(var(--done-stroke))',
                    background: 'rgb(var(--surface))',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.7rem',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, color: 'rgb(var(--done-stroke))' }}>
                      SIMPLE PUBLIC INTERFACE
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: 800 }}>
                      Speed: {carSpeed} km/h
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      onClick={() => setCarSpeed((s) => Math.min(120, s + 20))}
                      className="cc-btn-solid"
                      style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}
                    >
                      Press Gas Pedal
                    </button>
                    <button
                      type="button"
                      onClick={() => setCarSpeed((s) => Math.max(0, s - 20))}
                      className="cc-btn-outline"
                      style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}
                    >
                      Press Brake
                    </button>
                  </div>
                </div>

                {/* Hidden internals revealed on X-Ray */}
                {xrayOn ? (
                  <div
                    style={{
                      padding: '0.85rem',
                      borderRadius: '10px',
                      border: '1.5px dashed rgb(var(--accent))',
                      background: 'rgb(var(--active-bg))',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: 'rgb(var(--accent))', marginBottom: '0.5rem' }}>
                      HIDDEN INTERNAL COMPLEXITY (HANDLED AUTOMATICALLY FOR YOU)
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.45rem' }}>
                      {[
                        `Fuel Injector (${carSpeed > 0 ? 'Pulsing' : 'Idle'})`,
                        `Spark Timing (${carSpeed * 35} RPM)`,
                        `Piston Strokes (${carSpeed > 0 ? 'Active' : 'Stopped'})`,
                        `Gearbox Ratio (Gear ${carSpeed === 0 ? 'N' : Math.min(5, Math.ceil(carSpeed / 25))})`,
                        `Cooling Pump (${carSpeed > 60 ? 'High' : 'Normal'})`,
                        `Brake Hydraulics (${carSpeed === 0 ? 'Engaged' : 'Released'})`,
                      ].map((part) => (
                        <div
                          key={part}
                          style={{
                            padding: '0.42rem 0.6rem',
                            borderRadius: '6px',
                            background: 'rgb(var(--surface))',
                            border: '1px solid rgb(var(--ink) / 0.12)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            fontWeight: 600,
                          }}
                        >
                          {part}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: '12px', color: 'rgb(var(--mute))', textAlign: 'center', fontStyle: 'italic' }}>
                    6 complex engine subsystems are safely hidden behind those 2 simple buttons. Toggle X-Ray to inspect them!
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
