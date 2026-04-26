import { useState, useRef, useCallback } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';

const SPAM_WORDS = ['gratis', 'gratuito', 'clicca qui', 'offerta speciale', 'guadagna', 'urgente', 'soldi', 'vincitore', 'premio', 'clicca subito', 'acquista ora', 'sconto imperdibile', 'act now', 'free', 'click here', 'winner', 'cash'];

function spamCheck(text: string): { score: number; issues: string[] } {
  const lower = text.toLowerCase();
  const issues: string[] = [];
  let score = 100;

  SPAM_WORDS.forEach(w => { if (lower.includes(w)) { issues.push(`Parola spam: "${w}"`); score -= 10; } });
  if ((text.match(/!/g) || []).length > 3) { issues.push('Troppi punti esclamativi (!)'); score -= 8; }
  if (text === text.toUpperCase() && text.length > 10) { issues.push('Testo tutto in MAIUSCOLO'); score -= 15; }
  if ((text.match(/[€$]{2,}/g) || []).length > 0) { issues.push('Troppi simboli valuta'); score -= 10; }

  return { score: Math.max(0, score), issues };
}

const toolbarGroups = [
  {
    label: 'Formato',
    tools: [
      { cmd: 'bold', icon: 'B', title: 'Grassetto', style: { fontWeight: 800 } },
      { cmd: 'italic', icon: 'I', title: 'Corsivo', style: { fontStyle: 'italic' } },
      { cmd: 'underline', icon: 'U', title: 'Sottolineato', style: { textDecoration: 'underline' } },
      { cmd: 'strikeThrough', icon: 'S̶', title: 'Barrato', style: {} },
    ]
  },
  {
    label: 'Allineamento',
    tools: [
      { cmd: 'justifyLeft', icon: '≡L', title: 'Sinistra', style: {} },
      { cmd: 'justifyCenter', icon: '≡C', title: 'Centro', style: {} },
      { cmd: 'justifyRight', icon: '≡R', title: 'Destra', style: {} },
    ]
  },
  {
    label: 'Liste',
    tools: [
      { cmd: 'insertUnorderedList', icon: '• —', title: 'Lista puntata', style: {} },
      { cmd: 'insertOrderedList', icon: '1.—', title: 'Lista numerata', style: {} },
    ]
  },
];

const fontSizes = ['12', '14', '16', '18', '20', '24', '28', '32', '36'];

