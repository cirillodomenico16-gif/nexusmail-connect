import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';
import { Automation, mockAutomations } from '../data/mockData';

const statusColors = { active: COLORS.success, paused: COLORS.warning, draft: COLORS.textMuted };
const statusLabels = { active: 'Attiva', paused: 'In Pausa', draft: 'Bozza' };

const triggerOptions = [
  { id: 'list_join', label: 'Iscrizione a lista', icon: '👤' },
  { id: 'email_opened', label: 'Email aperta', icon: '👁️' },
  { id: 'email_clicked', label: 'Link cliccato', icon: '🖱️' },
  { id: 'no_open_30', label: 'Nessuna apertura in 30gg', icon: '😴' },
  { id: 'import', label: 'Importazione lista', icon: '📂' },
  { id: 'date', label: 'Data specifica', icon: '📅' },
];

const stepTypes = [
  { id: 'email', label: 'Invia Email', icon: '📧', color: COLORS.primary },
  { id: 'wait', label: 'Attendi', icon: '⏳', color: COLORS.info },
  { id: 'condition', label: 'Condizione', icon: '🔀', color: COLORS.purple },
  { id: 'tag', label: 'Aggiungi Tag', icon: '🏷️', color: COLORS.warning },
  { id: 'end', label: 'Fine', icon: '🏁', color: COLORS.textMuted },
];

interface FlowStep {
  id: string;
  type: string;
  label: string;
  detail: string;
}

