
import React, { useState } from 'react';
import XCircleIcon from './icons/XCircleIcon';

interface ApiKeyModalProps {
  onClose: () => void;
  onSave: (key: string) => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onClose, onSave }) => {
    const [apiKey, setApiKey] = useState(() => localStorage.getItem('genova-api-key') || '');

    const handleSave = () => {
        if (apiKey.trim()) {
            onSave(apiKey.trim());
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSave();
        }
    };

    return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      aria-modal="true"
      role="dialog"
    >
      <div className="relative w-full max-w-md bg-gray-800 border border-gray-700 rounded-xl p-6 space-y-4 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Atur Kunci API Gemini Anda</h2>
          <button onClick={onClose} aria-label="Close API Key modal">
            <XCircleIcon className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
          </button>
        </div>
        <div>
            <p className="text-sm text-gray-400 mb-2">
                Kunci API Anda disimpan dengan aman di browser Anda dan tidak pernah dikirim ke server kami.
            </p>
            <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Masukkan Kunci API Anda di sini"
                className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                aria-label="Gemini API Key Input"
            />
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-400 hover:underline mt-1 inline-block">
                Dapatkan Kunci API Anda dari Google AI Studio
            </a>
        </div>
        <div className="flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm font-bold rounded-lg bg-gray-600 hover:bg-gray-500 text-white transition-colors">
                Batal
            </button>
            <button
                onClick={handleSave}
                disabled={!apiKey.trim()}
                className="px-4 py-2 text-sm font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
            >
                Simpan Kunci
            </button>
        </div>
      </div>
    </div>
    );
};

export default ApiKeyModal;