export default function TemplateEditorPage() {
  const [subject, setSubject] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [templateName, setTemplateName] = useState('');
  const [activeFormat, setActiveFormat] = useState<Set<string>>(new Set());
  const [fontSize, setFontSize] = useState('16');
  const [textColor, setTextColor] = useState('#E7EBEF');
  const [bgColor, setBgColor] = useState('#0B0F19');
  const [showSpamCheck, setShowSpamCheck] = useState(false);
  const [spamResult, setSpamResult] = useState<{ score: number; issues: string[] } | null>(null);
  const [saved, setSaved] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkUrl, setLinkUrl] = useState('https://');
  const [linkText, setLinkText] = useState('');
  const editorRef = useRef<HTMLDivElement>(null);

  const execCmd = useCallback((cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    editorRef.current?.focus();
  }, []);

  const handleFormat = (cmd: string) => {
    execCmd(cmd);
    const next = new Set(activeFormat);
    next.has(cmd) ? next.delete(cmd) : next.add(cmd);
    setActiveFormat(next);
  };

  const handleImageInsert = () => {
    const url = prompt('URL immagine:', 'https://');
    if (url) {
      execCmd('insertImage', url);
    }
  };

  const handleLink = () => {
    const sel = window.getSelection();
    if (sel && sel.toString()) setLinkText(sel.toString());
    setShowLinkModal(true);
  };

  const confirmLink = () => {
    if (linkUrl && linkText) {
      execCmd('insertHTML', `<a href="${linkUrl}" style="color:#40C4A8;text-decoration:underline;">${linkText}</a>`);
    }
    setShowLinkModal(false);
    setLinkUrl('https://');
    setLinkText('');
  };

  const runSpamCheck = () => {
    const text = editorRef.current?.innerText || '';
    const full = `${subject} ${text}`;
    const result = spamCheck(full);
    setSpamResult(result);
    setShowSpamCheck(true);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const scoreColor = (score: number) => score >= 80 ? COLORS.success : score >= 60 ? COLORS.warning : COLORS.danger;
  const scoreLabel = (score: number) => score >= 80 ? 'Ottimo' : score >= 60 ? 'Attenzione' : 'Rischio Spam';

  const toolbarBtnStyle = (active: boolean) => ({
    background: active ? COLORS.primaryLight : 'transparent',
    border: `1px solid ${active ? 'rgba(64,196,168,0.3)' : 'transparent'}`,
    borderRadius: LAYOUT.radiusSm,
    padding: '5px 9px', color: active ? COLORS.primary : COLORS.textSecondary,
    fontSize: FONT.sm, cursor: 'pointer', transition: LAYOUT.transition,
    fontWeight: active ? 700 : 400,
  });

  return (
    <div style={{ padding: 28, display: 'flex', gap: 20, height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      {/* Left: Editor */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
        {/* Template meta */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '16px 20px', display: 'flex', gap: 12, alignItems: 'center' }}>
          <input value={templateName} onChange={e => setTemplateName(e.target.value)} placeholder="Nome template..."
            style={{ flex: 1, background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={runSpamCheck} style={{ background: COLORS.warningLight, border: `1px solid ${COLORS.warning}30`, borderRadius: LAYOUT.radiusSm, padding: '7px 14px', color: COLORS.warning, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>
              🛡️ Check Antispam
            </button>
            <button onClick={handleSave} style={{ background: saved ? COLORS.successLight : COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '7px 18px', color: saved ? COLORS.success : '#fff', fontSize: FONT.xs, fontWeight: 700, cursor: 'pointer', transition: LAYOUT.transition }}>
              {saved ? '✅ Salvato!' : '💾 Salva Template'}
            </button>
          </div>
        </div>

        {/* Subject & preview */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Oggetto email *"
            style={{ background: 'transparent', border: 'none', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: 8, color: COLORS.text, fontSize: FONT.md, fontWeight: 600, outline: 'none', width: '100%' }} />
          <input value={previewText} onChange={e => setPreviewText(e.target.value)} placeholder="Testo di anteprima (preview text)..."
            style={{ background: 'transparent', border: 'none', color: COLORS.textMuted, fontSize: FONT.xs, outline: 'none', width: '100%' }} />
        </div>

        {/* Toolbar */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '10px 16px', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {toolbarGroups.map((group, gi) => (
            <div key={gi} style={{ display: 'flex', gap: 4, alignItems: 'center', paddingRight: 8, borderRight: gi < toolbarGroups.length - 1 ? `1px solid ${COLORS.border}` : 'none', marginRight: gi < toolbarGroups.length - 1 ? 8 : 0 }}>
              {group.tools.map(tool => (
                <button key={tool.cmd} onClick={() => handleFormat(tool.cmd)} title={tool.title}
                  style={toolbarBtnStyle(activeFormat.has(tool.cmd))}>
                  <span style={tool.style as React.CSSProperties}>{tool.icon}</span>
                </button>
              ))}
            </div>
          ))}

          {/* Font size */}
          <select value={fontSize} onChange={e => { setFontSize(e.target.value); execCmd('fontSize', '3'); }}
            style={{ background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '4px 8px', color: COLORS.textSecondary, fontSize: FONT.xs, outline: 'none', cursor: 'pointer' }}>
            {fontSizes.map(s => <option key={s} value={s}>{s}px</option>)}
          </select>

          {/* Text color */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>A</span>
            <input type="color" value={textColor} onChange={e => { setTextColor(e.target.value); execCmd('foreColor', e.target.value); }}
              style={{ width: 22, height: 22, border: 'none', background: 'none', cursor: 'pointer', borderRadius: 4 }} />
          </div>

          {/* Separator */}
          <div style={{ width: 1, height: 20, background: COLORS.border }} />

          {/* Image insert */}
          <button onClick={handleImageInsert} title="Inserisci Immagine"
            style={{ ...toolbarBtnStyle(false), display: 'flex', alignItems: 'center', gap: 4 }}>
            🖼️ <span style={{ fontSize: FONT.xs }}>Immagine</span>
          </button>

          {/* Link */}
          <button onClick={handleLink} title="Inserisci Link" style={{ ...toolbarBtnStyle(false), display: 'flex', alignItems: 'center', gap: 4 }}>
            🔗 <span style={{ fontSize: FONT.xs }}>Link</span>
          </button>

          {/* Divider insert */}
          <button onClick={() => execCmd('insertHorizontalRule')} title="Separatore" style={toolbarBtnStyle(false)}>
            <span style={{ fontSize: FONT.xs }}>— Separatore</span>
          </button>
        </div>

        {/* Editor canvas */}
        <div style={{ flex: 1, background: bgColor, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {/* Email header preview bar */}
          <div style={{ background: COLORS.bgCard, borderBottom: `1px solid ${COLORS.border}`, padding: '8px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>Da:</span>
            <span style={{ fontSize: FONT.xs, color: COLORS.textSecondary }}>outreach@nexusdigital.it</span>
            <span style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginLeft: 'auto' }}>Oggetto:</span>
            <span style={{ fontSize: FONT.xs, color: COLORS.text, fontWeight: 600 }}>{subject || '(nessun oggetto)'}</span>
          </div>
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            style={{
              flex: 1, padding: 28, outline: 'none', color: textColor,
              fontSize: `${fontSize}px`, lineHeight: 1.7, overflowY: 'auto',
              minHeight: 300,
            }}
            data-placeholder="Inizia a scrivere il tuo messaggio email qui..."
            onInput={() => {}}
          />
        </div>

        {/* Personalization tokens */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: '10px 16px', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: FONT.xs, color: COLORS.textMuted, marginRight: 4 }}>Tag personalizzazione:</span>
          {['{{nome}}', '{{cognome}}', '{{azienda}}', '{{email}}'].map(token => (
            <button key={token} onClick={() => execCmd('insertText', token)}
              style={{ background: COLORS.primaryLight, border: `1px solid rgba(64,196,168,0.2)`, borderRadius: 20, padding: '3px 10px', color: COLORS.primary, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer' }}>
              {token}
            </button>
          ))}
        </div>
      </div>

      {/* Right panel: canvas BG + antispam */}
      <div style={{ width: 280, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Background color */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: 18 }}>
          <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text, marginBottom: 14 }}>Sfondo Email</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
            {['#0B0F19', '#FFFFFF', '#F5F5F5', '#1a1a2e', '#0d1b2a', '#111827'].map(c => (
              <button key={c} onClick={() => setBgColor(c)} style={{ width: 28, height: 28, borderRadius: '6px', background: c, border: `2px solid ${bgColor === c ? COLORS.primary : COLORS.border}`, cursor: 'pointer', transition: LAYOUT.transition }} />
            ))}
          </div>
          <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)}
            style={{ width: '100%', height: 32, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, background: 'none', cursor: 'pointer' }} />
        </div>

        {/* Quick blocks */}
        <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radius, padding: 18 }}>
          <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text, marginBottom: 14 }}>Blocchi Rapidi</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: '🎯 Titolo H1', html: '<h1 style="color:#40C4A8;font-size:28px;font-weight:800;margin:0 0 16px;">Titolo Principale</h1>' },
              { label: '📝 Paragrafo', html: '<p style="color:#A8B5C8;font-size:15px;line-height:1.7;margin:0 0 14px;">Scrivi qui il tuo paragrafo di testo...</p>' },
              { label: '🔘 Bottone CTA', html: '<div style="text-align:center;margin:20px 0;"><a href="#" style="background:linear-gradient(135deg,#40C4A8,#2fa888);color:#fff;padding:14px 32px;border-radius:8px;font-weight:700;text-decoration:none;display:inline-block;font-size:16px;">Scopri di più →</a></div>' },
              { label: '📷 Placeholder img', html: '<div style="background:#1a2035;border:2px dashed #252A37;border-radius:10px;padding:40px;text-align:center;margin:16px 0;color:#7B899D;font-size:14px;">[ Immagine ]</div>' },
              { label: '✉️ Footer', html: '<div style="border-top:1px solid #252A37;padding-top:16px;margin-top:32px;text-align:center;font-size:12px;color:#7B899D;"><p>© 2026 Nexus Digital · <a href="#" style="color:#40C4A8;">Cancella iscrizione</a></p></div>' },
            ].map((block, i) => (
              <button key={i} onClick={() => execCmd('insertHTML', block.html)}
                style={{ background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 12px', color: COLORS.textSecondary, fontSize: FONT.xs, fontWeight: 600, cursor: 'pointer', textAlign: 'left' as const, transition: LAYOUT.transition }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.primary; (e.currentTarget as HTMLElement).style.color = COLORS.primary; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.border; (e.currentTarget as HTMLElement).style.color = COLORS.textSecondary; }}>
                {block.label}
              </button>
            ))}
          </div>
        </div>

        {/* Spam result */}
        {showSpamCheck && spamResult && (
          <div style={{ background: COLORS.bgCard, border: `1px solid ${scoreColor(spamResult.score)}40`, borderRadius: LAYOUT.radius, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: FONT.sm, fontWeight: 700, color: COLORS.text }}>🛡️ Antispam Score</h3>
              <button onClick={() => setShowSpamCheck(false)} style={{ background: 'none', border: 'none', color: COLORS.textMuted, cursor: 'pointer', fontSize: FONT.sm }}>✕</button>
            </div>
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: FONT.xxxl, fontWeight: 800, color: scoreColor(spamResult.score) }}>{spamResult.score}</div>
              <div style={{ fontSize: FONT.xs, fontWeight: 600, color: scoreColor(spamResult.score) }}>{scoreLabel(spamResult.score)}</div>
            </div>
            {/* Score bar */}
            <div style={{ height: 6, background: COLORS.border, borderRadius: 3, marginBottom: 14 }}>
              <div style={{ height: '100%', width: `${spamResult.score}%`, background: scoreColor(spamResult.score), borderRadius: 3, transition: 'width 0.5s ease' }} />
            </div>
            {spamResult.issues.length > 0 ? (
              <div>
                <p style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 8 }}>Problemi trovati:</p>
                {spamResult.issues.map((issue, i) => (
                  <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                    <span style={{ color: COLORS.danger, fontSize: FONT.xs }}>⚠</span>
                    <span style={{ fontSize: FONT.xs, color: COLORS.textMuted }}>{issue}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: FONT.xs, color: COLORS.success, textAlign: 'center' }}>✅ Nessun problema rilevato!</p>
            )}
          </div>
        )}
      </div>

      {/* Link Modal */}
      {showLinkModal && (
        <div style={{ position: 'fixed', inset: 0, background: COLORS.overlay, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusLg, padding: 28, width: 380, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
            <h3 style={{ fontSize: FONT.md, fontWeight: 700, color: COLORS.text, marginBottom: 18 }}>Inserisci Link</h3>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, display: 'block', marginBottom: 4 }}>TESTO</label>
              <input value={linkText} onChange={e => setLinkText(e.target.value)} style={{ width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, display: 'block', marginBottom: 4 }}>URL</label>
              <input value={linkUrl} onChange={e => setLinkUrl(e.target.value)} style={{ width: '100%', background: COLORS.bgInput, border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '9px 12px', color: COLORS.text, fontSize: FONT.sm, outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setShowLinkModal(false)} style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, borderRadius: LAYOUT.radiusSm, padding: '8px 16px', color: COLORS.textSecondary, fontSize: FONT.sm, cursor: 'pointer' }}>Annulla</button>
              <button onClick={confirmLink} style={{ background: COLORS.gradient, border: 'none', borderRadius: LAYOUT.radiusSm, padding: '8px 18px', color: '#fff', fontSize: FONT.sm, fontWeight: 700, cursor: 'pointer' }}>Inserisci</button>
            </div>
          </div>
        </div>
      )}

      <style>{`[contenteditable]:empty:before { content: attr(data-placeholder); color: ${COLORS.textMuted}; pointer-events: none; }`}</style>
    </div>
  );
}
