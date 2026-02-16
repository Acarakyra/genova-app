import React, { useState, useEffect } from 'react';
import GenovaIcon from './icons/GenovaIcon';
import type { User } from '../types';
import EyeIcon from './icons/EyeIcon';
import EyeOffIcon from './icons/EyeOffIcon';
import ForgotPassword from './ForgotPassword';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState<'login' | 'forgotPassword'>('login');

  const isAdminEmail = email.trim().toLowerCase() === 'admin@genova.app';

  useEffect(() => {
    // Hapus kata sandi dan kesalahan jika email admin diketik
    if (isAdminEmail) {
      setPassword('');
      setError('');
    }
  }, [isAdminEmail]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Bypass login admin khusus
    if (isAdminEmail) {
      onLoginSuccess({ email: 'admin@genova.app' });
      return;
    }

    const storedUserString = localStorage.getItem('registeredUser');
    if (!storedUserString) {
        setError("Akun tidak ditemukan. Pengguna baru dapat masuk dengan 'admin@genova.app' (tanpa kata sandi).");
        return;
    }

    const storedUser = JSON.parse(storedUserString);

    if (storedUser.email === email && storedUser.password === password) {
      setError('');
      onLoginSuccess({ email: storedUser.email });
    } else {
      setError('Email atau kata sandi tidak valid.');
    }
  };

  if (view === 'forgotPassword') {
    return (
       <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4">
          <ForgotPassword onBackToLogin={() => setView('login')} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 shadow-2xl">
        <div className="flex flex-col items-center space-y-3">
            <GenovaIcon className="w-12 h-12 text-white" />
            <h1 className="text-3xl font-bold text-white tracking-widest">GENOVA</h1>
            <p className="text-gray-400 text-sm text-center">Silakan masuk untuk melanjutkan.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                    placeholder="email yang anda daftarkan"
                />
            </div>

            <div>
                 <label htmlFor="password"className="block text-sm font-medium text-gray-300 mb-2">
                    Kata Sandi
                </label>
                <div className="relative">
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        required={!isAdminEmail} // Kata sandi tidak diperlukan untuk admin
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isAdminEmail} // Nonaktifkan kata sandi untuk admin
                        className="w-full p-3 pr-10 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        placeholder={isAdminEmail ? 'Admin tidak memerlukan kata sandi' : '••••••••'}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white transition-colors disabled:hidden"
                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                        disabled={isAdminEmail}
                    >
                        {showPassword ? (
                            <EyeOffIcon className="h-5 w-5" />
                        ) : (
                            <EyeIcon className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>

             <div className="flex items-center justify-end -mt-2">
              <button
                type="button"
                onClick={() => setView('forgotPassword')}
                className="text-sm font-medium text-indigo-400 hover:text-indigo-300 focus:outline-none focus:underline"
              >
                Lupa Kata Sandi?
              </button>
            </div>
            
            {error && <p className="text-sm text-red-400 text-center pt-2">{error}</p>}

            <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200"
                >
                    Login
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default Login;