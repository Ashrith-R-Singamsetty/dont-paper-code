import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles, Volume2 } from 'lucide-react';

interface PolyUnit {
  id: string;
  name: string;
  idle: string;
  moveAction: string;
  soundAction: string;
  shift: string;
}

const POLY_UNITS: PolyUnit[] = [
  { id: 'car', name: 'Car', idle: 'Parked on asphalt', moveAction: 'Drives forward on 4 wheels →→', soundAction: 'Honk! Honk!', shift: 'translateX(20px)' },
  { id: 'boat', name: 'Boat', idle: 'Docked at harbor', moveAction: 'Glides across ocean waves ~~→', soundAction: 'Foghorn: BWOOOOM!', shift: 'translateX(14px) translateY(-4px)' },
  { id: 'drone', name: 'Drone', idle: 'Resting on launch pad', moveAction: 'Spins rotors & lifts upward ↑↑', soundAction: 'Whirrrrrrr!', shift: 'translateY(-14px)' },
  { id: 'sub', name: 'Submarine', idle: 'Floating at surface', moveAction: 'Dives beneath deep water ↓↓', soundAction: 'Sonar Ping... Ping!', shift: 'translateY(10px)' },
];

type OverloadKind = 'card' | 'wallet' | 'voucher';

export const OopPolymorphismPlayground: React.FC = () => {
  const [tab, setTab] = useState<'remote' | 'overload'>('remote');

  // Tab 1: Universal Remote
  const [command, setCommand] = useState<'idle' | 'move' | 'sound'>('idle');
  const [includeSub, setIncludeSub] = useState<boolean>(false);

  // Tab 2: Overloading
  const [overload, setOverload] = useState<OverloadKind>('card');

  const visibleUnits = includeSub ? POLY_UNITS : POLY_UNITS.slice(0, 3);

  const overloadDetails: Record<OverloadKind, { inputs: string; route: string; result: string }> = {
    card: {
      inputs: 'Pay( Card Number )',
      route: 'Routed to Bank Card Network',
      result: 'Verified 16-digit card & charged $25!',
    },
    wallet: {
      inputs: 'Pay( Wallet ID )',
      route: 'Routed to Instant QR Wallet',
      result: 'Deducted $25 directly from digital balance!',
    },
    voucher: {
      inputs: 'Pay( Gift Code , Secret PIN )',
      route: 'Routed to 2-Input Gift Voucher Verifier',
      result: 'Matched code + PIN & redeemed $25 voucher!',
    },
  };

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
            onClick={() => setTab('remote')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'remote' ? 700 : 500,
              background: tab === 'remote' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'remote' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'remote' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Universal Remote (Runtime)
          </button>
          <button
            type="button"
            onClick={() => setTab('overload')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'overload' ? 700 : 500,
              background: tab === 'overload' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'overload' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'overload' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Same Action, Different Inputs
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setCommand('idle');
            setIncludeSub(false);
            setOverload('card');
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'remote' ? (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {/* Master Remote */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.55rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              <button
                type="button"
                onClick={() => setCommand(command === 'move' ? 'idle' : 'move')}
                className="cc-btn-solid"
                style={{ padding: '0.42rem 0.9rem', fontSize: '12.5px' }}
              >
                <Sparkles size={14} /> Broadcast: Move()
              </button>
              <button
                type="button"
                onClick={() => setCommand(command === 'sound' ? 'idle' : 'sound')}
                className="cc-btn-outline"
                style={{ padding: '0.42rem 0.9rem', fontSize: '12.5px' }}
              >
                <Volume2 size={14} /> Broadcast: MakeSound()
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIncludeSub((s) => !s)}
              className="ui-chip"
              style={{
                padding: '0.34rem 0.7rem',
                fontWeight: 700,
                borderColor: includeSub ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink) / 0.16)',
                background: includeSub ? 'rgb(var(--done-bg))' : 'rgb(var(--surface))',
                color: includeSub ? 'rgb(var(--done-stroke))' : 'rgb(var(--ink))',
              }}
            >
              {includeSub ? '✓ Submarine Plugged In!' : '+ Plug In New "Submarine"'}
            </button>
          </div>

          {/* Objects Stage */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.75rem' }}>
            {visibleUnits.map((u) => {
              const moving = command === 'move';
              const sounding = command === 'sound';
              return (
                <div
                  key={u.id}
                  style={{
                    padding: '0.9rem',
                    borderRadius: '10px',
                    border: `2px solid ${
                      moving
                        ? 'rgb(var(--done-stroke))'
                        : sounding
                          ? 'rgb(var(--accent))'
                          : 'rgb(var(--ink) / 0.15)'
                    }`,
                    background: moving
                      ? 'rgb(var(--done-bg))'
                      : sounding
                        ? 'rgb(var(--active-bg))'
                        : 'rgb(var(--surface))',
                    minHeight: '112px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-hand)',
                      fontSize: '19px',
                      fontWeight: 800,
                      transform: moving ? u.shift : 'none',
                      transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {u.name}
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: command === 'idle' ? 500 : 700,
                      color: moving
                        ? 'rgb(var(--done-stroke))'
                        : sounding
                          ? 'rgb(var(--accent))'
                          : 'rgb(var(--mute))',
                    }}
                  >
                    {moving ? u.moveAction : sounding ? u.soundAction : u.idle}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: '12px', color: 'rgb(var(--sketch))', background: 'rgb(var(--surface-alt))', padding: '0.6rem 0.85rem', borderRadius: '8px' }}>
            <strong>Zero IF/ELSE needed!</strong> Even when you plugged in <strong>Submarine</strong>, the exact same <strong>Move()</strong> remote worked right away!
          </div>
        </div>
      ) : (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
            <strong>Overloading (Input-Shape Polymorphism):</strong> Pick which input shape you pass to the exact same <strong>Pay</strong> action:
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {(
              [
                { id: 'card', label: '1 Input: Card Number' },
                { id: 'wallet', label: '1 Input: Wallet ID' },
                { id: 'voucher', label: '2 Inputs: Gift Code + PIN' },
              ] as { id: OverloadKind; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setOverload(opt.id)}
                className="ui-chip"
                style={{
                  padding: '0.38rem 0.78rem',
                  fontWeight: 700,
                  borderColor: overload === opt.id ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.14)',
                  background: overload === opt.id ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                  color: overload === opt.id ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem', padding: '0.6rem 0' }}>
            <div style={{ padding: '0.6rem 0.9rem', borderRadius: '8px', border: '2px solid rgb(var(--accent))', background: 'rgb(var(--active-bg))', fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 800 }}>
              {overloadDetails[overload].inputs}
            </div>
            <ArrowRight size={16} style={{ color: 'rgb(var(--mute))' }} />
            <div style={{ padding: '0.6rem 0.9rem', borderRadius: '8px', border: '2px solid rgb(var(--accent2))', background: 'rgb(var(--read-bg))', fontSize: '12.5px', fontWeight: 700 }}>
              {overloadDetails[overload].route}
            </div>
            <ArrowRight size={16} style={{ color: 'rgb(var(--mute))' }} />
            <div style={{ padding: '0.6rem 0.9rem', borderRadius: '8px', border: '2px solid rgb(var(--done-stroke))', background: 'rgb(var(--done-bg))', fontSize: '12.5px', fontWeight: 700, color: 'rgb(var(--done-stroke))' }}>
              {overloadDetails[overload].result}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
