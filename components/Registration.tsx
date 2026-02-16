import React, { useState } from 'react';
import GenovaIcon from './icons/GenovaIcon';
import EyeIcon from './icons/EyeIcon';
import EyeOffIcon from './icons/EyeOffIcon';

interface RegistrationProps {
  onRegisterSuccess: () => void;
}

const Registration: React.FC<RegistrationProps> = ({ onRegisterSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Kata sandi tidak cocok.');
      return;
    }
    if (password.length < 6) {
        setError('Kata sandi harus terdiri dari minimal 6 karakter.');
        return;
    }

    // Save user credentials to localStorage
    const userCredentials = { email: email, password: password };
    localStorage.setItem('registeredUser', JSON.stringify(userCredentials));

    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 space-y-6 shadow-2xl text-center">
                 <div className="flex flex-col items-center space-y-2">
                    <GenovaIcon className="w-10 h-10 text-white" />
                    <h1 className="text-2xl font-bold text-white tracking-tight">Pendaftaran Berhasil!</h1>
                    <p className="text-gray-400 text-sm">
                        Kredensial Anda (yang baru saja Anda masukkan) telah <strong>disimulasikan terkirim</strong> ke email Anda. 
                        Silakan gunakan untuk login.
                    </p>
                </div>
                <button
                  onClick={onRegisterSuccess}
                  className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200"
                >
                    Lanjutkan ke Login
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 shadow-2xl">
        <div className="flex flex-col items-center space-y-3">
            <GenovaIcon className="w-12 h-12 text-white" />
            <h1 className="text-3xl font-bold text-white tracking-widest">GENOVA</h1>
            <p className="text-gray-400 text-sm text-center">Buat akun untuk memulai.</p>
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
                    placeholder="you@example.com"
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
                        type={showPasswords ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 pr-10 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                        placeholder="Minimal 6 karakter"
                    />
                     <button
                        type="button"
                        onClick={() => setShowPasswords(!showPasswords)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white transition-colors"
                        aria-label={showPasswords ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    >
                        {showPasswords ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            <div>
                 <label htmlFor="confirm-password"className="block text-sm font-medium text-gray-300 mb-2">
                    Konfirmasi Kata Sandi
                </label>
                <div className="relative">
                    <input
                        id="confirm-password"
                        name="confirm-password"
                        type={showPasswords ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full p-3 pr-10 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                        placeholder="••••••••"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPasswords(!showPasswords)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white transition-colors"
                        aria-label={showPasswords ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    >
                        {showPasswords ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                    </button>
                </div>
            </div>
            
            {error && <p className="text-sm text-red-400 text-center pt-2">{error}</p>}

            <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200"
                >
                    Daftar
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
