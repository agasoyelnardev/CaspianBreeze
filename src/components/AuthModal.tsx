import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Shield, Info, LogIn, UserPlus } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'AZ' | 'EN';
  onLoginSuccess: (user: { name: string; role: 'admin' | 'user' }) => void;
}

export default function AuthModal({ isOpen, onClose, language, onLoginSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      if (!email || !password) {
        setError(language === 'AZ' ? 'Lütfən bütün sətirləri doldurun.' : 'Please fill in all fields.');
        return;
      }
      
      // Auto-detect admin simulation
      if (email.toLowerCase().includes('admin') || role === 'admin') {
        onLoginSuccess({
          name: name || (language === 'AZ' ? 'Müttəxəssis Admin' : 'System Admin'),
          role: 'admin'
        });
      } else {
        onLoginSuccess({
          name: name || 'Elnar Bəy',
          role: 'user'
        });
      }
    } else {
      if (!email || !password || !name) {
        setError(language === 'AZ' ? 'Lütfən bütün sətirləri doldurun.' : 'Please fill in all fields.');
        return;
      }
      onLoginSuccess({
        name: name,
        role: role
      });
    }

    onClose();
  };

  const handleSimulateUser = (type: 'user' | 'admin') => {
    if (type === 'admin') {
      setEmail('admin@caspianbreeze.az');
      setPassword('admin123');
      setName('Elnar Admin');
      setRole('admin');
      setIsLogin(true);
    } else {
      setEmail('agasoyelnar@gmail.com');
      setPassword('elnar123');
      setName('Elnar Bəy');
      setRole('user');
      setIsLogin(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop shadow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-left shadow-2xl z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-lg font-bold tracking-wider text-amber-100 flex items-center gap-2">
                {isLogin ? (
                  <>
                    <LogIn className="h-5 w-5 text-amber-500" />
                    {language === 'AZ' ? 'GİRİŞ EDİN' : 'LOGIN'}
                  </>
                ) : (
                  <>
                    <UserPlus className="h-5 w-5 text-amber-500" />
                    {language === 'AZ' ? 'QEYDİYYAT' : 'REGISTER'}
                  </>
                )}
              </h2>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Simulated Fast-Login assistance hints */}
            <div className="mb-4 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-300">
              <p className="font-medium mb-1.5 flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 shrink-0" />
                {language === 'AZ' ? 'Sürətli sınaq üçün seçin:' : 'Quick Simulation Profiles:'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleSimulateUser('user')}
                  className="bg-amber-600/25 hover:bg-amber-600/40 border border-amber-500/30 text-[10px] uppercase font-bold tracking-wider text-amber-200 px-2.5 py-1 rounded transition-colors"
                >
                  {language === 'AZ' ? 'Qonaq (Elnar Bəy)' : 'Guest Mode'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateUser('admin')}
                  className="bg-red-950/40 hover:bg-red-900/40 border border-red-500/30 text-[10px] uppercase font-bold tracking-wider text-red-300 px-2.5 py-1 rounded transition-colors"
                >
                  {language === 'AZ' ? 'Admin Panel' : 'Admin Panel'}
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-2.5 bg-red-950/40 border border-red-900/50 rounded-lg text-red-200 text-xs font-light">
                  {error}
                </div>
              )}

              {/* Name field for Register */}
              {!isLogin && (
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-medium mb-1.5">
                    {language === 'AZ' ? 'Adınız və Soyadınız' : 'Full Name'}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={language === 'AZ' ? 'Elnar Ağasoy' : 'Enter full name'}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-amber-500 transition-colors"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Email Address */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-medium mb-1.5">
                  {language === 'AZ' ? 'E-poçt Ünvanı' : 'Email Address'}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (e.target.value.toLowerCase().includes('admin')) {
                        setRole('admin');
                      }
                    }}
                    placeholder="example@caspianbreeze.az"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-amber-500 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-medium mb-1.5">
                  {language === 'AZ' ? 'Şifrə' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-amber-500 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Role selection simulation for registration */}
              {!isLogin && (
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-medium mb-1.5">
                    {language === 'AZ' ? 'Hesab Tipi (Sınaq üçün)' : 'Simulated Role'}
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center space-x-2 text-xs text-zinc-300 cursor-pointer">
                      <input
                        type="radio"
                        checked={role === 'user'}
                        onChange={() => setRole('user')}
                        className="accent-amber-500"
                      />
                      <span>{language === 'AZ' ? 'Qonaq' : 'Guest'}</span>
                    </label>
                    <label className="flex items-center space-x-2 text-xs text-zinc-300 cursor-pointer">
                      <input
                        type="radio"
                        checked={role === 'admin'}
                        onChange={() => setRole('admin')}
                        className="accent-amber-500"
                      />
                      <span className="flex items-center gap-1">
                        <Shield className="h-3.5 w-3.5 text-amber-500" />
                        {language === 'AZ' ? 'Admin' : 'Administrator'}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 mt-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transform active:scale-95 transition-transform"
              >
                {isLogin
                  ? (language === 'AZ' ? 'GİRİŞ ET' : 'SIGN IN')
                  : (language === 'AZ' ? 'TƏSDİQLƏ VƏ QEYD OLUM' : 'REGISTER NOW')
                }
              </button>

              {/* Toggle Login/Register footer link */}
              <div className="text-center mt-3 pt-2 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-xs text-zinc-400 hover:text-amber-400 transition-colors"
                >
                  {isLogin
                    ? (language === 'AZ' ? 'Hesabınız yoxdur? Qeydiyyatdan keçin' : "Don't have an account? Sign up")
                    : (language === 'AZ' ? 'Artıq hesabınız var? Giriş edin' : 'Already have an account? Sign in')
                  }
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
