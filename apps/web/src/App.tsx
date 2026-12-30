import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Droplets, Leaf, MapPin, ShieldCheck, Sprout, Waves } from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { authConfigured, supabase } from './lib/supabase';
import i18n, { setAppLanguage } from './i18n';
import { LanguageToggle } from './components/LanguageToggle';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Workspace } from './components/Workspace';

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [devEmail, setDevEmail] = useState<string | null>(() => {
    if (!import.meta.env.DEV) return null;
    const stored = sessionStorage.getItem('aquasentinel-dev-login');
    return stored === 'navaneeth110807@gmail.com' || stored === 'admin@aquasentinel.com' ? stored : null;
  });
  const [role, setRole] = useState<string | null>(null);
  const email = session?.user.email ?? devEmail;
  useEffect(() => { document.documentElement.lang = i18n.resolvedLanguage === 'te' ? 'te' : 'en'; }, [i18n.resolvedLanguage]);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => listener.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!session) { setRole(null); return; }
    const email = session.user.email?.toLowerCase();
    setRole(email === 'admin@aquasentinel.com' ? 'admin' : email ? 'farmer' : null);
  }, [session]);
  const handleLanguageChange = useCallback((language: 'en' | 'te') => { void setAppLanguage(language); }, []);
  const handleDevLogin = (nextEmail: string) => {
    if (!import.meta.env.DEV) return;
    sessionStorage.setItem('aquasentinel-dev-login', nextEmail);
    setDevEmail(nextEmail);
  };
  const handleSignOut = () => {
    sessionStorage.removeItem('aquasentinel-dev-login');
    setDevEmail(null);
    void supabase?.auth.signOut();
  };
  const activeRole = session ? role : email === 'admin@aquasentinel.com' ? 'admin' : email ? 'farmer' : null;
  return <Routes>
    <Route path="/" element={<Landing session={Boolean(email)} onLanguageChange={handleLanguageChange} />} />
    <Route path="/login" element={email ? <Navigate to="/app" replace /> : <Auth mode="login" onDevLogin={handleDevLogin} onLanguageChange={handleLanguageChange} />} />
    <Route path="/register" element={<Navigate to="/login" replace />} />
    <Route path="/reset-password" element={<Auth mode="reset" onDevLogin={handleDevLogin} onLanguageChange={handleLanguageChange} />} />
    <Route path="/app" element={email ? <Workspace email={email} role={activeRole} onSignOut={handleSignOut} onLanguageChange={handleLanguageChange} /> : <Navigate to="/login" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

function Brand() {
  return <Link className="brand" to="/" aria-label="AquaSentinel AI home"><span className="brand-icon"><Droplets size={21}/></span>AquaSentinel<span className="brand-ai">AI</span></Link>;
}

function Landing({ session, onLanguageChange }: { session: boolean; onLanguageChange: (language: 'en' | 'te') => void }) {
  const { t } = useTranslation();
  return <main className="landing"><nav className="nav"><Brand/><div className="nav-links"><a href="#how">{t('nav.how')}</a><a href="#principles">{t('nav.approach')}</a><LanguageToggle onChange={onLanguageChange}/>{session ? <Link className="button button-dark small inline-flex items-center gap-2" to="/app">{t('nav.dashboard')} <ArrowRight size={15}/></Link> : <Link className="button button-dark small inline-flex items-center gap-2" to="/login">{t('nav.signIn')} <ArrowRight size={15}/></Link>}</div></nav>
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> {t('hero.eyebrow')}</div><h1>{t('hero.titleOne')}<br/><em>{t('hero.titleTwo')}</em></h1><p className="hero-text">{t('hero.body')}</p><div className="hero-actions"><Link className="button button-dark inline-flex items-center gap-3" to={session ? '/app' : '/login'}>{session ? t('nav.dashboard') : t('nav.signIn')} <ArrowRight size={17}/></Link><a className="text-link" href="#how">{t('hero.explore')} <span>↓</span></a></div><div className="hero-proof"><div className="avatar-stack"><i>F</i><i>W</i><i>+</i></div><span>{t('hero.proof')}</span></div></div><div className="hero-art" role="img" aria-label={t('hero.cardCaption')}><div className="sun"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="field field-back"/><div className="field field-mid"/><div className="field field-front"/><div className="plant plant-one"><Sprout/></div><div className="plant plant-two"><Sprout/></div><div className="plant plant-three"><Sprout/></div><div className="water-card"><div className="water-card-head"><span className="water-icon"><Waves size={18}/></span><span>{t('hero.cardTitle')}</span><span className="status-dot"/></div><strong>{t('hero.cardLine')}</strong><span className="water-caption">{t('hero.cardCaption')}</span><div className="water-line"><i/></div><small>{t('hero.cardFoot')}</small></div><div className="location-pill"><MapPin size={13}/> Telangana, India</div></div></section>
    <section className="trust-row"><span>{t('trust.label')}</span><div><Sprout/> {t('trust.crop')}</div><div><Waves/> {t('trust.water')}</div><div><ShieldCheck/> {t('trust.privacy')}</div></section>
    <section className="feature-section" id="how"><div className="section-kicker">{t('how.kicker')}</div><h2>{t('how.titleOne')}<br/><em>{t('how.titleTwo')}</em></h2><p className="section-intro">{t('how.body')}</p><div className="feature-grid"><article><div className="feature-icon green"><Sprout/></div><span className="card-number">{t('how.cropEyebrow')}</span><h3>{t('how.cropTitle')}</h3><p>{t('how.cropBody')}</p></article><article><div className="feature-icon blue"><Droplets/></div><span className="card-number">{t('how.waterEyebrow')}</span><h3>{t('how.waterTitle')}</h3><p>{t('how.waterBody')}</p></article><article><div className="feature-icon gold"><Leaf/></div><span className="card-number">{t('how.contextEyebrow')}</span><h3>{t('how.contextTitle')}</h3><p>{t('how.contextBody')}</p></article></div></section>
    <section className="principles" id="principles"><div><div className="section-kicker">{t('principles.kicker')}</div><h2>{t('principles.titleOne')}<br/><em>{t('principles.titleTwo')}</em></h2></div><div className="principle-copy"><p>{t('principles.body')}</p><div className="principle-list"><div><span>01</span>{t('principles.one')}</div><div><span>02</span>{t('principles.two')}</div><div><span>03</span>{t('principles.three')}</div></div></div></section>
    <footer><Brand/><span>{t('footer.tagline')}</span><span>© 2026 AquaSentinel AI</span></footer>
    </main>;
}

function Auth({ mode, onLanguageChange, onDevLogin }: { mode: 'login' | 'reset'; onLanguageChange: (language: 'en' | 'te') => void; onDevLogin: (email: string) => void }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();
  useEffect(() => {
    if (mode !== 'reset' || !supabase) return;
    if (new URLSearchParams(location.hash.slice(1)).get('type') === 'recovery') setRecovery(true);
    const { data: listener } = supabase.auth.onAuthStateChange(event => { if (event === 'PASSWORD_RECOVERY') setRecovery(true); });
    return () => listener.subscription.unsubscribe();
  }, [mode]);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMessage('');
    if (!supabase && mode !== 'login') { setMessage(t('auth.configBody')); return; }
    const form = new FormData(e.currentTarget);
    const email = String(form.get('email') ?? '');
    const password = String(form.get('password') ?? '');
    setBusy(true);
    try {
      if (mode === 'login') {
        if (import.meta.env.DEV) {
          const localAccounts = [
            { email: import.meta.env.VITE_DEV_FARMER_EMAIL?.trim().toLowerCase(), password: import.meta.env.VITE_DEV_FARMER_PASSWORD },
            { email: import.meta.env.VITE_DEV_ADMIN_EMAIL?.trim().toLowerCase(), password: import.meta.env.VITE_DEV_ADMIN_PASSWORD },
          ].filter(account => Boolean(account.email && account.password));
          const localAccount = localAccounts.find(account => account.email === email.trim().toLowerCase());
          if (localAccount) {
            if (localAccount.password !== password) {
              setMessage(t('auth.invalidCredentials'));
              return;
            }
            onDevLogin(localAccount.email);
            navigate('/app');
            return;
          }
        }
        if (!supabase) {
          setMessage(t('auth.configBody'));
          return;
        }
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const allowedEmails = (import.meta.env.VITE_ALLOWED_EMAILS ?? '').split(',').map((value: string) => value.trim().toLowerCase()).filter(Boolean);
        if (allowedEmails.length && !allowedEmails.includes(data.user.email?.toLowerCase() ?? '')) {
          await supabase.auth.signOut();
          setMessage(t('auth.notAllowed'));
          return;
        }
        navigate('/app');
      } else if (recovery) {
        if (!supabase) { setMessage(t('auth.configBody')); return; }
        const confirmPassword = String(form.get('confirmPassword') ?? '');
        if (password !== confirmPassword) throw new Error(t('auth.mismatch'));
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        navigate('/app');
      } else {
        if (!supabase) { setMessage(t('auth.configBody')); return; }
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
        if (error) throw error;
        setMessage(t('auth.resetNotice'));
      }
    } catch (err) {
      const detail = err instanceof Error ? err.message.toLowerCase() : '';
      const key = detail.includes('invalid login credentials') ? 'auth.invalidCredentials' : detail.includes('already registered') || detail.includes('already been registered') ? 'auth.emailInUse' : detail.includes('password should be') || detail.includes('password is too') ? 'auth.passwordPolicy' : 'auth.error';
      setMessage(t(key));
    }
    finally { setBusy(false); }
  }
  const title = mode === 'login' ? t('auth.loginTitle') : recovery ? t('auth.recoveryTitle') : t('auth.resetTitle');
  const body = mode === 'reset' ? recovery ? t('auth.recoveryBody') : t('auth.resetBody') : t('auth.loginBody');
  return <main className="auth-page"><div className="auth-topbar"><Brand/><LanguageToggle onChange={onLanguageChange}/></div><div className="auth-card"><div className="section-kicker">{t('auth.section')}</div><h1>{title}</h1><p>{body}</p><form onSubmit={submit}>
    {(mode === 'login' || (mode === 'reset' && !recovery)) && <label>{t('auth.email')}<Input name="email" type="email" autoComplete="email" required placeholder={t('auth.emailPlaceholder')}/></label>}
    {(mode === 'login' || recovery) && <label>{t('auth.password')}<Input name="password" type="password" minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required placeholder={t('auth.passwordPlaceholder')}/></label>}
    {mode === 'reset' && recovery && <label>{t('auth.confirmPassword')}<Input name="confirmPassword" type="password" minLength={8} autoComplete="new-password" required placeholder={t('auth.confirmPlaceholder')}/></label>}
    {mode === 'login' && <Link className="forgot" to="/reset-password">{t('auth.forgot')}</Link>}
    <Button className="submit" type="submit" disabled={busy}>{busy ? t('auth.wait') : mode === 'login' ? t('auth.signIn') : recovery ? t('auth.updatePassword') : t('auth.sendReset')} <ArrowRight size={16}/></Button>
  </form>{message && <div className="notice" role="alert">{message}</div>}{!authConfigured && <div className="config-hint"><strong>{t('auth.configTitle')}</strong><br/>{t('auth.configBody')}</div>}{mode === 'login' && <div className="auth-switch">{t('auth.approvedOnly')}</div>}</div><span className="auth-foot">{t('auth.private')}</span></main>;
}

export default App;
