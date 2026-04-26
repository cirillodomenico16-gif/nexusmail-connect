import { useState } from 'react';
import { COLORS, LAYOUT, FONT } from '../config/theme';

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  const inputStyle = (field: string) => ({
    width: '100%',
    background: COLORS.bgInput,
    border: `1px solid ${focusedField === field ? COLORS.primary : COLORS.border}`,
    borderRadius: LAYOUT.radiusSm,
    padding: '11px 14px',
    color: COLORS.text,
    fontSize: FONT.sm,
    outline: 'none',
    transition: LAYOUT.transition,
    boxShadow: focusedField === field ? `0 0 0 3px ${COLORS.primaryLight}` : 'none',
  });

  return (
    <div style={{
      minHeight: '100vh',
      background: COLORS.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 300,
        background: `radial-gradient(ellipse at center, ${COLORS.primaryGlow} 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Card */}
      <div style={{
        width: '100%',
        maxWidth: 420,
        background: COLORS.bgCard,
        border: `1px solid ${COLORS.border}`,
        borderRadius: LAYOUT.radiusXl,
        padding: '40px 36px',
        position: 'relative',
        boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52, height: 52, borderRadius: '14px',
            background: COLORS.gradient,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px',
            fontSize: '1.4rem', fontWeight: 800, color: '#fff',
            boxShadow: `0 0 24px ${COLORS.primaryGlow}`,
          }}>N</div>
          <h1 style={{ fontSize: FONT.xl, fontWeight: 800, color: COLORS.text, marginBottom: 6 }}>NexusMail</h1>
          <p style={{ fontSize: FONT.sm, color: COLORS.textMuted }}>Accedi alla tua piattaforma email marketing</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 6, letterSpacing: '0.04em' }}>EMAIL</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              placeholder="nome@fromnexus.com"
              style={inputStyle('email')}
              required
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <label style={{ fontSize: FONT.xs, fontWeight: 600, color: COLORS.textSecondary, letterSpacing: '0.04em' }}>PASSWORD</label>
              <span style={{ fontSize: FONT.xs, color: COLORS.primary, cursor: 'pointer' }}>Password dimenticata?</span>
            </div>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              placeholder="••••••••"
              style={inputStyle('password')}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              background: loading ? COLORS.primaryLight : COLORS.gradient,
              border: 'none',
              borderRadius: LAYOUT.radiusSm,
              padding: '12px',
              color: loading ? COLORS.primary : '#fff',
              fontSize: FONT.sm,
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: LAYOUT.transition,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: loading ? 'none' : `0 4px 16px ${COLORS.primaryGlow}`,
            }}
          >
            {loading ? (
              <>
                <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>◌</span>
                Accesso in corso...
              </>
            ) : 'Accedi'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: FONT.xs, color: COLORS.textMuted, marginTop: 24 }}>
          Non hai un account?{' '}
          <span style={{ color: COLORS.primary, cursor: 'pointer', fontWeight: 600 }}>Contatta il team Nexus</span>
        </p>
      </div>
    </div>
  );
}
