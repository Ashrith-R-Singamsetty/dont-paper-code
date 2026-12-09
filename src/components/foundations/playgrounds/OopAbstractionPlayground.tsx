import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Plug, RotateCcw } from 'lucide-react';

type GatewayKind = 'card' | 'upi' | 'points';

const GATEWAY_INFO: Record<GatewayKind, { name: string; internalSteps: string; receipt: string }> = {
  card: {
    name: 'Card Processor',
    internalSteps: 'Encrypts PAN → Calls Bank Switch → Checks CVV → Reserves $40',
    receipt: 'Checkout succeeded via Card Processor ($40 charged)!',
  },
  upi: {
    name: 'Instant QR / UPI Rail',
    internalSteps: 'Generates Token → Pings Clearing House → Instant Settlement $40',
    receipt: 'Checkout succeeded via Instant QR / UPI Rail ($40 settled)!',
  },
  points: {
    name: 'Reward Points Engine',
    internalSteps: 'Converts $40 → 4,000 Loyalty Points → Deducts from Balance',
    receipt: 'Checkout succeeded via Reward Points Engine (4,000 pts redeemed)!',
  },
};

export const OopAbstractionPlayground: React.FC = () => {
  const [tab, setTab] = useState<'xray' | 'socket'>('xray');

  // Tab 1: X-Ray Dashboard
  const [xrayOn, setXrayOn] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(40);

  // Tab 2: Swappable Interface Socket
  const [gateway, setGateway] = useState<GatewayKind>('card');
  const [checkoutCount, setCheckoutCount] = useState<number>(0);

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
            onClick={() => setTab('xray')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'xray' ? 700 : 500,
              background: tab === 'xray' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'xray' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'xray' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Simple Controls vs. X-Ray Hood
          </button>
          <button
            type="button"
            onClick={() => setTab('socket')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'socket' ? 700 : 500,
              background: tab === 'socket' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'socket' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'socket' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Universal Interface Socket
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setXrayOn(false);
            setSpeed(40);
            setGateway('card');
            setCheckoutCount(0);
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'xray' ? (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
            <span style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
              Drivers only see <strong>2 simple pedals</strong>. Turn on X-Ray to reveal the hidden internal machinery!
            </span>
            <button
              type="button"
              onClick={() => setXrayOn((v) => !v)}
              className="ui-chip"
              style={{
                padding: '0.35rem 0.78rem',
                fontWeight: 700,
                borderColor: xrayOn ? 'rgb(var(--accent))' : 'rgb(var(--ink) / 0.16)',
                background: xrayOn ? 'rgb(var(--active-bg))' : 'rgb(var(--surface))',
                color: xrayOn ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
              }}
            >
              {xrayOn ? <EyeOff size={13} /> : <Eye size={13} />}
              {xrayOn ? 'Hide Engine Internals' : 'Turn On X-Ray View'}
            </button>
          </div>

          {/* Simple Dashboard */}
          <div
            style={{
              padding: '0.95rem 1.05rem',
              borderRadius: '10px',
              border: '2px solid rgb(var(--done-stroke))',
              background: 'rgb(var(--surface))',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.7rem',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--done-stroke))' }}>
                ABSTRACT PUBLIC INTERFACE (SIMPLE)
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: 800 }}>
                {speed} km/h
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <button type="button" onClick={() => setSpeed((s) => Math.min(120, s + 20))} className="cc-btn-solid" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
                Press Gas Pedal
              </button>
              <button type="button" onClick={() => setSpeed((s) => Math.max(0, s - 20))} className="cc-btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '12px' }}>
                Press Brake
              </button>
            </div>
          </div>

          {xrayOn ? (
            <div style={{ padding: '0.9rem', borderRadius: '10px', border: '1.5px dashed rgb(var(--accent))', background: 'rgb(var(--active-bg))' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--accent))', marginBottom: '0.5rem' }}>
                HIDDEN INTERNAL COMPLEXITY (HANDLED AUTOMATICALLY BEHIND THE DASHBOARD)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))', gap: '0.45rem' }}>
                {[
                  `Fuel Injector: ${speed > 0 ? 'Pulsing' : 'Idle'}`,
                  `Spark Timing: ${speed * 35} RPM`,
                  `Piston Cycle: ${speed > 0 ? 'Active' : 'Stopped'}`,
                  `Transmission: Gear ${speed === 0 ? 'N' : Math.min(5, Math.ceil(speed / 25))}`,
                  `Cooling Fan: ${speed > 60 ? 'Turbo' : 'Normal'}`,
                  `ABS Hydraulics: ${speed === 0 ? 'Engaged' : 'Ready'}`,
                ].map((sub) => (
                  <div key={sub} style={{ padding: '0.42rem 0.6rem', borderRadius: '6px', background: 'rgb(var(--surface))', border: '1px solid rgb(var(--ink) / 0.12)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600 }}>
                    {sub}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ fontSize: '12px', color: 'rgb(var(--mute))', textAlign: 'center', fontStyle: 'italic' }}>
              6 intricate mechanical subsystems are cleanly abstracted behind just 2 pedals. Toggle X-Ray to peek inside!
            </div>
          )}
        </div>
      ) : (
        <div className="sketch-border-soft" style={{ padding: '1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ fontSize: '12.5px', color: 'rgb(var(--sketch))' }}>
            Swap any provider into the <strong>Payment Interface Socket</strong> — notice the <strong>Checkout Screen</strong> never changes a single thing!
          </div>

          {/* Hot-swap Provider Selector */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {(['card', 'upi', 'points'] as GatewayKind[]).map((gw) => (
              <button
                key={gw}
                type="button"
                onClick={() => {
                  setGateway(gw);
                  setCheckoutCount(0);
                }}
                className="ui-chip"
                style={{
                  padding: '0.36rem 0.78rem',
                  fontWeight: 700,
                  borderColor: gateway === gw ? 'rgb(var(--accent2))' : 'rgb(var(--ink) / 0.14)',
                  background: gateway === gw ? 'rgb(var(--read-bg))' : 'rgb(var(--surface))',
                  color: gateway === gw ? 'rgb(var(--accent2))' : 'rgb(var(--ink))',
                }}
              >
                <Plug size={12} /> Plug In: {GATEWAY_INFO[gw].name}
              </button>
            ))}
          </div>

          {/* 3-Box Socket Diagram */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ padding: '0.85rem', borderRadius: '10px', border: '2px solid rgb(var(--ink) / 0.2)', background: 'rgb(var(--surface))' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--mute))', fontWeight: 700 }}>
                CALLER (NEVER CHANGES)
              </div>
              <div style={{ fontWeight: 800, fontSize: '14px', marginTop: '0.2rem' }}>Checkout Screen</div>
              <button
                type="button"
                onClick={() => setCheckoutCount((c) => c + 1)}
                className="cc-btn-solid"
                style={{ marginTop: '0.6rem', padding: '0.38rem 0.78rem', fontSize: '12px', width: '100%' }}
              >
                Call Charge($40) <ArrowRight size={13} />
              </button>
            </div>

            <div style={{ padding: '0.85rem', borderRadius: '10px', border: '2px dashed rgb(var(--done-stroke))', background: 'rgb(var(--done-bg))', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--done-stroke))', fontWeight: 800 }}>
                INTERFACE CONTRACT
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px', fontWeight: 800, marginTop: '0.25rem' }}>
                Charge(amount)
              </div>
              <div style={{ fontSize: '11px', color: 'rgb(var(--sketch))', marginTop: '0.2rem' }}>
                Universal plug socket
              </div>
            </div>

            <div style={{ padding: '0.85rem', borderRadius: '10px', border: '2px solid rgb(var(--accent2))', background: 'rgb(var(--read-bg))' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgb(var(--accent2))', fontWeight: 800 }}>
                PLUGGED-IN ENGINE
              </div>
              <div style={{ fontWeight: 800, fontSize: '14px', marginTop: '0.2rem' }}>{GATEWAY_INFO[gateway].name}</div>
              <div style={{ fontSize: '11.5px', color: 'rgb(var(--sketch))', marginTop: '0.3rem', lineHeight: 1.45 }}>
                {GATEWAY_INFO[gateway].internalSteps}
              </div>
            </div>
          </div>

          {checkoutCount > 0 && (
            <div style={{ padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgb(var(--done-bg))', border: '1px solid rgb(var(--done-stroke))', color: 'rgb(var(--done-stroke))', fontSize: '12.5px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={15} /> {GATEWAY_INFO[gateway].receipt}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
