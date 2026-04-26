import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';

type Page = 'dashboard' | 'lists' | 'contacts' | 'campaigns' | 'template-editor' | 'automations' | 'settings';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '◈' },
  { id: 'lists', label: 'Liste & Nicchie', icon: '◫' },
  { id: 'campaigns', label: 'Campagne', icon: '◎' },
  { id: 'template-editor', label: 'Template Editor', icon: '◧' },
  { id: 'automations', label: 'Automazioni', icon: '⟳' },
  { id: 'settings', label: 'Impostazioni', icon: '◉' },
] as const;

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <aside style={{
      width: LAYOUT.sidebarWidth,
      minHeight: '100vh',
      background: COLORS.sidebar,
      borderRight: `1px solid ${COLORS.border}`,
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      top: 0,
      left: 0,
      bottom: 0,
      zIndex: 100,
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: '0 20px',
        height: LAYOUT.topBarHeight,
        display: 'flex',
        alignItems: 'center',
        borderBottom: `1px solid ${COLORS.border}`,
        gap: '10px',
      }}>
        <div style={{
          width: 34,
          height: 34,
          borderRadius: '8px',
          background: COLORS.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1rem',
          fontWeight: 800,
          color: '#fff',
          flexShrink: 0,
          boxShadow: `0 0 16px ${COLORS.primaryGlow}`,
        }}>N</div>
        <div>
          <div style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text, lineHeight: 1.1 }}>NexusMail</div>
          <div style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Email Platform</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        <div style={{ fontSize: FONT.xs, color: COLORS.textMuted, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '8px 10px 6px', marginBottom: '2px' }}>
          Menu
        </div>
        {navItems.map(item => {
          const isActive = currentPage === item.id;
          const isHovered = hoveredItem === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.id as Page)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '9px 10px',
                borderRadius: LAYOUT.radiusSm,
                marginBottom: '2px',
                cursor: 'pointer',
                background: isActive ? COLORS.navActiveBg : isHovered ? 'rgba(255,255,255,0.03)' : 'transparent',
                border: `1px solid ${isActive ? 'rgba(64,196,168,0.2)' : 'transparent'}`,
                transition: LAYOUT.transition,
              }}
            >
              <span style={{
                fontSize: '1rem',
                color: isActive ? COLORS.primary : COLORS.textMuted,
                width: 20,
                textAlign: 'center',
                transition: LAYOUT.transition,
              }}>{item.icon}</span>
              <span style={{
                fontSize: FONT.sm,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? COLORS.primary : isHovered ? COLORS.text : COLORS.textSecondary,
                transition: LAYOUT.transition,
              }}>{item.label}</span>
              {isActive && (
                <div style={{
                  marginLeft: 'auto',
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: COLORS.primary,
                  boxShadow: `0 0 6px ${COLORS.primary}`,
                }} />
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom badge */}
      <div style={{
        padding: '16px 12px',
        borderTop: `1px solid ${COLORS.border}`,
      }}>
        <div style={{
          background: COLORS.primaryLight,
          border: `1px solid rgba(64,196,168,0.2)`,
          borderRadius: LAYOUT.radius,
          padding: '12px',
        }}>
          <div style={{ fontSize: FONT.xs, color: COLORS.primary, fontWeight: 600, marginBottom: 4 }}>Piano Starter</div>
          <div style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginBottom: 8 }}>1.580 / 5.000 email inviate</div>
          <div style={{ height: 4, background: COLORS.border, borderRadius: 2 }}>
            <div style={{ height: '100%', width: '31.6%', background: COLORS.gradient, borderRadius: 2 }} />
          </div>
        </div>
      </div>
    </aside>
  );
}
