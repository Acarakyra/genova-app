import React, { useState } from 'react';
import GenovaIcon from './icons/GenovaIcon';

interface ForgotPasswordProps {
  onBackToLogin: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBackToLogin }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const storedUserString = localStorage.getItem('registeredUser');
    if (!storedUserString) {
      setError('Tidak ada pengguna terdaftar yang ditemukan.');
      return;
    }

    const storedUser = JSON.parse(storedUserString);

    if (storedUser.email === email) {
      setSuccessMessage(`Kata sandi Anda telah "dikirim" ke email Anda. Kata sandi Anda adalah: ${storedUser.password}`);
    } else {
      setError('Email tidak terdaftar dalam sistem kami.');
    }
  };

  return (
    <div className="w-full max-w-sm bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 space-y-6 shadow-2xl">
      <div className="flex flex-col items-center space-y-3">
        <GenovaIcon className="w-12 h-12 text-white" />
        <h1 className="text-3xl font-bold text-white tracking-widest">Lupa Sandi</h1>
        <p className="text-gray-400 text-sm text-center">Masukkan email Anda untuk memulihkan kata sandi Anda.</p>
      </div>
      
      {successMessage ? (
        <div className="text-center space-y-4">
            <p className="text-sm text-green-300 bg-green-900/50 border border-green-700 rounded-lg p-3">{successMessage}</p>
            <button
                onClick={onBackToLogin}
                className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200"
            >
                Kembali ke Login
            </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="email-forgot" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                </label>
                <input
                    id="email-forgot"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                    placeholder="Masukkan email terdaftar Anda"
                />
            </div>
            
            {error && <p className="text-sm text-red-400 text-center">{error}</p>}

            <div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200"
                >
                    Kirim Email Pemulihan
                </button>
            </div>
             <div className="text-center">
                <button
                    type="button"
                    onClick={onBackToLogin}
                    className="text-sm font-medium text-indigo-400 hover:text-indigo-300 focus:outline-none focus:underline"
                >
                    Kembali ke Login
                </button>
            </div>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;
