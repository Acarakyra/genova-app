
import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  isDisabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, isDisabled }) => {
  return (
    <div className="w-full">
      <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
        Masukkan Prompt Anda
      </label>
      <textarea
        id="prompt"
        rows={4}
        className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        placeholder="e.g., A majestic lion waking up at sunrise in the savannah, cinematic lighting"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        disabled={isDisabled}
      />
      <p className="mt-2 text-xs text-gray-500 space-y-1">
          <span>Anda dapat memasukkan prompt teks sederhana atau objek JSON terstruktur.</span>
          <br />
          <span>Harap perhatikan kebijakan keamanan konten saat menulis prompt Anda.</span>
      </p>
    </div>
  );
};

export default PromptInput;