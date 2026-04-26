import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';
import { currentUser } from '../data/mockData';

interface TopBarProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function TopBar({ title, subtitle, actions }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  return (
    <header style={{
      height: LAYOUT.topBarHeight,
      background: COLORS.bgCard,
      borderBottom: `1px solid ${COLORS.border}`,
      display: 'flex',
      alignItems: 'center',
      padding: '0 28px',
      gap: '16px',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      {/* Title area */}
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text, lineHeight: 1.1 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginTop: 1 }}>{subtitle}</p>}
      </div>

      {/* Actions */}
      {actions && <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>{actions}</div>}

      {/* Notification bell */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: notifOpen ? COLORS.primaryLight : 'transparent',
            border: `1px solid ${notifOpen ? 'rgba(64,196,168,0.3)' : COLORS.border}`,
            color: COLORS.textMuted, fontSize: '1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: LAYOUT.transition, position: 'relative',
          }}
        >
          🔔
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 7, height: 7, borderRadius: '50%',
            background: COLORS.danger, border: `1.5px solid ${COLORS.bgCard}`,
          }} />
        </button>
        {notifOpen && (
          <div style={{
            position: 'absolute', top: 44, right: 0, width: 300,
            background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
            borderRadius: LAYOUT.radius, boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            zIndex: 200, overflow: 'hidden',
          }}>
            <div style={{ padding: '14px 16px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: FONT.sm, fontWeight: 600, color: COLORS.text }}>Notifiche</span>
              <span style={{ fontSize: FONT.xs, color: COLORS.primary, cursor: 'pointer' }}>Segna tutte come lette</span>
            </div>
            {[
              { icon: '✅', text: 'Campagna "Promo Aprile" completata', time: '2 ore fa' },
              { icon: '⚠️', text: '7 email in bounce su lista Milano', time: '5 ore fa' },
              { icon: '📊', text: 'Report settimanale pronto', time: '1 giorno fa' },
            ].map((n, i) => (
              <div key={i} style={{ padding: '12px 16px', borderBottom: i < 2 ? `1px solid ${COLORS.borderLight}` : 'none', display: 'flex', gap: 10, cursor: 'pointer' }}>
                <span style={{ fontSize: '1rem' }}>{n.icon}</span>
                <div>
                  <p style={{ fontSize: FONT.xs, color: COLORS.text }}>{n.text}</p>
                  <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginTop: 2 }}>{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User avatar */}
      <div style={{ position: 'relative' }}>
        <div
          onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
            padding: '6px 10px', borderRadius: LAYOUT.radius,
            background: userOpen ? COLORS.primaryLight : 'transparent',
            border: `1px solid ${userOpen ? 'rgba(64,196,168,0.3)' : COLORS.border}`,
            transition: LAYOUT.transition,
          }}
        >
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: COLORS.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: FONT.xs, fontWeight: 700, color: '#fff',
          }}>{currentUser.avatar}</div>
          <div>
            <div style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.text, lineHeight: 1.1 }}>{currentUser.name.split(' ')[0]}</div>
            <div style={{ fontSize: '0.65rem', color: COLORS.textMuted, textTransform: 'capitalize' }}>{currentUser.role}</div>
          </div>
          <span style={{ fontSize: '0.7rem', color: COLORS.textMuted }}>▾</span>
        </div>
        {userOpen && (
          <div style={{
            position: 'absolute', top: 50, right: 0, width: 200,
            background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
            borderRadius: LAYOUT.radius, boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            zIndex: 200, overflow: 'hidden',
          }}>
            <div style={{ padding: '12px 14px', borderBottom: `1px solid ${COLORS.border}` }}>
              <p style={{ fontSize: FONT.sm, fontWeight: 600, color: COLORS.text }}>{currentUser.name}</p>
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{currentUser.email}</p>
            </div>
            {['Profilo', 'Impostazioni', 'Logout'].map((item, i) => (
              <div key={i} style={{
                padding: '9px 14px', fontSize: FONT.sm,
                color: item === 'Logout' ? COLORS.danger : COLORS.textSecondary,
                cursor: 'pointer', borderBottom: i < 2 ? `1px solid ${COLORS.borderLight}` : 'none',
              }}>{item}</div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
