import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, User, Lock, AtSign, UserCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import {
  loginWithGoogle,
  loginWithUsername,
  registerWithUsername,
  isUsernameTaken,
} from '../services/auth.service';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const TABS = ['login', 'register'];

function GoogleButton({ onClick, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-noir-700 hover:bg-noir-600 border border-noir-500 hover:border-noir-400 rounded-xl transition-all disabled:opacity-50 disabled:pointer-events-none"
    >
      <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      <span className="text-gray-300 text-sm font-medium">Google ilə davam et</span>
    </button>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-3 my-4">
      <div className="flex-1 h-px bg-noir-600" />
      <span className="text-gray-600 text-xs">və ya</span>
      <div className="flex-1 h-px bg-noir-600" />
    </div>
  );
}

function InputField({ icon: Icon, type = 'text', placeholder, value, onChange, onKeyDown, rightEl }) {
  return (
    <div className="relative">
      <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        autoComplete="off"
        className="w-full bg-noir-700 border border-noir-600 focus:border-crimson-500 rounded-xl pl-9 pr-10 py-3 text-white placeholder-gray-600 text-sm focus:outline-none transition-colors"
      />
      {rightEl && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightEl}</div>
      )}
    </div>
  );
}

// ─── Daxil Ol forması ────────────────────────────────────────────
function LoginForm({ onGoogle, googleLoading }) {
  const [username,  setUsername]  = useState('');
  const [password,  setPassword]  = useState('');
  const [showPass,  setShowPass]  = useState(false);
  const [loading,   setLoading]   = useState(false);

  async function handleSubmit() {
    if (!username.trim() || !password) { toast.error('Bütün xanaları doldur'); return; }
    setLoading(true);
    try {
      await loginWithUsername(username, password);
    } catch (e) {
      const msg = e.code === 'auth/invalid-credential'
        ? 'İstifadəçi adı və ya şifrə yanlışdır'
        : e.message;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  function onKey(e) { if (e.key === 'Enter') handleSubmit(); }

  return (
    <div className="space-y-3">
      <GoogleButton onClick={onGoogle} loading={googleLoading} />
      <Divider />
      <InputField
        icon={AtSign}
        placeholder="İstifadəçi adı"
        value={username}
        onChange={e => setUsername(e.target.value)}
        onKeyDown={onKey}
      />
      <InputField
        icon={Lock}
        type={showPass ? 'text' : 'password'}
        placeholder="Şifrə"
        value={password}
        onChange={e => setPassword(e.target.value)}
        onKeyDown={onKey}
        rightEl={
          <button onClick={() => setShowPass(v => !v)} className="text-gray-500 hover:text-gray-300 transition-colors">
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        }
      />
      <Button onClick={handleSubmit} loading={loading} className="w-full" size="md">
        Daxil Ol
      </Button>
    </div>
  );
}

// ─── Qeydiyyat forması ───────────────────────────────────────────
function RegisterForm({ onGoogle, googleLoading }) {
  const { refreshUser } = useAuth();
  const [name,      setName]      = useState('');
  const [username,  setUsername]  = useState('');
  const [password,  setPassword]  = useState('');
  const [confirm,   setConfirm]   = useState('');
  const [showPass,  setShowPass]  = useState(false);
  const [loading,   setLoading]   = useState(false);

  async function handleSubmit() {
    if (!name.trim() || !username.trim() || !password || !confirm) {
      toast.error('Bütün xanaları doldur'); return;
    }
    if (username.trim().length < 3) {
      toast.error('İstifadəçi adı ən az 3 simvol olmalıdır'); return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
      toast.error('İstifadəçi adında yalnız hərf, rəqəm və _ ola bilər'); return;
    }
    if (password.length < 6) {
      toast.error('Şifrə ən az 6 simvol olmalıdır'); return;
    }
    if (password !== confirm) {
      toast.error('Şifrələr uyğun deyil'); return;
    }

    setLoading(true);
    try {
      const taken = await isUsernameTaken(username);
      if (taken) { toast.error('Bu istifadəçi adı artıq mövcuddur'); return; }
      await registerWithUsername(name, username, password);
      await refreshUser();
      toast.success('Qeydiyyat uğurlu!');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <GoogleButton onClick={onGoogle} loading={googleLoading} />
      <Divider />
      <InputField
        icon={UserCircle}
        placeholder="Ad Soyad"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <InputField
        icon={AtSign}
        placeholder="İstifadəçi adı (məs: emin93)"
        value={username}
        onChange={e => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
      />
      <InputField
        icon={Lock}
        type={showPass ? 'text' : 'password'}
        placeholder="Şifrə (min. 6 simvol)"
        value={password}
        onChange={e => setPassword(e.target.value)}
        rightEl={
          <button onClick={() => setShowPass(v => !v)} className="text-gray-500 hover:text-gray-300 transition-colors">
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        }
      />
      <InputField
        icon={Lock}
        type="password"
        placeholder="Şifrəni təkrarla"
        value={confirm}
        onChange={e => setConfirm(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
      />
      <Button onClick={handleSubmit} loading={loading} className="w-full" size="md">
        Qeydiyyatdan Keç
      </Button>
    </div>
  );
}

// ─── Əsas LandingPage ────────────────────────────────────────────
function LandingPage() {
  const { user, loading } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [tab, setTab]           = useState('login');
  const [googleLoading, setGL]  = useState(false);

  const from = location.state?.from || '/home';

  useEffect(() => {
    if (!loading && user) navigate(from, { replace: true });
  }, [user, loading, navigate, from]);

  async function handleGoogle() {
    setGL(true);
    try {
      await loginWithGoogle();
    } catch (e) {
      toast.error('Google girişi uğursuz: ' + e.message);
    } finally {
      setGL(false);
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center">
      <LoadingSpinner text="Yüklənir..." />
    </div>
  );

  return (
    <div className="min-h-screen bg-noir-900 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Arxa fon efektlər */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `
          radial-gradient(ellipse at 50% 100%, rgba(220,20,60,0.12) 0%, transparent 60%),
          radial-gradient(ellipse at 20% 30%, rgba(33,150,243,0.06) 0%, transparent 50%)
        `,
      }} />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-5xl mb-3 animate-float">🎭</div>
          <h1 className="font-display text-5xl font-black text-white tracking-wider animate-flicker">
            MAFİA
          </h1>
          <p className="text-gray-500 text-sm mt-1 italic">
            "Dostların arasında gizlənmiş düşmən var..."
          </p>
        </motion.div>

        {/* Kart */}
        <motion.div
          className="card-noir p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Tablar */}
          <div className="flex bg-noir-700 rounded-xl p-1 mb-5">
            {TABS.map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  tab === t
                    ? 'bg-crimson-500 text-white shadow'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {t === 'login' ? 'Daxil Ol' : 'Qeydiyyat'}
              </button>
            ))}
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: tab === 'login' ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: tab === 'login' ? 10 : -10 }}
              transition={{ duration: 0.2 }}
            >
              {tab === 'login'
                ? <LoginForm onGoogle={handleGoogle} googleLoading={googleLoading} />
                : <RegisterForm onGoogle={handleGoogle} googleLoading={googleLoading} />
              }
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-4">
          <Link to="/rules" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
            Oyun qaydaları →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
