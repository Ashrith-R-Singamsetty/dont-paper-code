import React, { useState } from 'react';
import { CheckCircle2, Lock, RotateCcw, ShieldAlert, Thermometer } from 'lucide-react';

export const OopEncapsulationPlayground: React.FC = () => {
  const [tab, setTab] = useState<'vault' | 'thermostat'>('vault');

  // Vault state
  const [balance, setBalance] = useState<number>(250);
  const [statusKind, setStatusKind] = useState<'ok' | 'blocked' | 'info'>('info');
  const [vaultMsg, setVaultMsg] = useState<string>(
    'Try the Safe Public Teller Doors vs. Direct Private Field Tampering below!'
  );

  // Thermostat guard state
  const [temp, setTemp] = useState<number>(22);
  const [tempMsg, setTempMsg] = useState<string>(
    'Safe room range is strictly guarded between 16°C and 30°C inside the Private Setter!'
  );
  const [tempBlocked, setTempBlocked] = useState<boolean>(false);

  const attemptSetTemp = (candidate: number) => {
    if (candidate < 16 || candidate > 30) {
      setTempBlocked(true);
      setTempMsg(
        `BLOCKED! Setter rejected ${candidate}°C because valid room temperature must stay between 16°C and 30°C. Current setting stayed safely at ${temp}°C!`
      );
    } else {
      setTempBlocked(false);
      setTemp(candidate);
      setTempMsg(`ACCEPTED! Setter validated ${candidate}°C (within 16°C–30°C) and updated the private thermostat.`);
    }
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
            onClick={() => setTab('vault')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'vault' ? 700 : 500,
              background: tab === 'vault' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'vault' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'vault' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            1. Bank Vault (Private vs. Public)
          </button>
          <button
            type="button"
            onClick={() => setTab('thermostat')}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: tab === 'thermostat' ? 700 : 500,
              background: tab === 'thermostat' ? 'rgb(var(--surface))' : 'transparent',
              color: tab === 'thermostat' ? 'rgb(var(--ink))' : 'rgb(var(--mute))',
              border: tab === 'thermostat' ? '1px solid rgb(var(--ink) / 0.12)' : '1px solid transparent',
            }}
          >
            2. Guarded Setter Validation
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setBalance(250);
            setStatusKind('info');
            setVaultMsg('Reset vault balance to $250.');
            setTemp(22);
            setTempBlocked(false);
            setTempMsg('Reset thermostat to 22°C.');
          }}
          className="ui-chip"
          style={{ padding: '0.3rem 0.65rem' }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {tab === 'vault' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', alignItems: 'stretch' }}>
            {/* Locked Private Vault */}
            <div
              className="sketch-border-soft"
              style={{
                padding: '1rem',
                border: `2px solid ${statusKind === 'blocked' ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))'}`,
                background: statusKind === 'blocked' ? 'rgb(var(--dead-bg))' : 'rgb(var(--done-bg))',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.7rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: statusKind === 'blocked' ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))' }}>
                {statusKind === 'blocked' ? <ShieldAlert size={14} /> : <Lock size={14} />}
                LOCKED PRIVATE INTERNALS
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ padding: '0.55rem 0.75rem', borderRadius: '7px', background: 'rgb(var(--surface))', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                  <span>🔒 Balance</span>
                  <strong style={{ fontSize: '16px' }}>${balance}</strong>
                </div>
                <div style={{ padding: '0.45rem 0.75rem', borderRadius: '7px', background: 'rgb(var(--surface))', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgb(var(--mute))' }}>
                  <span>🔒 Secret PIN</span>
                  <strong>•••• (Hidden)</strong>
                </div>
                <div style={{ padding: '0.45rem 0.75rem', borderRadius: '7px', background: 'rgb(var(--surface))', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgb(var(--mute))' }}>
                  <span>🔒 Withdraw Limit</span>
                  <strong>$200 / click</strong>
                </div>
              </div>
            </div>

            {/* Public Doors vs Forbidden Attacks */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="sketch-border-soft" style={{ padding: '0.85rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--done-stroke))' }}>
                  ALLOWED PUBLIC DOORS (VALIDATED)
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setBalance((b) => b + 50);
                      setStatusKind('ok');
                      setVaultMsg('Public Deposit(+$50) checked rule "amount > 0" and added $50 safely.');
                    }}
                    className="cc-btn-solid"
                    style={{ padding: '0.38rem 0.78rem', fontSize: '12px' }}
                  >
                    Deposit +$50
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (balance < 50) {
                        setStatusKind('blocked');
                        setVaultMsg('Guard Triggered: Withdraw(−$50) refused because balance would drop below $0!');
                      } else {
                        setBalance((b) => b - 50);
                        setStatusKind('ok');
                        setVaultMsg('Public Withdraw(−$50) verified sufficient funds and updated vault safely.');
                      }
                    }}
                    className="cc-btn-outline"
                    style={{ padding: '0.38rem 0.78rem', fontSize: '12px' }}
                  >
                    Withdraw −$50
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStatusKind('ok');
                      setVaultMsg(`Public Read-Only Getter returned "$${balance}" — caller can see balance without editing it!`);
                    }}
                    className="ui-chip"
                    style={{ padding: '0.36rem 0.65rem', fontWeight: 700 }}
                  >
                    Read Balance (Getter)
                  </button>
                </div>
              </div>

              <div className="sketch-border-soft" style={{ padding: '0.85rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 800, color: 'rgb(var(--dead-stroke))' }}>
                  FORBIDDEN TAMPERING ATTEMPTS (BLOCKED)
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setStatusKind('blocked');
                      setVaultMsg('SHIELD BLOCKED! Direct overwrite "Balance = −$999" denied because Balance is Private.');
                    }}
                    className="ui-chip"
                    style={{ padding: '0.34rem 0.68rem', fontWeight: 700, borderColor: 'rgb(var(--dead-stroke))', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))' }}
                  >
                    <ShieldAlert size={12} /> Force Balance = −$999
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStatusKind('blocked');
                      setVaultMsg('SHIELD BLOCKED! Withdraw($500) exceeded the $200 single-transaction guard rule.');
                    }}
                    className="ui-chip"
                    style={{ padding: '0.34rem 0.68rem', fontWeight: 700, borderColor: 'rgb(var(--dead-stroke))', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))' }}
                  >
                    <ShieldAlert size={12} /> Withdraw $500 (Over Limit)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStatusKind('blocked');
                      setVaultMsg('SHIELD BLOCKED! Outside code cannot read Private PIN directly — only verify a guess.');
                    }}
                    className="ui-chip"
                    style={{ padding: '0.34rem 0.68rem', fontWeight: 700, borderColor: 'rgb(var(--dead-stroke))', background: 'rgb(var(--dead-bg))', color: 'rgb(var(--dead-stroke))' }}
                  >
                    <Lock size={12} /> Steal Private PIN
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '0.68rem 0.9rem',
              borderRadius: '8px',
              background: statusKind === 'blocked' ? 'rgb(var(--dead-bg))' : statusKind === 'ok' ? 'rgb(var(--done-bg))' : 'rgb(var(--surface-alt))',
              color: statusKind === 'blocked' ? 'rgb(var(--dead-stroke))' : statusKind === 'ok' ? 'rgb(var(--done-stroke))' : 'rgb(var(--sketch))',
              fontSize: '12.5px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            {statusKind === 'blocked' ? <ShieldAlert size={15} /> : <CheckCircle2 size={15} />}
            {vaultMsg}
          </div>
        </div>
      ) : (
        <div className="sketch-border-soft" style={{ padding: '1.1rem', background: 'rgb(var(--paper))', display: 'flex', flexDirection: 'column', gap: '0.9rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Thermometer size={26} style={{ color: tempBlocked ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgb(var(--mute))', fontWeight: 700 }}>
                GUARDED SMART THERMOSTAT (SAFE RANGE: 16°C – 30°C)
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '26px', fontWeight: 800 }}>
                {temp}°C
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', justifyContent: 'center' }}>
            {[
              { val: 20, label: 'Set 20°C (Valid)' },
              { val: 26, label: 'Set 26°C (Valid)' },
              { val: 150, label: 'Try 150°C (Danger!)' },
              { val: -40, label: 'Try −40°C (Danger!)' },
            ].map((btn) => (
              <button
                key={btn.val}
                type="button"
                onClick={() => attemptSetTemp(btn.val)}
                className="ui-chip"
                style={{
                  padding: '0.38rem 0.75rem',
                  fontWeight: 700,
                  borderColor: btn.val < 16 || btn.val > 30 ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))',
                  background: btn.val < 16 || btn.val > 30 ? 'rgb(var(--dead-bg))' : 'rgb(var(--done-bg))',
                  color: btn.val < 16 || btn.val > 30 ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))',
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '12.5px', fontWeight: 600, color: tempBlocked ? 'rgb(var(--dead-stroke))' : 'rgb(var(--done-stroke))', textAlign: 'center', maxWidth: '540px' }}>
            {tempMsg}
          </div>
        </div>
      )}
    </div>
  );
};
