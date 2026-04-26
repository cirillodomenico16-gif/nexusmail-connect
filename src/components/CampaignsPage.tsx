import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';
import { Campaign, mockCampaigns, mockLists, mockSmtpProfiles } from '../data/mockData';

interface CampaignsPageProps {
  onCreateTemplate: () => void;
}

const statusColors: Record<string, string> = { sent: '#10B981', scheduled: '#3B82F6', draft: '#7B899D', sending: '#F59E0B', paused: '#EF4444' };
const statusLabels: Record<string, string> = { sent: 'Inviata', scheduled: 'Programmata', draft: 'Bozza', sending: 'In Invio', paused: 'Pausa' };

function CreateCampaignModal({ onClose, onCreated }: { onClose: () => void; onCreated: (c: Campaign) => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', subject: '', fromProfileId: mockSmtpProfiles[0].id, listId: mockLists[0].id,
    scheduleType: 'now' as 'now' | 'scheduled', scheduledDate: '', scheduledTime: '09:00',
    frequency: 'once' as 'once' | 'daily' | 'weekly',
    intervalDays: 1, maxSends: 1,
  });

  const selectedProfile = mockSmtpProfiles.find(p => p.id === form.fromProfileId)!;
  const selectedList = mockLists.find(l => l.id === form.listId)!;

  const inputStyle = { width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' };
  const selectStyle = { ...inputStyle, cursor: 'pointer' };

  const handleCreate = () => {
    const campaign: Campaign = {
      id: `camp${Date.now()}`, name: form.name, subject: form.subject,
      fromName: selectedProfile.fromName, fromEmail: selectedProfile.fromEmail,
      listId: form.listId, listName: selectedList.name,
      status: form.scheduleType === 'now' ? 'sending' : 'scheduled',
      scheduledAt: form.scheduleType === 'scheduled' ? `${form.scheduledDate}T${form.scheduledTime}:00Z` : undefined,
      stats: { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, spamReports: 0 },
      createdAt: new Date().toISOString().split('T')[0],
    };
    onCreated(campaign);
    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, width: 560, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
        {/* Steps header */}
        <div style={{ padding: '20px 28px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: 0 }}>
          {['Dettagli', 'Lista & Mittente', 'Scheduling'].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: step > i + 1 ? COLORS.success : step === i + 1 ? COLORS.primary : COLORS.border,
                  color: step >= i + 1 ? '#fff' : COLORS.textMuted, fontSize: FONT.xs, fontWeight: 700, flexShrink: 0,
                }}>{step > i + 1 ? '✓' : i + 1}</div>
                <span style={{ fontSize: FONT.xs, fontWeight: step === i + 1 ? 600 : 400, color: step === i + 1 ? COLORS.text : COLORS.textMuted, whiteSpace: 'nowrap' }}>{s}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 1, background: step > i + 1 ? COLORS.success : COLORS.border, margin: '0 8px' }} />}
            </div>
          ))}
        </div>

        <div style={{ padding: '24px 28px' }}>
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text, marginBottom: 20 }}>Dettagli Campagna</h3>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>NOME CAMPAGNA *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="es. Newsletter Maggio 2026" style={inputStyle} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>OGGETTO EMAIL *</label>
                <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="es. 🚀 Scopri le nostre ultime novità..." style={inputStyle} />
              </div>
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginTop: 4 }}>💡 Usa emoji nell'oggetto per aumentare l'open rate</p>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text, marginBottom: 20 }}>Lista & Mittente</h3>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>LISTA DESTINATARI *</label>
                <select value={form.listId} onChange={e => setForm({ ...form, listId: e.target.value })} style={selectStyle}>
                  {mockLists.map(l => <option key={l.id} value={l.id}>{l.name} ({l.contactCount} contatti)</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>PROFILO MITTENTE *</label>
                <select value={form.fromProfileId} onChange={e => setForm({ ...form, fromProfileId: e.target.value })} style={selectStyle}>
                  {mockSmtpProfiles.map(p => <option key={p.id} value={p.id}>{p.fromName} &lt;{p.fromEmail}&gt; — {p.type.toUpperCase()}{p.isVerified ? ' ✓' : ' ⚠️'}</option>)}
                </select>
              </div>
              {selectedProfile && (
                <div style={{ background: selectedProfile.isVerified ? COLORS.successLight : COLORS.warningLight, border: `1px solid ${selectedProfile.isVerified ? COLORS.success : COLORS.warning}30`, borderRadius: LAYOUT.radiusSm, padding: '10px 14px', fontSize: FONT.xs }}>
                  <span style={{ color: selectedProfile.isVerified ? COLORS.success : COLORS.warning, fontWeight: 600 }}>{selectedProfile.isVerified ? '✅ Profilo verificato' : '⚠️ Profilo non verificato'}</span>
                  <span style={{ color: COLORS.textMuted, marginLeft: 8 }}>{selectedProfile.host}:{selectedProfile.port} — {selectedProfile.encryption}</span>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text, marginBottom: 20 }}>Scheduling & Frequenza</h3>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 8 }}>QUANDO INVIARE</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[{ val: 'now', label: '⚡ Invia Ora' }, { val: 'scheduled', label: '📅 Programma' }].map(opt => (
                    <button key={opt.val} onClick={() => setForm({ ...form, scheduleType: opt.val as 'now' | 'scheduled' })}
                      style={{ flex: 1, padding: '10px', borderRadius: LAYOUT.radiusSm, border: `1px solid ${form.scheduleType === opt.val ? COLORS.primary : COLORS.border}`, background: form.scheduleType === opt.val ? COLORS.primaryLight : 'transparent', color: form.scheduleType === opt.val ? COLORS.primary : COLORS.textSecondary, fontWeight: form.scheduleType === opt.val ? 700 : 400, fontSize: FONT.sm, cursor: 'pointer', transition: LAYOUT.transition }}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {form.scheduleType === 'scheduled' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>DATA</label>
                    <input type="date" value={form.scheduledDate} onChange={e => setForm({ ...form, scheduledDate: e.target.value })} style={{ ...inputStyle, colorScheme: 'dark' as const }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>ORA</label>
                    <input type="time" value={form.scheduledTime} onChange={e => setForm({ ...form, scheduledTime: e.target.value })} style={{ ...inputStyle, colorScheme: 'dark' as const }} />
                  </div>
                </div>
              )}

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>FREQUENZA</label>
                <select value={form.frequency} onChange={e => setForm({ ...form, frequency: e.target.value as 'once' | 'daily' | 'weekly' })} style={selectStyle}>
                  <option value="once">Invia una volta sola</option>
                  <option value="daily">Ripeti ogni N giorni</option>
                  <option value="weekly">Ripeti ogni settimana</option>
                </select>
              </div>

              {form.frequency !== 'once' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>OGNI (GIORNI)</label>
                    <input type="number" min={1} max={90} value={form.intervalDays} onChange={e => setForm({ ...form, intervalDays: parseInt(e.target.value) })} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>MAX INVII</label>
                    <input type="number" min={1} max={100} value={form.maxSends} onChange={e => setForm({ ...form, maxSends: parseInt(e.target.value) })} style={inputStyle} />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div style={{ padding: '16px 28px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => step > 1 ? setStep(step - 1) : onClose()}
            style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>
            {step === 1 ? 'Annulla' : '← Indietro'}
          </button>
          <button
            onClick={() => step < 3 ? setStep(step + 1) : handleCreate()}
            disabled={step === 1 && (!form.name.trim() || !form.subject.trim())}
            style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 24px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer', opacity: step === 1 && (!form.name.trim() || !form.subject.trim()) ? 0.5 : 1 }}>
            {step < 3 ? 'Avanti →' : '🚀 Crea Campagna'}
          </button>
        </div>
      </div>
    </div>
  );
}

function CampaignStatsRow({ campaign }: { campaign: Campaign }) {
  if (campaign.stats.sent === 0) return null;
  const s = campaign.stats;
  const delivRate = ((s.delivered / s.sent) * 100).toFixed(0);
  const openRate = s.delivered > 0 ? ((s.opened / s.delivered) * 100).toFixed(0) : '0';
  const clickRate = s.opened > 0 ? ((s.clicked / s.opened) * 100).toFixed(0) : '0';
  return (
    <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
      {[{ label: 'Consegnate', val: `${delivRate}%`, color: COLORS.success },
        { label: 'Aperte', val: `${openRate}%`, color: COLORS.info },
        { label: 'Click', val: `${clickRate}%`, color: COLORS.purple },
        { label: 'Bounce', val: s.bounced, color: COLORS.danger }
      ].map((stat, i) => (
        <div key={i}>
          <span style={{ fontSize: FONT.xs, color: stat.color, fontWeight: 700 }}>{stat.val} </span>
          <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function CampaignsPage({ onCreateTemplate }: CampaignsPageProps) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [showCreate, setShowCreate] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = campaigns
    .filter(c => filterStatus === 'all' || c.status === filterStatus)
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.subject.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: 28 }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Totali', value: campaigns.length, color: COLORS.textSecondary },
          { label: 'In Invio', value: campaigns.filter(c => c.status === 'sending').length, color: COLORS.warning },
          { label: 'Programmate', value: campaigns.filter(c => c.status === 'scheduled').length, color: COLORS.info },
          { label: 'Inviate', value: campaigns.filter(c => c.status === 'sent').length, color: COLORS.success },
          { label: 'Bozze', value: campaigns.filter(c => c.status === 'draft').length, color: COLORS.textMuted },
        ].map((s, i) => (
          <div key={i} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '14px 18px' }}>
            <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{s.label}</p>
            <p style={{ fontSize: FONT.xl, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 18, alignItems: 'center' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Cerca campagna..."
          style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 14px', color: COLORS.text, fontSize: FONT.sm, outline: 'none', flex: 1, maxWidth: 300 }} />
        <div style={{ display: 'flex', gap: 6 }}>
          {['all', 'sending', 'scheduled', 'sent', 'draft'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              style={{ padding: '7px 14px', borderRadius: 20, border: `1px solid ${filterStatus === s ? COLORS.primary : COLORS.border}`, background: filterStatus === s ? COLORS.primaryLight : 'transparent', color: filterStatus === s ? COLORS.primary : COLORS.textMuted, fontSize: FONT.xs, fontWeight: filterStatus === s ? 700 : 400, cursor: 'pointer', transition: LAYOUT.transition }}>
              {s === 'all' ? 'Tutte' : statusLabels[s]}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button onClick={onCreateTemplate} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 14px', color: COLORS.textSecondary, fontWeight: 600, fontSize: FONT.sm, cursor: 'pointer' }}>
            ✏️ Editor Template
          </button>
          <button onClick={() => setShowCreate(true)} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '8px 18px', color: '#fff', fontWeight: 700, fontSize: FONT.sm, cursor: 'pointer', boxShadow: `0 4px 12px ${COLORS.primaryGlow}` }}>
            + Nuova Campagna
          </button>
        </div>
      </div>

      {/* Campaign list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map(c => (
          <div key={c.id} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '18px 22px', transition: LAYOUT.transition, cursor: 'pointer' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.border; (e.currentTarget as HTMLElement).style.background = COLORS.bgCardHover; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.border; (e.currentTarget as HTMLElement).style.background = COLORS.bgCard; }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
              {/* Icon */}
              <div style={{ width: 40, height: 40, borderRadius: '10px', background: statusColors[c.status] + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: '1.1rem' }}>{c.status === 'sent' ? '✅' : c.status === 'sending' ? '📨' : c.status === 'scheduled' ? '📅' : '📝'}</span>
              </div>

              {/* Main info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text }}>{c.name}</h3>
                  <span style={{ fontSize: FONT.xs, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: statusColors[c.status] + '18', color: statusColors[c.status] }}>{statusLabels[c.status]}</span>
                </div>
                <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginBottom: 4 }}>
                  Oggetto: <span style={{ color: COLORS.textSecondary }}>"{c.subject}"</span>
                </p>
                <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>
                  Lista: <span style={{ color: COLORS.primary }}>{c.listName}</span> · Da: {c.fromEmail}
                  {c.scheduledAt && <span> · 📅 {new Date(c.scheduledAt).toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>}
                </p>
                <CampaignStatsRow campaign={c} />
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                {c.status === 'draft' && (
                  <button style={{ background: COLORS.primaryLight, border: `1px solid rgba(64,196,168,0.2)`, borderRadius: LAYOUT.radiusSm, padding: '6px 14px', color: COLORS.primary, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>Invia</button>
                )}
                {c.status === 'sending' && (
                  <button style={{ background: COLORS.warningLight, border: `1px solid ${COLORS.warning}30`, borderRadius: LAYOUT.radiusSm, padding: '6px 14px', color: COLORS.warning, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>Pausa</button>
                )}
                <button style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '6px 14px', color: COLORS.textMuted, fontSize: FONT.xs, cursor: 'pointer' }}>···</button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: COLORS.textMuted }}>
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>📭</div>
            <p style={{ fontSize: FONT.sm }}>Nessuna campagna trovata</p>
          </div>
        )}
      </div>

      {showCreate && <CreateCampaignModal onClose={() => setShowCreate(false)} onCreated={c => setCampaigns([c, ...campaigns])} />}
    </div>
  );
}
