import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Check, Copy, Loader2, LogOut, ShieldAlert } from 'lucide-react';
import clinic from '../../config/clinic.js';
import { firebaseEnabled } from '../../config/firebase.js';
import { getAdminServices } from '../../admin/services.js';
import { AdminShell, BrandMark } from '../../admin/ui.jsx';
import AdminLogin from './AdminLogin.jsx';
import AdminDashboard from './AdminDashboard.jsx';

function Centered({ children }) {
  return <AdminShell><div className="grid min-h-screen place-items-center p-5">{children}</div></AdminShell>;
}

function NotAuthorized({ user, onLogout }) {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(user.uid).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (
    <Centered>
      <div className="card w-full max-w-md p-8 text-center">
        <BrandMark />
        <ShieldAlert className="mx-auto mt-6 h-10 w-10 text-amber-500" aria-hidden="true" />
        <h1 className="mt-3 text-xl font-extrabold">No admin access yet</h1>
        <p className="mt-2 text-sm text-body">
          <strong>{user.email}</strong> is signed in but is not an admin. The clinic owner can grant access by creating a document
          in the Firestore <code className="rounded bg-ice px-1">admins</code> collection with this ID:
        </p>
        <button type="button" onClick={copy} className="mt-4 inline-flex max-w-full items-center gap-2 rounded-xl bg-ice px-4 py-2.5 font-mono text-xs text-navy ring-1 ring-royal-100">
          <span className="truncate">{user.uid}</span>
          {copied ? <Check className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" /> : <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />}
          <span className="sr-only">Copy</span>
        </button>
        <button type="button" onClick={onLogout} className="btn-light mx-auto mt-6 flex"><LogOut className="h-4 w-4" aria-hidden="true" /> Sign out</button>
      </div>
    </Centered>
  );
}

/** /admin – auth gate: sign-in → admin check → dashboard. */
export default function Admin() {
  const [state, setState] = useState({ phase: 'loading' });

  useEffect(() => {
    if (!firebaseEnabled()) { setState({ phase: 'unconfigured' }); return undefined; }
    let unsub = () => {};
    let alive = true;
    getAdminServices().then(({ auth, db, A, F }) => {
      unsub = A.onAuthStateChanged(auth, async (user) => {
        if (!alive) return;
        if (!user) { setState({ phase: 'signedOut' }); return; }
        setState({ phase: 'loading' });
        let isAdmin = false;
        try { isAdmin = (await F.getDoc(F.doc(db, 'admins', user.uid))).exists(); } catch { isAdmin = false; }
        if (alive) setState({ phase: isAdmin ? 'admin' : 'notAdmin', user });
      });
    }).catch(() => alive && setState({ phase: 'unconfigured' }));
    return () => { alive = false; unsub(); };
  }, []);

  const logout = () => getAdminServices().then(({ auth, A }) => A.signOut(auth));

  return (
    <>
      <Helmet>
        <title>{`Admin Panel | ${clinic.name}`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {state.phase === 'loading' && (
        <Centered>
          <div className="flex flex-col items-center gap-6" role="status">
            <BrandMark />
            <Loader2 className="h-7 w-7 animate-spin text-electric" aria-hidden="true" />
            <span className="sr-only">Loading…</span>
          </div>
        </Centered>
      )}
      {state.phase === 'unconfigured' && (
        <Centered>
          <div className="card max-w-md p-8 text-center">
            <BrandMark />
            <p className="mt-6 text-sm text-body">Firebase is not configured. Add the <code>VITE_FIREBASE_*</code> environment variables and rebuild.</p>
          </div>
        </Centered>
      )}
      {state.phase === 'signedOut' && <AdminLogin />}
      {state.phase === 'notAdmin' && <NotAuthorized user={state.user} onLogout={logout} />}
      {state.phase === 'admin' && <AdminDashboard user={state.user} onLogout={logout} />}
    </>
  );
}
