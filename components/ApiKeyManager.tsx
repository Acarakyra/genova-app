import React from 'react';

interface ApiKeyManagerProps {
  onSave: (key: string) => void;
  isApiKeySet: boolean;
}

const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ onSave, isApiKeySet }) => {
  const [apiKey, setApiKey] = React.useState(() => localStorage.getItem('genova-api-key') || '');
  const [saveStatus, setSaveStatus] = React.useState('');

  const handleSave = () => {
    if (apiKey.trim()) {
      onSave(apiKey.trim());
      setSaveStatus('Kunci API berhasil disimpan!');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 space-y-6 shadow-2xl max-w-lg mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Manajemen Kunci API</h2>
        <p className="text-gray-400 mt-1 text-sm">Kunci API Anda diperlukan untuk menggunakan fitur generator.</p>
      </div>
      
      {isApiKeySet && (
        <div className="text-center text-sm text-green-300 bg-green-900/50 border border-green-700 rounded-lg p-3">
          Kunci API Anda saat ini sudah diatur dan disimpan dengan aman di browser Anda.
        </div>
      )}

      <div>
        <label htmlFor="api-key-input" className="block text-sm font-medium text-gray-300 mb-2">
          Masukkan Kunci API Gemini Anda
        </label>
        <div className="relative">
          <input
            id="api-key-input"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Masukkan atau perbarui Kunci API Anda di sini"
            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
            aria-label="Gemini API Key Input"
          />
        </div>
        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-400 hover:underline mt-2 inline-block">
            Dapatkan Kunci API Anda dari Google AI Studio
        </a>
      </div>
      
      <div className="flex items-center justify-between">
          <div className="text-sm text-green-400 h-5 transition-opacity duration-300">
              {saveStatus}
          </div>
          <button
              onClick={handleSave}
              disabled={!apiKey.trim()}
              className="px-6 py-2 text-sm font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors disabled:bg-indigo-900/50 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
              Simpan Kunci
          </button>
      </div>
    </div>
  );
};

export default ApiKeyManager;
