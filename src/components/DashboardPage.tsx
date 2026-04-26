import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';
import { mockCampaigns, mockLists } from '../data/mockData';

interface KpiCardProps {
  label: string;
  value: string;
  sub: string;
  color: string;
  icon: string;
  trend?: string;
  trendUp?: boolean;
}

function KpiCard({ label, value, sub, color, icon, trend, trendUp }: KpiCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? COLORS.bgCardHover : COLORS.bgCard,
        border: `1px solid ${hovered ? color + '40' : COLORS.border}`,
        borderRadius: LAYOUT.radius,
        padding: LAYOUT.cardPad,
        transition: LAYOUT.transition,
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, right: 0, width: 80, height: 80,
        background: `radial-gradient(circle at top right, ${color}15 0%, transparent 70%)`,
        borderRadius: '0 10px 0 80px',
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <span style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.textMuted, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</span>
        <span style={{
          fontSize: '1.1rem',
          background: color + '18',
          width: 32, height: 32, borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{icon}</span>
      </div>
      <div style={{ fontSize: FONT.xxxl, fontWeight: 800, color: COLORS.text, lineHeight: 1, marginBottom: 6 }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{sub}</span>
        {trend && (
          <span style={{
            fontSize: FONT.xs, fontWeight: 600,
            color: trendUp ? COLORS.success : COLORS.danger,
            background: trendUp ? COLORS.successLight : COLORS.dangerLight,
            padding: '1px 6px', borderRadius: 20,
          }}>{trendUp ? '↑' : '↓'} {trend}</span>
        )}
      </div>
    </div>
  );
}

function MiniBarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 48 }}>
      {data.map((v, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${(v / max) * 100}%`,
          background: i === data.length - 1 ? color : color + '40',
          borderRadius: '3px 3px 0 0',
          transition: 'height 0.3s ease',
          minHeight: 4,
        }} />
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const sentCampaign = mockCampaigns.find(c => c.status === 'sent')!;
  const stats = sentCampaign.stats;
  const openRate = ((stats.opened / stats.delivered) * 100).toFixed(1);
  const clickRate = ((stats.clicked / stats.opened) * 100).toFixed(1);
  const bounceRate = ((stats.bounced / stats.sent) * 100).toFixed(1);

  const weeklyData = [120, 180, 95, 220, 310, 180, 342];
  const openData = [45, 62, 38, 89, 110, 74, 189];

  return (
    <div style={{ padding: 28 }}>
      {/* Welcome */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.bgCard} 0%, #0f1628 100%)`,
        border: `1px solid ${COLORS.border}`,
        borderRadius: LAYOUT.radiusLg,
        padding: '24px 28px',
        marginBottom: 28,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', right: -20, top: -20,
          width: 200, height: 200,
          background: `radial-gradient(circle, ${COLORS.primaryGlow} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />
        <div>
          <h2 style={{ fontSize: FONT.xxl, fontWeight: 800, color: COLORS.text, marginBottom: 6 }}>Buongiorno, Domenico 👋</h2>
          <p style={{ fontSize: FONT.sm, color: COLORS.textMuted }}>Hai <strong style={{ color: COLORS.primary }}>1 campagna in invio</strong> e <strong style={{ color: COLORS.warning }}>1 programmata</strong> per domani.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{
            background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm,
            padding: '10px 20px', color: '#fff', fontWeight: 700, fontSize: FONT.sm,
            cursor: 'pointer', boxShadow: `0 4px 14px ${COLORS.primaryGlow}`,
          }}>+ Nuova Campagna</button>
          <button style={{
            background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm,
            padding: '10px 20px', color: COLORS.textSecondary, fontWeight: 600, fontSize: FONT.sm, cursor: 'pointer',
          }}>Importa Lead</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        <KpiCard label="Email Inviate" value="1.580" sub="Questo mese" color={COLORS.primary} icon="📧" trend="12%" trendUp={true} />
        <KpiCard label="Open Rate" value={`${openRate}%`} sub="Media campagne" color={COLORS.info} icon="👁️" trend="3.2%" trendUp={true} />
        <KpiCard label="Click Rate" value={`${clickRate}%`} sub="Media campagne" color={COLORS.purple} icon="🖱️" trend="1.1%" trendUp={false} />
        <KpiCard label="Bounce Rate" value={`${bounceRate}%`} sub="Totale campagne" color={COLORS.danger} icon="⚠️" trend="0.3%" trendUp={false} />
      </div>

      {/* Charts + Lists */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
        {/* Weekly sends chart */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: LAYOUT.cardPad }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text }}>Email Inviate</h3>
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Ultimi 7 giorni</p>
            </div>
            <span style={{ fontSize: FONT.xs, color: COLORS.primary, background: COLORS.primaryLight, padding: '3px 10px', borderRadius: 20, fontWeight: 600 }}>+18% vs settimana scorsa</span>
          </div>
          <MiniBarChart data={weeklyData} color={COLORS.primary} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            {['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((d, i) => (
              <span key={i} style={{ fontSize: FONT.xs, color: COLORS.textMuted, flex: 1, textAlign: 'center' }}>{d}</span>
            ))}
          </div>
        </div>

        {/* Open rate chart */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: LAYOUT.cardPad }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text }}>Aperture Email</h3>
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Ultimi 7 giorni</p>
            </div>
            <span style={{ fontSize: FONT.xs, color: COLORS.info, background: COLORS.infoLight, padding: '3px 10px', borderRadius: 20, fontWeight: 600 }}>Avg 56.4%</span>
          </div>
          <MiniBarChart data={openData} color={COLORS.info} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            {['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((d, i) => (
              <span key={i} style={{ fontSize: FONT.xs, color: COLORS.textMuted, flex: 1, textAlign: 'center' }}>{d}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Campaigns + Top Lists */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 16 }}>
        {/* Recent Campaigns */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, overflow: 'hidden' }}>
          <div style={{ padding: '18px 20px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text }}>Campagne Recenti</h3>
            <span style={{ fontSize: FONT.xs, color: COLORS.primary, cursor: 'pointer' }}>Vedi tutte →</span>
          </div>
          {mockCampaigns.slice(0, 4).map((c, i) => {
            const statusColors: Record<string, string> = { sent: COLORS.success, scheduled: COLORS.info, draft: COLORS.textMuted, sending: COLORS.warning, paused: COLORS.danger };
            const statusLabels: Record<string, string> = { sent: 'Inviata', scheduled: 'Programmata', draft: 'Bozza', sending: 'In Invio', paused: 'Pausa' };
            return (
              <div key={c.id} style={{
                padding: '14px 20px',
                borderBottom: i < 3 ? `1px solid ${COLORS.borderLight}` : 'none',
                display: 'flex', alignItems: 'center', gap: 14,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '8px', flexShrink: 0,
                  background: statusColors[c.status] + '18',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem',
                }}>📧</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: FONT.sm, fontWeight: 600, color: COLORS.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</p>
                  <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{c.listName}</p>
                </div>
                <span style={{
                  fontSize: FONT.xs, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                  background: statusColors[c.status] + '18', color: statusColors[c.status],
                  flexShrink: 0,
                }}>{statusLabels[c.status]}</span>
                {c.stats.sent > 0 && (
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{ fontSize: FONT.xs, color: COLORS.text, fontWeight: 600 }}>{((c.stats.opened / c.stats.delivered) * 100).toFixed(0)}% open</p>
                    <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{c.stats.sent} inviati</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Top Lists */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, overflow: 'hidden' }}>
          <div style={{ padding: '18px 20px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text }}>Liste Top</h3>
            <span style={{ fontSize: FONT.xs, color: COLORS.primary, cursor: 'pointer' }}>Gestisci →</span>
          </div>
          {mockLists.slice(0, 5).map((list, i) => (
            <div key={list.id} style={{
              padding: '12px 20px',
              borderBottom: i < 4 ? `1px solid ${COLORS.borderLight}` : 'none',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: list.color, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{list.name}</p>
              </div>
              <span style={{ fontSize: FONT.xs, fontWeight: 700, color: COLORS.textSecondary, flexShrink: 0 }}>{list.contactCount.toLocaleString()}</span>
            </div>
          ))}
          <div style={{ padding: '12px 20px', display: 'flex', justifyContent: 'center' }}>
            <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>
              Totale: <strong style={{ color: COLORS.primary }}>
                {mockLists.reduce((s, l) => s + l.contactCount, 0).toLocaleString()}
              </strong> contatti
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
