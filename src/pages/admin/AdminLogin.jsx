import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, LogIn, Mail } from 'lucide-react';
import { getAdminServices } from '../../admin/services.js';
import { AdminShell, BrandMark } from '../../admin/ui.jsx';

const MESSAGES = {
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Network error. Check your internet connection.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase Authentication.',
  'auth/configuration-not-found': 'Firebase Authentication is not set up for this project yet.',
};

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null); // { type: 'error'|'info', text }

  const signIn = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const { auth, A } = await getAdminServices();
      await A.setPersistence(auth, A.browserLocalPersistence);
      await A.signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setMsg({ type: 'error', text: MESSAGES[err.code] || 'Sign-in failed. Please try again.' });
      setBusy(false);
    }
  };

  const reset = async () => {
    if (!email.trim()) { setMsg({ type: 'error', text: 'Enter your email address first, then click "Forgot password".' }); return; }
    try {
      const { auth, A } = await getAdminServices();
      await A.sendPasswordResetEmail(auth, email.trim());
    } catch { /* do not reveal whether the account exists */ }
    setMsg({ type: 'info', text: 'If this email belongs to an admin account, a password reset link has been sent.' });
  };

  return (
    <AdminShell>
      <main className="grid min-h-screen place-items-center p-5">
        <div className="w-full max-w-md">
          <div className="card overflow-hidden">
            <div className="bg-navy-gradient px-8 pb-8 pt-10 text-center">
              <div className="mx-auto w-fit rounded-3xl bg-white/95 px-8 py-6 shadow-card"><BrandMark /></div>
            </div>
            <form onSubmit={signIn} className="space-y-5 p-8" noValidate>
              <div className="text-center">
                <h1 className="text-2xl font-extrabold">Welcome back</h1>
                <p className="mt-1 text-sm text-body">Sign in to manage appointments and enquiries.</p>
              </div>
              <div>
                <label htmlFor="admin-email" className="field-label">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-400" aria-hidden="true" />
                  <input id="admin-email" type="email" autoComplete="username" required className="field !pl-11" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div>
                <label htmlFor="admin-password" className="field-label">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-400" aria-hidden="true" />
                  <input id="admin-password" type={show ? 'text' : 'password'} autoComplete="current-password" required className="field !px-11" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-body hover:bg-ice" aria-label={show ? 'Hide password' : 'Show password'}>
                    {show ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </div>
              </div>
              {msg && (
                <p role={msg.type === 'error' ? 'alert' : 'status'} className={`rounded-xl px-4 py-3 text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-800 ring-1 ring-red-200' : 'bg-ice text-navy ring-1 ring-royal-100'}`}>{msg.text}</p>
              )}
              <button type="submit" disabled={busy || !email || !password} className="btn-brand w-full !py-3.5 text-base">
                {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <LogIn className="h-5 w-5" aria-hidden="true" />}
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
              <button type="button" onClick={reset} className="mx-auto block text-sm font-semibold text-electric-dark hover:underline">Forgot password?</button>
            </form>
          </div>
          <Link to="/" className="mx-auto mt-6 flex w-fit items-center gap-2 text-sm font-semibold text-royal hover:text-electric-dark">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to website
          </Link>
        </div>
      </main>
    </AdminShell>
  );
}