function FlowBuilder({ onClose }: { onClose: () => void }) {
  const [automName, setAutomName] = useState('');
  const [trigger, setTrigger] = useState('list_join');
  const [steps, setSteps] = useState<FlowStep[]>([
    { id: 's1', type: 'email', label: 'Email Benvenuto', detail: 'Oggetto: Benvenuto su Nexus!' },
    { id: 's2', type: 'wait', label: 'Attendi 3 giorni', detail: '72 ore' },
    { id: 's3', type: 'email', label: 'Follow-up', detail: 'Oggetto: Hai visto la nostra offerta?' },
  ]);
  const [_dragOver, _setDragOver] = useState<string | null>(null);

  const addStep = (type: string) => {
    const sType = stepTypes.find(s => s.id === type)!;
    const newStep: FlowStep = {
      id: `s${Date.now()}`, type,
      label: sType.label,
      detail: type === 'wait' ? '1 giorno' : type === 'email' ? 'Seleziona template...' : '...',
    };
    setSteps([...steps, newStep]);
  };

  const removeStep = (id: string) => setSteps(steps.filter(s => s.id !== id));

  return (
    <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, width: 720, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
        <div style={{ padding: '20px 28px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text }}>Crea Automazione</h2>
            <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Costruisci il tuo flusso automatico email</p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: COLORS.textMuted, fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
        </div>

        <div style={{ padding: '20px 28px', display: 'grid', gridTemplateColumns: '1fr 220px', gap: 20 }}>
          {/* Flow canvas */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>NOME AUTOMAZIONE *</label>
              <input value={automName} onChange={e => setAutomName(e.target.value)} placeholder="es. Welcome Sequence - Agenzie"
                style={{ width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
            </div>

            {/* Trigger */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 8 }}>TRIGGER (INNESCO)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {triggerOptions.map(t => (
                  <button key={t.id} onClick={() => setTrigger(t.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: LAYOUT.radiusSm, border: `1px solid ${trigger === t.id ? COLORS.primary : COLORS.border}`, background: trigger === t.id ? COLORS.primaryLight : 'transparent', color: trigger === t.id ? COLORS.primary : COLORS.textSecondary, fontSize: FONT.xs, fontWeight: trigger === t.id ? 700 : 400, cursor: 'pointer', transition: LAYOUT.transition }}>
                    <span>{t.icon}</span> {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Flow steps */}
            <div style={{ position: 'relative' }}>
              {/* Trigger node */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ background: COLORS.primaryLight, border: `2px solid ${COLORS.primary}`, borderRadius: LAYOUT.radius, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 0, width: '100%' }}>
                  <span style={{ fontSize: '1.2rem' }}>{triggerOptions.find(t => t.id === trigger)?.icon}</span>
                  <div>
                    <p style={{ fontSize: FONT.xs, fontWeight: 700, color: COLORS.primary }}>TRIGGER</p>
                    <p style={{ fontSize: FONT.sm, color: COLORS.text, fontWeight: 600 }}>{triggerOptions.find(t => t.id === trigger)?.label}</p>
                  </div>
                </div>

                {/* Steps */}
                {steps.map((step, _i) => {
                  const sType = stepTypes.find(s => s.id === step.type)!;
                  return (
                    <div key={step.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                      {/* Connector */}
                      <div style={{ width: 2, height: 24, background: COLORS.border, margin: '0 auto' }} />
                      <div style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginBottom: 0 }}>▼</div>

                      {/* Step node */}
                      <div
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = sType.color; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.border; }}
                        style={{ background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '12px 16px', width: '100%', display: 'flex', alignItems: 'center', gap: 12, transition: LAYOUT.transition, cursor: 'grab' }}>
                        <div style={{ width: 34, height: 34, borderRadius: '8px', background: sType.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: '1rem' }}>{sType.icon}</span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <input value={step.label} onChange={e => setSteps(steps.map(s => s.id === step.id ? { ...s, label: e.target.value } : s))}
                            style={{ background: 'transparent', border: 'none', color: COLORS.text, fontSize: FONT.sm, fontWeight: 600, outline: 'none', width: '100%' }} />
                          <input value={step.detail} onChange={e => setSteps(steps.map(s => s.id === step.id ? { ...s, detail: e.target.value } : s))}
                            style={{ background: 'transparent', border: 'none', color: COLORS.textMuted, fontSize: FONT.xs, outline: 'none', width: '100%', marginTop: 2 }} />
                        </div>
                        <button onClick={() => removeStep(step.id)} style={{ background: 'none', border: 'none', color: COLORS.textMuted, cursor: 'pointer', fontSize: '1rem', flexShrink: 0 }}>✕</button>
                      </div>
                    </div>
                  );
                })}

                {/* Add step connector */}
                <div style={{ width: 2, height: 24, background: COLORS.border }} />
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', width: '100%', marginTop: 8 }}>
                  {stepTypes.filter(s => s.id !== 'end').map(s => (
                    <button key={s.id} onClick={() => addStep(s.id)}
                      style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 20, border: `1px dashed ${s.color}`, background: s.color + '10', color: s.color, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>
                      + {s.icon} {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div>
            <div style={{ background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: 16 }}>
              <h4 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text, marginBottom: 14 }}>Statistiche</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[{ label: 'Step totali', val: steps.length }, { label: 'Durata stimata', val: `${steps.filter(s => s.type === 'wait').length * 3} giorni` }].map((s, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{s.label}</span>
                    <span style={{ fontSize: FONT.xs, fontWeight: 700, color: COLORS.text }}>{s.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '16px 28px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>Annulla</button>
          <button onClick={onClose} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 22px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer' }}>
            ✅ Salva & Attiva
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AutomationsPage() {
  const [automations, setAutomations] = useState<Automation[]>(mockAutomations);
  const [showBuilder, setShowBuilder] = useState(false);

  const toggleStatus = (id: string) => {
    setAutomations(automations.map(a => a.id === id
      ? { ...a, status: a.status === 'active' ? 'paused' : a.status === 'paused' ? 'active' : a.status }
      : a
    ));
  };

  return (
    <div style={{ padding: 28 }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Automazioni Attive', value: automations.filter(a => a.status === 'active').length, color: COLORS.success },
          { label: 'Utenti in Corso', value: automations.reduce((s, a) => s + a.enrolled, 0), color: COLORS.primary },
          { label: 'Completati', value: automations.reduce((s, a) => s + a.completed, 0), color: COLORS.info },
          { label: 'In Pausa', value: automations.filter(a => a.status === 'paused').length, color: COLORS.warning },
        ].map((s, i) => (
          <div key={i} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '16px 18px' }}>
            <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{s.label}</p>
            <p style={{ fontSize: FONT.xl, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Header action */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button onClick={() => setShowBuilder(true)} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 20px', color: '#fff', fontWeight: 700, fontSize: FONT.sm, cursor: 'pointer', boxShadow: `0 4px 12px ${COLORS.primaryGlow}` }}>
          ⟳ Nuova Automazione
        </button>
      </div>

      {/* Automations grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {automations.map(a => {
          const color = statusColors[a.status];
          const progress = a.enrolled > 0 ? (a.completed / a.enrolled) * 100 : 0;
          return (
            <div key={a.id} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: 20, transition: LAYOUT.transition }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = color + '40'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = COLORS.border}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>{a.name}</h3>
                  <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Trigger: {a.trigger}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0, marginLeft: 12 }}>
                  <span style={{ fontSize: FONT.xs, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: color + '18', color }}>{statusLabels[a.status]}</span>
                  {a.status !== 'draft' && (
                    <button onClick={() => toggleStatus(a.id)} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '4px 10px', color: COLORS.textSecondary, fontSize: FONT.xs, cursor: 'pointer' }}>
                      {a.status === 'active' ? '⏸' : '▶'}
                    </button>
                  )}
                </div>
              </div>

              {/* Flow steps preview */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 14, flexWrap: 'wrap' }}>
                {Array.from({ length: Math.min(a.steps, 6) }).map((_, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: 24, height: 24, borderRadius: '6px', background: COLORS.primaryLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>
                      {i % 2 === 0 ? '📧' : '⏳'}
                    </div>
                    {i < Math.min(a.steps, 6) - 1 && <div style={{ width: 12, height: 1, background: COLORS.border }} />}
                  </div>
                ))}
                {a.steps > 6 && <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>+{a.steps - 6}</span>}
                <span style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginLeft: 4 }}>{a.steps} step</span>
              </div>

              {/* Progress */}
              {a.enrolled > 0 && (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{a.enrolled} iscritti · {a.completed} completati</span>
                    <span style={{ fontSize: FONT.xs, color: COLORS.primary, fontWeight: 600 }}>{progress.toFixed(0)}%</span>
                  </div>
                  <div style={{ height: 4, background: COLORS.border, borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${progress}%`, background: COLORS.gradient, borderRadius: 2 }} />
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setShowBuilder(true)} style={{ flex: 1, background: COLORS.primaryLight, border: `1px solid rgba(64,196,168,0.2)`, borderRadius: LAYOUT.radiusSm, padding: '7px', color: COLORS.primary, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>
                  ✏️ Modifica
                </button>
                <button style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '7px 12px', color: COLORS.textMuted, fontSize: FONT.xs, cursor: 'pointer' }}>
                  📊
                </button>
              </div>
            </div>
          );
        })}

        {/* Add card */}
        <div onClick={() => setShowBuilder(true)} style={{ border: `2px dashed ${COLORS.border}`, borderRadius: LAYOUT.radius, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer', padding: 40, color: COLORS.textMuted, transition: LAYOUT.transition }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.primary; (e.currentTarget as HTMLElement).style.color = COLORS.primary; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.border; (e.currentTarget as HTMLElement).style.color = COLORS.textMuted; }}>
          <span style={{ fontSize: '2rem' }}>⟳</span>
          <span style={{ fontSize: FONT.sm, fontWeight: 600 }}>Nuova Automazione</span>
        </div>
      </div>

      {showBuilder && <FlowBuilder onClose={() => setShowBuilder(false)} />}
    </div>
  );
}