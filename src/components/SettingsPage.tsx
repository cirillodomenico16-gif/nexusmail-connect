import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';
import { SmtpProfile, User, mockSmtpProfiles, mockUsers } from '../data/mockData';

type SettingsTab = 'smtp' | 'users' | 'account';

function SmtpSection() {
  const [profiles, setProfiles] = useState<SmtpProfile[]>(mockSmtpProfiles);
  const [showAddModal, setShowAddModal] = useState(false);
  const [testingId, setTestingId] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<Record<string, 'ok' | 'fail'>>({});
  const [newProfile, setNewProfile] = useState<Partial<SmtpProfile>>({
    type: 'ionos', encryption: 'SSL', port: 465, isDefault: false,
  });

  const handleTest = (id: string) => {
    setTestingId(id);
    setTimeout(() => {
      setTestingId(null);
      setTestResult({ ...testResult, [id]: Math.random() > 0.2 ? 'ok' : 'fail' });
    }, 2000);
  };

  const handleAdd = () => {
    const profile: SmtpProfile = {
      id: `s${Date.now()}`,
      name: newProfile.name || 'Nuovo Profilo',
      type: newProfile.type as SmtpProfile['type'] || 'ionos',
      fromName: newProfile.fromName || '',
      fromEmail: newProfile.fromEmail || '',
      host: newProfile.host || '',
      port: newProfile.port || 465,
      username: newProfile.username || '',
      encryption: newProfile.encryption as SmtpProfile['encryption'] || 'SSL',
      isDefault: false,
      isVerified: false,
    };
    setProfiles([...profiles, profile]);
    setShowAddModal(false);
    setNewProfile({ type: 'ionos', encryption: 'SSL', port: 465, isDefault: false });
  };

  const setDefault = (id: string) => setProfiles(profiles.map(p => ({ ...p, isDefault: p.id === id })));

  const inputStyle = { width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>Profili SMTP</h2>
          <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Configura i tuoi account email per l'invio delle campagne</p>
        </div>
        <button onClick={() => setShowAddModal(true)} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: '#fff', fontWeight: 700, fontSize: FONT.sm, cursor: 'pointer' }}>
          + Aggiungi Profilo
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {profiles.map(p => {
          const testRes = testResult[p.id];
          const isTesting = testingId === p.id;
          return (
            <div key={p.id} style={{ background: COLORS.bgCard, border: `1px solid ${p.isDefault ? COLORS.primary + '40' : COLORS.border}`, borderRadius: LAYOUT.radius, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                {/* Icon */}
                <div style={{ width: 44, height: 44, borderRadius: '10px', background: p.type === 'gmail' ? '#EA433518' : COLORS.primaryLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                  {p.type === 'gmail' ? '📬' : '✉️'}
                </div>

                {/* Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text }}>{p.name}</h3>
                    {p.isDefault && <span style={{ fontSize: FONT.xs, fontWeight: 600, background: COLORS.primaryLight, color: COLORS.primary, padding: '2px 8px', borderRadius: 20 }}>Default</span>}
                    <span style={{ fontSize: FONT.xs, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: p.isVerified ? COLORS.successLight : COLORS.warningLight, color: p.isVerified ? COLORS.success : COLORS.warning }}>
                      {p.isVerified ? '✅ Verificato' : '⚠️ Non verificato'}
                    </span>
                    {testRes && (
                      <span style={{ fontSize: FONT.xs, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: testRes === 'ok' ? COLORS.successLight : COLORS.dangerLight, color: testRes === 'ok' ? COLORS.success : COLORS.danger }}>
                        {testRes === 'ok' ? '✅ Test OK' : '❌ Test fallito'}
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Da: <strong style={{ color: COLORS.textSecondary }}>{p.fromName} &lt;{p.fromEmail}&gt;</strong></span>
                    <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>SMTP: <strong style={{ color: COLORS.textSecondary }}>{p.host}:{p.port}</strong></span>
                    <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Cifratura: <strong style={{ color: COLORS.textSecondary }}>{p.encryption}</strong></span>
                    <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Tipo: <strong style={{ color: COLORS.textSecondary }}>{p.type.toUpperCase()}</strong></span>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button onClick={() => handleTest(p.id)} disabled={isTesting}
                    style={{ background: isTesting ? COLORS.infoLight : 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '6px 14px', color: isTesting ? COLORS.info : COLORS.textSecondary, fontSize: FONT.xs, fontWeight: 600, cursor: isTesting ? 'not-allowed' : 'pointer' }}>
                    {isTesting ? '⏳ Test...' : '🔌 Testa'}
                  </button>
                  {!p.isDefault && (
                    <button onClick={() => setDefault(p.id)} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '6px 14px', color: COLORS.textSecondary, fontSize: FONT.xs, cursor: 'pointer' }}>
                      Imposta Default
                    </button>
                  )}
                </div>
              </div>

              {/* Gmail special notice */}
              {p.type === 'gmail' && !p.isVerified && (
                <div style={{ marginTop: 12, background: COLORS.warningLight, border: `1px solid ${COLORS.warning}30`, borderRadius: LAYOUT.radiusSm, padding: '10px 14px', fontSize: FONT.xs }}>
                  <span style={{ color: COLORS.warning, fontWeight: 600 }}>⚠️ Gmail richiede una App Password </span>
                  <span style={{ color: COLORS.textMuted }}>— Vai su Google Account → Sicurezza → Password app. Usa quella come password SMTP.</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Supported providers info */}
      <div style={{ marginTop: 24, background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: 20 }}>
        <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text, marginBottom: 14 }}>Provider Supportati</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { name: 'Ionos', icon: '✉️', host: 'smtp.ionos.it', port: '465 (SSL)', tip: 'Raccomandato per Nexus' },
            { name: 'Gmail', icon: '📬', host: 'smtp.gmail.com', port: '587 (TLS)', tip: 'Richiede App Password' },
            { name: 'Custom SMTP', icon: '⚙️', host: 'Personalizzato', port: 'Personalizzato', tip: 'Qualsiasi provider SMTP' },
          ].map((prov, i) => (
            <div key={i} style={{ background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: '1.2rem' }}>{prov.icon}</span>
                <span style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text }}>{prov.name}</span>
              </div>
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Host: {prov.host}</p>
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Porta: {prov.port}</p>
              <p style={{ fontSize: FONT.xs, color: COLORS.primary, marginTop: 6 }}>{prov.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Add profile modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
          onClick={e => e.target === e.currentTarget && setShowAddModal(false)}>
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, padding: 32, width: 500, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
              <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text }}>Nuovo Profilo SMTP</h2>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', color: COLORS.textMuted, fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
            </div>

            {/* Type selector */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 8 }}>TIPO PROVIDER</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {([{ id: 'ionos', label: '✉️ Ionos', defaults: { host: 'smtp.ionos.it', port: 465, encryption: 'SSL' as SmtpProfile['encryption'] } },
                  { id: 'gmail', label: '📬 Gmail', defaults: { host: 'smtp.gmail.com', port: 587, encryption: 'TLS' as SmtpProfile['encryption'] } },
                  { id: 'custom', label: '⚙️ Custom', defaults: { host: '', port: 587, encryption: 'TLS' as SmtpProfile['encryption'] } }
                ] as const).map(t => (
                  <button key={t.id} onClick={() => setNewProfile({ ...newProfile, type: t.id as SmtpProfile['type'], ...t.defaults })}
                    style={{ flex: 1, padding: '9px', borderRadius: LAYOUT.radiusSm, border: `1px solid ${newProfile.type === t.id ? COLORS.primary : COLORS.border}`, background: newProfile.type === t.id ? COLORS.primaryLight : 'transparent', color: newProfile.type === t.id ? COLORS.primary : COLORS.textSecondary, fontSize: FONT.xs, fontWeight: newProfile.type === t.id ? 700 : 400, cursor: 'pointer', transition: LAYOUT.transition }}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              {[
                { key: 'name', label: 'NOME PROFILO *', placeholder: 'es. Ionos Nexus' },
                { key: 'fromName', label: 'NOME MITTENTE', placeholder: 'Nexus Digital' },
                { key: 'fromEmail', label: 'EMAIL MITTENTE *', placeholder: 'outreach@nexusdigital.it' },
                { key: 'username', label: 'USERNAME SMTP', placeholder: 'stesso dell\'email' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 4 }}>{f.label}</label>
                  <input value={(newProfile as Record<string, string | number>)[f.key]?.toString() || ''} onChange={e => setNewProfile({ ...newProfile, [f.key]: e.target.value })} placeholder={f.placeholder} style={inputStyle} />
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 4 }}>HOST SMTP *</label>
                <input value={newProfile.host || ''} onChange={e => setNewProfile({ ...newProfile, host: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 4 }}>PORTA</label>
                <input type="number" value={newProfile.port || ''} onChange={e => setNewProfile({ ...newProfile, port: parseInt(e.target.value) })} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 4 }}>CIFRATURA</label>
                <select value={newProfile.encryption} onChange={e => setNewProfile({ ...newProfile, encryption: e.target.value as SmtpProfile['encryption'] })} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option>SSL</option><option>TLS</option><option>none</option>
                </select>
              </div>
            </div>

            {newProfile.type === 'gmail' && (
              <div style={{ background: COLORS.warningLight, border: `1px solid ${COLORS.warning}30`, borderRadius: LAYOUT.radiusSm, padding: '10px 14px', fontSize: FONT.xs, marginBottom: 16 }}>
                <strong style={{ color: COLORS.warning }}>Gmail:</strong>
                <span style={{ color: COLORS.textMuted }}> Inserisci come password la "App Password" generata da Google Account → Sicurezza → Password app.</span>
              </div>
            )}

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 4 }}>PASSWORD SMTP</label>
              <input type="password" placeholder="••••••••••••" style={inputStyle} />
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>Annulla</button>
              <button onClick={handleAdd} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 22px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer' }}>Aggiungi Profilo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function UsersSection() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<User['role']>('editor');

  const roleColors: Record<string, string> = { admin: COLORS.primary, editor: COLORS.info, viewer: COLORS.textMuted };
  const roleLabels: Record<string, string> = { admin: 'Admin', editor: 'Editor', viewer: 'Visualizzatore' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>Gestione Team</h2>
          <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Invita membri e gestisci i permessi di accesso</p>
        </div>
        <button onClick={() => setShowInvite(true)} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: '#fff', fontWeight: 700, fontSize: FONT.sm, cursor: 'pointer' }}>
          + Invita Membro
        </button>
      </div>

      {/* Roles legend */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
        {[
          { role: 'admin', desc: 'Accesso completo, gestione utenti, impostazioni', perms: ['Campagne', 'Liste', 'Template', 'Automazioni', 'Impostazioni', 'Utenti'] },
          { role: 'editor', desc: 'Crea e modifica campagne, gestisce liste', perms: ['Campagne', 'Liste', 'Template', 'Automazioni'] },
          { role: 'viewer', desc: 'Solo visualizzazione dashboard e statistiche', perms: ['Dashboard', 'Report'] },
        ].map(r => (
          <div key={r.role} style={{ background: COLORS.bgCard, border: `1px solid ${roleColors[r.role]}30`, borderRadius: LAYOUT.radius, padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <span style={{ fontSize: FONT.xs, fontWeight: 700, color: roleColors[r.role], background: roleColors[r.role] + '18', padding: '2px 8px', borderRadius: 20 }}>{roleLabels[r.role]}</span>
            </div>
            <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginBottom: 8, lineHeight: 1.5 }}>{r.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {r.perms.map(p => <span key={p} style={{ fontSize: FONT.xs, color: COLORS.textSecondary, background: COLORS.bgInput, borderRadius: 4, padding: '1px 6px' }}>{p}</span>)}
            </div>
          </div>
        ))}
      </div>

      {/* Users list */}
      <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px 120px', padding: '10px 20px', background: COLORS.bgInput, borderBottom: `1px solid ${COLORS.border}` }}>
          {['Utente', 'Email', 'Ruolo', 'Azioni'].map(h => (
            <span key={h} style={{ fontSize: FONT.xs, fontWeight: 700, color: COLORS.textMuted, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{h}</span>
          ))}
        </div>
        {users.map((user, i) => (
          <div key={user.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px 120px', padding: '14px 20px', borderBottom: i < users.length - 1 ? `1px solid ${COLORS.borderLight}` : 'none', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: COLORS.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: FONT.xs, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{user.avatar}</div>
              <div>
                <p style={{ fontSize: FONT.sm, fontWeight: 600, color: COLORS.text }}>{user.name}</p>
                <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Ultimo accesso: {new Date(user.lastLogin).toLocaleDateString('it-IT')}</p>
              </div>
            </div>
            <span style={{ fontSize: FONT.sm, color: COLORS.textSecondary }}>{user.email}</span>
            <select value={user.role} onChange={e => setUsers(users.map(u => u.id === user.id ? { ...u, role: e.target.value as User['role'] } : u))}
              style={{ background: roleColors[user.role] + '18', border: `1px solid ${roleColors[user.role]}30`, borderRadius: 20, padding: '4px 10px', color: roleColors[user.role], fontSize: FONT.xs, fontWeight: 700, outline: 'none', cursor: 'pointer' }}>
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="viewer">Viewer</option>
            </select>
            <div style={{ display: 'flex', gap: 6 }}>
              {user.role !== 'admin' && (
                <button onClick={() => setUsers(users.filter(u => u.id !== user.id))} style={{ background: COLORS.dangerLight, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '5px 10px', color: COLORS.danger, fontSize: FONT.xs, cursor: 'pointer' }}>Rimuovi</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {showInvite && (
        <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
          onClick={e => e.target === e.currentTarget && setShowInvite(false)}>
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, padding: 32, width: 420, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
            <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text, marginBottom: 20 }}>Invita Membro</h2>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>EMAIL *</label>
              <input type="email" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} placeholder="nome@esempio.com"
                style={{ width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>RUOLO</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {(['editor', 'viewer'] as User['role'][]).map(r => (
                  <button key={r} onClick={() => setInviteRole(r)}
                    style={{ flex: 1, padding: '9px', borderRadius: LAYOUT.radiusSm, border: `1px solid ${inviteRole === r ? COLORS.primary : COLORS.border}`, background: inviteRole === r ? COLORS.primaryLight : 'transparent', color: inviteRole === r ? COLORS.primary : COLORS.textSecondary, fontSize: FONT.xs, fontWeight: inviteRole === r ? 700 : 400, cursor: 'pointer', transition: LAYOUT.transition }}>
                    {roleLabels[r]}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setShowInvite(false)} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>Annulla</button>
              <button onClick={() => setShowInvite(false)} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 22px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer' }}>📧 Invia Invito</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('smtp');

  const tabs: { id: SettingsTab; label: string; icon: string }[] = [
    { id: 'smtp', label: 'Profili SMTP', icon: '📡' },
    { id: 'users', label: 'Team & Utenti', icon: '👥' },
    { id: 'account', label: 'Account', icon: '⚙️' },
  ];

  return (
    <div style={{ padding: 28 }}>
      {/* Tab navigation */}
      <div style={{ display: 'flex', gap: 4, background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: 4, width: 'fit-content', marginBottom: 24 }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 18px', borderRadius: LAYOUT.radiusSm, border: 'none', background: activeTab === tab.id ? COLORS.primaryLight : 'transparent', color: activeTab === tab.id ? COLORS.primary : COLORS.textSecondary, fontSize: FONT.sm, fontWeight: activeTab === tab.id ? 700 : 400, cursor: 'pointer', transition: LAYOUT.transition }}>
            <span>{tab.icon}</span> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'smtp' && <SmtpSection />}
      {activeTab === 'users' && <UsersSection />}
      {activeTab === 'account' && (
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: 24 }}>
          <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text, marginBottom: 20 }}>Impostazioni Account</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[{ label: 'Nome', val: 'Domenico Cirillo' }, { label: 'Email', val: 'cirillodomenico16@gmail.com' }, { label: 'Azienda', val: 'Nexus Digital' }, { label: 'Sito Web', val: 'fromnexus.com' }].map(f => (
              <div key={f.label}>
                <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 5 }}>{f.label.toUpperCase()}</label>
                <input defaultValue={f.val} style={{ width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
            <button style={{ background: 'linear-gradient(135deg, #40C4A8 0%, #2fa888 100%)', border: 'none', borderRadius: '6px', padding: '9px 22px', color: '#fff', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer' }}>Salva Modifiche</button>
          </div>
        </div>
      )}
    </div>
  );
}
