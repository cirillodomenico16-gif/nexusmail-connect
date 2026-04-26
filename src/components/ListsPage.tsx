import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';
import { ContactList, mockLists } from '../data/mockData';

interface ListsPageProps {
  onOpenList: (listId: string) => void;
}

const listColors = ['#40C4A8', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#EC4899', '#10B981', '#F97316'];

function CreateListModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: (name: string, desc: string, color: string) => void }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [color, setColor] = useState(listColors[0]);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const inputStyle = (field: string) => ({
    width: '100%', background: COLORS.bgInput,
    border: `1px solid ${focusedField === field ? COLORS.primary : COLORS.border}`,
    borderRadius: LAYOUT.radiusSm, padding: '10px 12px',
    color: COLORS.text, fontSize: FONT.sm, outline: 'none',
    transition: LAYOUT.transition,
    boxShadow: focusedField === field ? `0 0 0 3px ${COLORS.primaryLight}` : 'none',
  });

  return (
    <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, padding: 32, width: 460, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text }}>Nuova Lista</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: COLORS.textMuted, fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 6, letterSpacing: '0.04em' }}>NOME LISTA *</label>
          <input value={name} onChange={e => setName(e.target.value)}
            onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)}
            placeholder="es. Agenzie Immobiliari Milano"
            style={inputStyle('name')} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 6, letterSpacing: '0.04em' }}>DESCRIZIONE</label>
          <textarea value={desc} onChange={e => setDesc(e.target.value)}
            onFocus={() => setFocusedField('desc')} onBlur={() => setFocusedField(null)}
            placeholder="Descrizione opzionale della lista..."
            rows={3}
            style={{ ...inputStyle('desc'), resize: 'vertical' as const }} />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 8, letterSpacing: '0.04em' }}>COLORE LISTA</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {listColors.map(c => (
              <button key={c} onClick={() => setColor(c)} style={{
                width: 28, height: 28, borderRadius: '50%', background: c, border: `2px solid ${color === c ? '#fff' : 'transparent'}`,
                cursor: 'pointer', outline: color === c ? `2px solid ${c}` : 'none', outlineOffset: 2,
                transition: LAYOUT.transition,
              }} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>Annulla</button>
          <button onClick={() => name.trim() && onConfirm(name, desc, color)}
            disabled={!name.trim()}
            style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 22px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: name.trim() ? 'pointer' : 'not-allowed', opacity: name.trim() ? 1 : 0.5 }}>
            Crea Lista
          </button>
        </div>
      </div>
    </div>
  );
}

