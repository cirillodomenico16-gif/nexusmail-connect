import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';
import { mockContacts, mockLists, Contact } from '../data/mockData';

interface ContactsPageProps {
  listId: string;
  onBack: () => void;
}

const statusColor: Record<string, string> = {
  active: '#10B981', unsubscribed: '#F59E0B', bounced: '#EF4444', pending: '#3B82F6',
};
const statusLabel: Record<string, string> = {
  active: 'Attivo', unsubscribed: 'Disiscritto', bounced: 'Bounce', pending: 'In attesa',
};

export default function ContactsPage({ listId, onBack }: ContactsPageProps) {
  const list = mockLists.find(l => l.id === listId);
  const allContacts = mockContacts.filter(c => c.listId === listId);
  const [contacts, setContacts] = useState<Contact[]>(allContacts);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'email' | 'date'>('date');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showAddModal, setShowAddModal] = useState(false);
  const [focusedSearch, setFocusedSearch] = useState(false);

  // New contact form state
  const [newContact, setNewContact] = useState({ firstName: '', lastName: '', email: '', phone: '', company: '' });

  const filtered = contacts
    .filter(c => filterStatus === 'all' || c.status === filterStatus)
    .filter(c =>
      `${c.firstName} ${c.lastName} ${c.email} ${c.company}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
      if (sortBy === 'email') return a.email.localeCompare(b.email);
      return b.addedAt.localeCompare(a.addedAt);
    });

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelectedIds(next);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(filtered.map(c => c.id)));
  };

  const handleAddContact = () => {
    if (!newContact.email.trim()) return;
    const c: Contact = {
      id: `c${Date.now()}`, listId, ...newContact, status: 'active',
      addedAt: new Date().toISOString().split('T')[0], tags: [],
    };
    setContacts([c, ...contacts]);
    setNewContact({ firstName: '', lastName: '', email: '', phone: '', company: '' });
    setShowAddModal(false);
  };

  return (
    <div style={{ padding: 28 }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, fontSize: FONT.sm }}>
        <span onClick={onBack} style={{ color: COLORS.textMuted, cursor: 'pointer', transition: LAYOUT.transition }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = COLORS.primary}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = COLORS.textMuted}>
          ← Liste
        </span>
        <span style={{ color: COLORS.border }}>/</span>
        <span style={{ color: COLORS.text, fontWeight: 600 }}>{list?.name}</span>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Totale', value: contacts.length, color: COLORS.primary },
          { label: 'Attivi', value: contacts.filter(c => c.status === 'active').length, color: COLORS.success },
          { label: 'Disiscritti', value: contacts.filter(c => c.status === 'unsubscribed').length, color: COLORS.warning },
          { label: 'Bounce', value: contacts.filter(c => c.status === 'bounced').length, color: COLORS.danger },
        ].map((s, i) => (
          <div key={i} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '14px 18px' }}>
            <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{s.label}</p>
            <p style={{ fontSize: FONT.xl, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: COLORS.bgCard, border: `1px solid ${focusedSearch ? COLORS.primary : COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 14px', flex: 1, maxWidth: 320, transition: LAYOUT.transition, boxShadow: focusedSearch ? `0 0 0 3px ${COLORS.primaryLight}` : 'none' }}>
          <span style={{ color: COLORS.textMuted }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} onFocus={() => setFocusedSearch(true)} onBlur={() => setFocusedSearch(false)} placeholder="Cerca contatto..." style={{ background: 'none', border: 'none', color: COLORS.text, fontSize: FONT.sm, outline: 'none', width: '100%' }} />
        </div>

        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 12px', color: COLORS.textSecondary, fontSize: FONT.sm, outline: 'none', cursor: 'pointer' }}>
          <option value="all">Tutti gli status</option>
          <option value="active">Attivi</option>
          <option value="unsubscribed">Disiscritti</option>
          <option value="bounced">Bounce</option>
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value as 'name' | 'email' | 'date')} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 12px', color: COLORS.textSecondary, fontSize: FONT.sm, outline: 'none', cursor: 'pointer' }}>
          <option value="date">Data aggiunta</option>
          <option value="name">Nome</option>
          <option value="email">Email</option>
        </select>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          {selectedIds.size > 0 && (
            <button onClick={() => setContacts(contacts.filter(c => !selectedIds.has(c.id)))}
              style={{ background: COLORS.dangerLight, border: `1px solid ${COLORS.danger}40`, borderRadius: LAYOUT.radiusSm, padding: '8px 14px', color: COLORS.danger, fontSize: FONT.sm, fontWeight: 600, cursor: 'pointer' }}>
              🗑️ Elimina ({selectedIds.size})
            </button>
          )}
          <button onClick={() => setShowAddModal(true)} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '8px 16px', color: '#fff', fontWeight: 700, fontSize: FONT.sm, cursor: 'pointer' }}>
            + Aggiungi
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, overflow: 'hidden' }}>
        {/* Table header */}
        <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 1fr 1fr 120px 90px', gap: 0, padding: '10px 16px', borderBottom: `1px solid ${COLORS.border}`, background: COLORS.bgInput }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <input type="checkbox" checked={selectedIds.size === filtered.length && filtered.length > 0} onChange={toggleSelectAll}
              style={{ width: 15, height: 15, accentColor: COLORS.primary, cursor: 'pointer' }} />
          </div>
          {['Nome', 'Email', 'Azienda', 'Status', 'Data'].map(h => (
            <div key={h} style={{ fontSize: FONT.xs, fontWeight: 700, color: COLORS.textMuted, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{h}</div>
          ))}
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div style={{ padding: '48px', textAlign: 'center', color: COLORS.textMuted }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📭</div>
            <p style={{ fontSize: FONT.sm }}>Nessun contatto trovato</p>
          </div>
        ) : filtered.map((c, i) => (
          <div key={c.id} style={{
            display: 'grid', gridTemplateColumns: '40px 1fr 1fr 1fr 120px 90px',
            gap: 0, padding: '11px 16px',
            borderBottom: i < filtered.length - 1 ? `1px solid ${COLORS.borderLight}` : 'none',
            background: selectedIds.has(c.id) ? COLORS.primaryLight : 'transparent',
            transition: 'background 0.1s ease',
          }}
            onMouseEnter={e => { if (!selectedIds.has(c.id)) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
            onMouseLeave={e => { if (!selectedIds.has(c.id)) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" checked={selectedIds.has(c.id)} onChange={() => toggleSelect(c.id)}
                style={{ width: 15, height: 15, accentColor: COLORS.primary, cursor: 'pointer' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: COLORS.primaryLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: FONT.xs, fontWeight: 700, color: COLORS.primary, flexShrink: 0 }}>
                {c.firstName[0]}{c.lastName[0]}
              </div>
              <span style={{ fontSize: FONT.sm, fontWeight: 500, color: COLORS.text }}>{c.firstName} {c.lastName}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: FONT.sm, color: COLORS.textSecondary }}>{c.email}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: FONT.sm, color: COLORS.textMuted }}>{c.company || '—'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: FONT.xs, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: statusColor[c.status] + '18', color: statusColor[c.status] }}>
                {statusLabel[c.status]}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{c.addedAt}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Contact Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
          onClick={e => e.target === e.currentTarget && setShowAddModal(false)}>
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, padding: 32, width: 440, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
              <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text }}>Aggiungi Contatto</h2>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', color: COLORS.textMuted, fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              {[{ key: 'firstName', label: 'Nome' }, { key: 'lastName', label: 'Cognome' }].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, display: 'block', marginBottom: 4 }}>{f.label}</label>
                  <input value={(newContact as Record<string, string>)[f.key]} onChange={e => setNewContact({ ...newContact, [f.key]: e.target.value })}
                    style={{ width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
                </div>
              ))}
            </div>
            {[{ key: 'email', label: 'Email *', type: 'email' }, { key: 'phone', label: 'Telefono', type: 'tel' }, { key: 'company', label: 'Azienda', type: 'text' }].map(f => (
              <div key={f.key} style={{ marginBottom: 12 }}>
                <label style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, display: 'block', marginBottom: 4 }}>{f.label}</label>
                <input type={f.type} value={(newContact as Record<string, string>)[f.key]} onChange={e => setNewContact({ ...newContact, [f.key]: e.target.value })}
                  style={{ width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>Annulla</button>
              <button onClick={handleAddContact} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 22px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer' }}>Aggiungi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
