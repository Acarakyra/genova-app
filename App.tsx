import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Registration from './components/Registration';
import Header from './components/Header';
import VideoGenerator from './components/VideoGenerator';
import LynkIdViewer from './components/LynkIdViewer';
import Footer from './components/Footer';
import ToS from './components/ToS';
import ToSAgreement from './components/ToSAgreement';
import ApiKeyModal from './components/ApiKeyModal';
import type { User } from './types';
import FilmIcon from './components/icons/FilmIcon';
import ShoppingBagIcon from './components/icons/ShoppingBagIcon';
import SparklesIcon from './components/icons/SparklesIcon';
import PromptGenerator from './components/PromptGenerator';
import KeyIcon from './components/icons/KeyIcon';


export type View = 'video' | 'produk' | 'prompt';

const SESSION_KEY = 'currentUserSession';
const API_KEY_STORAGE_KEY = 'genova-api-key';
const THREE_HOURS_IN_MS = 3 * 60 * 60 * 1000;

const App: React.FC = () => {
  // Periksa localStorage untuk melihat apakah pengguna sudah terdaftar.
  const [isRegistered, setIsRegistered] = useState<boolean>(true);

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const storedSession = localStorage.getItem(SESSION_KEY);
    if (!storedSession) {
      return null;
    }
    try {
      const session = JSON.parse(storedSession);
      const now = new Date().getTime();
      
      // Periksa apakah sesi telah kedaluwarsa
      if (now - session.loginTime > THREE_HOURS_IN_MS) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      
      return session.user;
    } catch (error) {
      console.error("Gagal mengurai sesi dari localStorage", error);
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
  });

  const [activeView, setActiveView] = useState<View>('video');
  const [showToS, setShowToS] = useState<boolean>(false);
  const [showToSAgreement, setShowToSAgreement] = useState<boolean>(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState<boolean>(false);
  const [sharedPrompt, setSharedPrompt] = useState<string>('');
  const [isApiKeySet, setIsApiKeySet] = useState<boolean>(() => !!localStorage.getItem(API_KEY_STORAGE_KEY));


  useEffect(() => {
    // Tampilkan popup ToS jika ada pengguna yang login dan ToS belum pernah disetujui secara global.
    if (currentUser && localStorage.getItem('tosAccepted') !== 'true') {
      setShowToSAgreement(true);
    }
  }, [currentUser]);

  // Efek untuk mencegah penyalinan konten
  useEffect(() => {
    const handleContextmenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleKeydown = (e: KeyboardEvent) => {
      // Mencegah Ctrl+S (Simpan), Ctrl+U (Lihat Sumber), F12 (Alat Pengembang)
      if (
        (e.ctrlKey && (e.key === 's' || e.key === 'u')) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextmenu);
    document.addEventListener('keydown', handleKeydown);

    // Fungsi pembersihan untuk menghapus event listener
    return () => {
      document.removeEventListener('contextmenu', handleContextmenu);
      document.removeEventListener('keydown', handleKeydown);
    };
  }, []); // Array dependensi kosong memastikan ini hanya berjalan sekali

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  };

  const handleLoginSuccess = (user: User) => {
    const session = {
      user: user,
      loginTime: new Date().getTime(),
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setCurrentUser(user);
  };

  const handleAgreeToS = () => {
    // Simpan status persetujuan secara global.
    localStorage.setItem('tosAccepted', 'true');
    setShowToSAgreement(false);
  };
  
  const handleUsePrompt = (prompt: string, targetView: 'video') => {
    setSharedPrompt(prompt);
    setActiveView(targetView);
  };

  const handleSaveApiKey = (key: string) => {
    localStorage.setItem(API_KEY_STORAGE_KEY, key);
    setIsApiKeySet(true);
    setShowApiKeyModal(false);
  };

  const navItems = [
    { view: 'video' as View, label: 'Buat Video', icon: FilmIcon },
    { view: 'prompt' as View, label: 'Buat Prompt', icon: SparklesIcon },
    { view: 'produk' as View, label: 'Produk', icon: ShoppingBagIcon },
  ];

  if (!isRegistered) {
    return <Registration onRegisterSuccess={() => setIsRegistered(true)} />;
  }

  if (!currentUser) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-4xl">
          <Header 
            email={currentUser.email} 
            onLogout={handleLogout} 
          />
          <main className="mt-6">
            <div className="mb-6 border-b border-gray-700">
                <nav className="-mb-px flex justify-center space-x-4 sm:space-x-8 overflow-x-auto" aria-label="Tabs">
                    {navItems.map((item) => (
                        <button
                            key={item.view}
                            onClick={() => setActiveView(item.view)}
                            className={`
                                group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                                transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
                                ${
                                    activeView === item.view
                                        ? 'border-indigo-500 text-indigo-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                                }
                            `}
                        >
                            <item.icon className={`-ml-0.5 mr-2 h-5 w-5 transition-colors duration-200 ${activeView === item.view ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-400'}`} />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>
            </div>
            {activeView === 'video' && <VideoGenerator initialPrompt={sharedPrompt} onPromptUsed={() => setSharedPrompt('')} isApiKeySet={isApiKeySet} onOpenApiKeyModal={() => setShowApiKeyModal(true)} />}
            {activeView === 'prompt' && <PromptGenerator onUsePrompt={handleUsePrompt} isApiKeySet={isApiKeySet} onOpenApiKeyModal={() => setShowApiKeyModal(true)} />}
            {activeView === 'produk' && <LynkIdViewer />}
          </main>
          <Footer onShowToS={() => setShowToS(true)} />
        </div>
      </div>
      {showToS && <ToS onClose={() => setShowToS(false)} />}
      {showToSAgreement && <ToSAgreement onAgree={handleAgreeToS} />}
      {showApiKeyModal && <ApiKeyModal onClose={() => setShowApiKeyModal(false)} onSave={handleSaveApiKey} />}
    </>
  );
};

export default App;