function ImportModal({ listName, onClose }: { listId: string; listName: string; onClose: () => void }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState<'upload' | 'mapping' | 'done'>('upload');
  const [importing, setImporting] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && (f.name.endsWith('.csv') || f.name.endsWith('.xlsx') || f.name.endsWith('.xls'))) {
      setFile(f);
    }
  };

  const handleImport = () => {
    setImporting(true);
    setTimeout(() => { setImporting(false); setStep('done'); }, 1800);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, padding: 32, width: 520, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: FONT.lg, fontWeight: 700, color: COLORS.text }}>Importa Contatti</h2>
            <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Lista: <strong style={{ color: COLORS.primary }}>{listName}</strong></p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: COLORS.textMuted, fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
        </div>

        {step === 'upload' && (
          <>
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              style={{
                border: `2px dashed ${dragging ? COLORS.primary : file ? COLORS.success : COLORS.border}`,
                borderRadius: LAYOUT.radius, padding: '40px 24px',
                textAlign: 'center', marginBottom: 20,
                background: dragging ? COLORS.primaryLight : file ? COLORS.successLight : 'transparent',
                transition: LAYOUT.transition,
              }}
            >
              {file ? (
                <>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>✅</div>
                  <p style={{ fontWeight: 600, color: COLORS.success, fontSize: FONT.sm }}>{file.name}</p>
                  <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginTop: 4 }}>{(file.size / 1024).toFixed(1)} KB</p>
                </>
              ) : (
                <>
                  <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📂</div>
                  <p style={{ fontWeight: 600, color: COLORS.text, marginBottom: 4, fontSize: FONT.sm }}>Trascina qui il tuo file</p>
                  <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginBottom: 16 }}>Supporta CSV, Excel (.xlsx, .xls)</p>
                  <label style={{ background: COLORS.primaryLight, border: `1px solid rgba(64,196,168,0.3)`, borderRadius: LAYOUT.radiusSm, padding: '8px 18px', color: COLORS.primary, fontSize: FONT.sm, fontWeight: 600, cursor: 'pointer' }}>
                    Sfoglia file
                    <input type="file" accept=".csv,.xlsx,.xls" style={{ display: 'none' }} onChange={e => e.target.files?.[0] && setFile(e.target.files[0])} />
                  </label>
                </>
              )}
            </div>
            <div style={{ background: COLORS.bgInput, borderRadius: LAYOUT.radiusSm, padding: '10px 14px', marginBottom: 20 }}>
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>
                <strong style={{ color: COLORS.textSecondary }}>Colonne riconosciute automaticamente:</strong> Email, Nome, Cognome, Telefono, Azienda, Tag
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={onClose} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>Annulla</button>
              <button onClick={() => file && setStep('mapping')} disabled={!file}
                style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 22px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: file ? 'pointer' : 'not-allowed', opacity: file ? 1 : 0.5 }}>
                Mappa Colonne →
              </button>
            </div>
          </>
        )}

        {step === 'mapping' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: FONT.sm, color: COLORS.textMuted, marginBottom: 16 }}>Mappa le colonne del tuo file con i campi di NexusMail:</p>
              {[
                { label: 'Email *', mapTo: 'email', required: true },
                { label: 'Nome', mapTo: 'firstname' },
                { label: 'Cognome', mapTo: 'lastname' },
                { label: 'Telefono', mapTo: 'phone' },
                { label: 'Azienda', mapTo: 'company' },
              ].map(field => (
                <div key={field.mapTo} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <span style={{ width: 100, fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, flexShrink: 0 }}>{field.label}</span>
                  <span style={{ color: COLORS.textMuted, fontSize: FONT.sm }}>→</span>
                  <select style={{ flex: 1, background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '7px 10px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }}>
                    <option value={field.mapTo}>{field.mapTo.toUpperCase()}</option>
                    <option>Colonna A</option>
                    <option>Colonna B</option>
                    <option>Ignora</option>
                  </select>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setStep('upload')} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 18px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>← Indietro</button>
              <button onClick={handleImport} disabled={importing}
                style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 22px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer', minWidth: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                {importing ? '⏳ Importazione...' : '✅ Avvia Importazione'}
              </button>
            </div>
          </>
        )}

        {step === 'done' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🎉</div>
            <h3 style={{ fontSize: FONT.xl, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>Importazione completata!</h3>
            <p style={{ fontSize: FONT.sm, color: COLORS.textMuted, marginBottom: 24 }}>I contatti sono stati aggiunti alla lista <strong style={{ color: COLORS.primary }}>{listName}</strong></p>
            <button onClick={onClose} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '11px 28px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer' }}>Chiudi</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ListsPage({ onOpenList }: ListsPageProps) {
  const [lists, setLists] = useState<ContactList[]>(mockLists);
  const [showCreate, setShowCreate] = useState(false);
  const [importListId, setImportListId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [focusedSearch, setFocusedSearch] = useState(false);

  const filtered = lists.filter(l => l.name.toLowerCase().includes(search.toLowerCase()));

  const handleCreate = (name: string, desc: string, color: string) => {
    const newList: ContactList = {
      id: `l${Date.now()}`, name, description: desc, contactCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      color, tags: [],
    };
    setLists([newList, ...lists]);
    setShowCreate(false);
  };

  const importList = lists.find(l => l.id === importListId);

  return (
    <div style={{ padding: 28 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: COLORS.bgCard, border: `1px solid ${focusedSearch ? COLORS.primary : COLORS.border}`,
            borderRadius: LAYOUT.radiusSm, padding: '8px 14px',
            transition: LAYOUT.transition, minWidth: 280,
            boxShadow: focusedSearch ? `0 0 0 3px ${COLORS.primaryLight}` : 'none',
          }}>
            <span style={{ color: COLORS.textMuted }}>🔍</span>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              onFocus={() => setFocusedSearch(true)} onBlur={() => setFocusedSearch(false)}
              placeholder="Cerca lista..."
              style={{ background: 'none', border: 'none', color: COLORS.text, fontSize: FONT.sm, outline: 'none', width: '100%' }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => setShowCreate(true)}
            style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '9px 20px', color: '#fff', fontWeight: 700, fontSize: FONT.sm, cursor: 'pointer', boxShadow: `0 4px 12px ${COLORS.primaryGlow}` }}>
            + Nuova Lista
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Liste Totali', value: lists.length, color: COLORS.primary },
          { label: 'Contatti Totali', value: lists.reduce((s, l) => s + l.contactCount, 0).toLocaleString(), color: COLORS.info },
          { label: 'Attive questo mese', value: '4', color: COLORS.success },
          { label: 'Importazioni oggi', value: '2', color: COLORS.purple },
        ].map((s, i) => (
          <div key={i} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '16px 18px' }}>
            <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginBottom: 4 }}>{s.label}</p>
            <p style={{ fontSize: FONT.xxl, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Lists grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {filtered.map(list => (
          <div
            key={list.id}
            onMouseEnter={() => setHoveredCard(list.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              background: hoveredCard === list.id ? COLORS.bgCardHover : COLORS.bgCard,
              border: `1px solid ${hoveredCard === list.id ? list.color + '40' : COLORS.border}`,
              borderRadius: LAYOUT.radius, padding: LAYOUT.cardPad,
              transition: LAYOUT.transition, cursor: 'pointer',
              transform: hoveredCard === list.id ? 'translateY(-2px)' : 'none',
              boxShadow: hoveredCard === list.id ? `0 8px 24px rgba(0,0,0,0.3)` : 'none',
              position: 'relative', overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: list.color, borderRadius: `${LAYOUT.radius} ${LAYOUT.radius} 0 0` }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: '9px', background: list.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: list.color }} />
                </div>
                <div>
                  <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text, lineHeight: 1.2 }}>{list.name}</h3>
                  <p style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Aggiornata: {list.updatedAt}</p>
                </div>
              </div>
              <div style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>···</div>
            </div>

            {list.description && (
              <p style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginBottom: 16, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' }}>
                {list.description}
              </p>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <span style={{ fontSize: FONT.xxl, fontWeight: 800, color: COLORS.text }}>{list.contactCount.toLocaleString()}</span>
                <span style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginLeft: 4 }}>contatti</span>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                {list.tags.map(tag => (
                  <span key={tag} style={{ fontSize: FONT.xs, background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: '2px 8px', color: COLORS.textMuted }}>{tag}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={e => { e.stopPropagation(); onOpenList(list.id); }}
                style={{ flex: 1, background: COLORS.primaryLight, border: `1px solid rgba(64,196,168,0.2)`, borderRadius: LAYOUT.radiusSm, padding: '7px 0', color: COLORS.primary, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>
                Apri Lista
              </button>
              <button
                onClick={e => { e.stopPropagation(); setImportListId(list.id); }}
                style={{ flex: 1, background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '7px 0', color: COLORS.textSecondary, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>
                📂 Importa
              </button>
            </div>
          </div>
        ))}

        {/* Add new list card */}
        <div
          onClick={() => setShowCreate(true)}
          style={{
            border: `2px dashed ${COLORS.border}`, borderRadius: LAYOUT.radius,
            padding: LAYOUT.cardPad, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 10,
            cursor: 'pointer', transition: LAYOUT.transition, minHeight: 180,
            color: COLORS.textMuted,
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.primary; (e.currentTarget as HTMLElement).style.color = COLORS.primary; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.border; (e.currentTarget as HTMLElement).style.color = COLORS.textMuted; }}
        >
          <span style={{ fontSize: '1.8rem' }}>+</span>
          <span style={{ fontSize: FONT.sm, fontWeight: 600 }}>Nuova Lista</span>
        </div>
      </div>

      {showCreate && <CreateListModal onClose={() => setShowCreate(false)} onConfirm={handleCreate} />}
      {importListId && importList && <ImportModal listId={importListId} listName={importList.name} onClose={() => setImportListId(null)} />}
    </div>
  );
}
