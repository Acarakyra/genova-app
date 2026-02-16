


import React, { useState } from 'react';
import FilmIcon from './icons/FilmIcon';
import SparklesIcon from './icons/SparklesIcon';
import Loader from './Loader';
import { generateEnhancedPrompt } from '../services/geminiService';

interface PromptGeneratorProps {
    onUsePrompt: (prompt: string, target: 'video') => void;
    isApiKeySet: boolean;
    onOpenApiKeyModal: () => void;
}

type Language = 'indonesia' | 'inggris';

const PromptGenerator: React.FC<PromptGeneratorProps> = ({ onUsePrompt, isApiKeySet, onOpenApiKeyModal }) => {
    const [idea, setIdea] = useState('');
    const [promptType, setPromptType] = useState<'paragraph' | 'json'>('paragraph');
    const [generatedPrompts, setGeneratedPrompts] = useState<{ indonesia: string; inggris: string } | null>(null);
    const [activeLanguage, setActiveLanguage] = useState<Language>('inggris');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copyButtonText, setCopyButtonText] = useState('Salin Prompt');
    
    const promptTypes = [
        { id: 'paragraph' as const, label: 'Paragraf' },
        { id: 'json' as const, label: 'JSON' },
    ];

    const handleGenerateClick = async () => {
        if (!idea.trim() || isLoading || !isApiKeySet) return;

        setIsLoading(true);
        setError(null);
        setGeneratedPrompts(null);

        try {
            const enhancedPrompts = await generateEnhancedPrompt(idea, promptType);
            setGeneratedPrompts(enhancedPrompts);
            setActiveLanguage('inggris'); // Default ke Bahasa Inggris setelah generasi
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan yang tidak diketahui.';
            setError(`Gagal membuat prompt. ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopyToClipboard = () => {
        if (!generatedPrompts) return;
        navigator.clipboard.writeText(generatedPrompts[activeLanguage]);
        setCopyButtonText('Berhasil Disalin!');
        setTimeout(() => setCopyButtonText('Salin Prompt'), 2000);
    };
    
    const handleUsePrompt = (target: 'video') => {
        if (!generatedPrompts) return;

        let promptToUse = generatedPrompts[activeLanguage];
        
        if (promptType === 'json') {
            try {
                const promptObject = JSON.parse(promptToUse);
                promptToUse = Object.values(promptObject).join(', ');
            } catch (e) {
                console.error(`Gagal mengurai prompt JSON (${activeLanguage}), gunakan apa adanya.`, e);
                promptToUse = promptToUse;
            }
        }
        onUsePrompt(promptToUse, target);
    };

    return (
        <div className="space-y-8">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 space-y-6 shadow-2xl">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-white">Buat Prompt AI</h2>
                    <p className="text-gray-400 mt-1 text-sm">Cukup tulis ide Anda, dan biarkan AI mengubahnya menjadi prompt yang detail.</p>
                    <p className="text-gray-400 mt-1 text-sm">Hasil prompt sudah bisa langsung kamu gunakan di semua platform Ai manapun</p>
                </div>

                {!isApiKeySet && (
                    <div className="text-center text-sm text-amber-300 bg-amber-900/50 border border-amber-700 rounded-lg p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <span>Silakan atur <strong>Kunci API</strong> Anda untuk mengaktifkan pembuatan prompt.</span>
                        <button
                            onClick={onOpenApiKeyModal}
                            className="px-4 py-1.5 text-xs font-bold rounded-lg bg-amber-600 hover:bg-amber-500 text-white transition-colors"
                        >
                            Atur Kunci API
                        </button>
                    </div>
                )}

                <div>
                    <label htmlFor="idea" className="block text-sm font-medium text-gray-300 mb-2">
                        Masukkan Ide Konten Anda
                    </label>
                    <textarea
                        id="idea"
                        rows={3}
                        className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        placeholder="contoh: seekor rubah di hutan ajaib, seekor astronot menemukan planet baru"
                        value={idea}
                        onChange={(e) => setIdea(e.target.value)}
                        disabled={isLoading}
                    />
                </div>
                
                <div>
                    <h3 className="text-sm font-medium text-gray-300 mb-2">Format Prompt</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {promptTypes.map(({ id, label }) => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => setPromptType(id)}
                                disabled={isLoading}
                                className={`
                                    px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
                                    ${promptType === id
                                        ? 'bg-indigo-600 text-white shadow-lg'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
                                    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700
                                `}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
                 
                <button
                    onClick={handleGenerateClick}
                    disabled={!idea.trim() || isLoading || !isApiKeySet}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 disabled:bg-indigo-900/50 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
                >
                    <SparklesIcon className="w-5 h-5"/>
                    <span>{isLoading ? 'Sedang Membuat...' : 'Buatkan Prompt'}</span>
                </button>
            </div>
            
             <div className="mt-8">
                {isLoading && <Loader message="AI sedang merangkai prompt terbaik untuk Anda..." />}
                {error && (
                    <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
            </div>

            {generatedPrompts && (
                <div className="sticky bottom-4 z-10 space-y-3 animate-fade-in">
                     <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-xl p-4 shadow-2xl">
                        <div className="flex border-b border-gray-700 mb-2">
                             <button
                                onClick={() => { setActiveLanguage('indonesia'); setCopyButtonText('Salin Prompt'); }}
                                className={`px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none ${
                                    activeLanguage === 'indonesia' ? 'border-b-2 border-indigo-500 text-white' : 'text-gray-400 hover:text-white'
                                }`}
                            >
                                Bahasa Indonesia
                            </button>
                             <button
                                onClick={() => { setActiveLanguage('inggris'); setCopyButtonText('Salin Prompt'); }}
                                className={`px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none ${
                                    activeLanguage === 'inggris' ? 'border-b-2 border-indigo-500 text-white' : 'text-gray-400 hover:text-white'
                                }`}
                            >
                                Bahasa Inggris (Disarankan)
                            </button>
                        </div>
                        <textarea
                            id="generated-prompt"
                            readOnly
                            value={generatedPrompts[activeLanguage]}
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 font-mono text-xs"
                            rows={promptType === 'json' ? 10 : 5}
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                            onClick={handleCopyToClipboard}
                            className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-sm font-bold rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-all duration-200"
                        >
                            {copyButtonText}
                        </button>
                        <button
                            onClick={() => handleUsePrompt('video')}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-transparent text-sm font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200"
                        >
                            <FilmIcon className="w-5 h-5"/>
                            <span>Gunakan untuk Video</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PromptGenerator;