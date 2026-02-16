import React, { useState, useEffect, useCallback } from 'react';
import PromptInput from './PromptInput';
import AspectRatioSelector from './AspectRatioSelector';
import Loader from './Loader';
import VideoPlayer from './VideoPlayer';
import { generateVideo } from '../services/geminiService';
import { VIDEO_ASPECT_RATIOS, LOADING_MESSAGES } from '../constants';
import type { AspectRatio, ImageData, Resolution } from '../types';
import ImageUploader from './ImageUploader';
import VideoModelSelector from './VideoModelSelector';
import ResolutionSelector from './ResolutionSelector';
import SoundToggle from './SoundToggle';
import KeyIcon from './icons/KeyIcon';

interface VideoGeneratorProps {
  initialPrompt?: string;
  onPromptUsed?: () => void;
  isApiKeySet: boolean;
  onOpenApiKeyModal: () => void;
}

type VideoModelId = 'veo-2.0-generate-001' | 'veo-3.0-fast-generate-001';


const VideoGenerator: React.FC<VideoGeneratorProps> = ({ initialPrompt, onPromptUsed, isApiKeySet, onOpenApiKeyModal }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [images, setImages] = useState<ImageData[]>([]);
  const [model, setModel] = useState<VideoModelId>('veo-3.0-fast-generate-001');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [resolution, setResolution] = useState<Resolution>('1080p');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isOnCooldown, setIsOnCooldown] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>(LOADING_MESSAGES[0]);
  const [videoUrls, setVideoUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
      if (onPromptUsed) {
        onPromptUsed();
      }
    }
  }, [initialPrompt, onPromptUsed]);

  useEffect(() => {
    let interval: number | undefined;
    if (isLoading) {
      let messageIndex = 0;
      interval = window.setInterval(() => {
        messageIndex = (messageIndex + 1) % LOADING_MESSAGES.length;
        setLoadingMessage(LOADING_MESSAGES[messageIndex]);
      }, 4000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isLoading]);
  

  const handleGenerateClick = useCallback(async () => {
    if (!prompt || isLoading || isOnCooldown || !isApiKeySet) {
      return;
    }

    setIsLoading(true);
    setError(null);
    videoUrls.forEach(URL.revokeObjectURL);
    setVideoUrls([]);
    setLoadingMessage(LOADING_MESSAGES[0]);

    try {
      if (images.length > 0) {
        const generationPromises = images.map(image => {
          const imageInput = { data: image.data, mimeType: image.mimeType };
          return generateVideo(prompt, aspectRatio, imageInput, model, soundEnabled, resolution);
        });
        const urls = await Promise.all(generationPromises);
        setVideoUrls(urls);
      } else {
        const url = await generateVideo(prompt, aspectRatio, null, model, soundEnabled, resolution);
        setVideoUrls([url]);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Gagal membuat video. ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
      setIsOnCooldown(true);
      setTimeout(() => setIsOnCooldown(false), 5000); // 5-second cooldown
    }
  }, [prompt, aspectRatio, isLoading, images, videoUrls, isOnCooldown, model, soundEnabled, resolution, isApiKeySet]);

  // Cleanup object URLs when component unmounts
  useEffect(() => {
    return () => {
      videoUrls.forEach(URL.revokeObjectURL);
    };
  }, [videoUrls]);
  
  const videosToGenerate = images.length > 0 ? images.length : 1;

  const getButtonText = () => {
      if (isLoading) return 'Membuat...';
      if (videosToGenerate > 1) return `Buat ${videosToGenerate} Video`;
      return 'Buat Video';
  }
  
  const isUiDisabled = isLoading || isOnCooldown;
  const isGenerationDisabled = !prompt || isUiDisabled || !isApiKeySet;


  return (
    <>
      <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 space-y-6 shadow-2xl">
        <button
          onClick={onOpenApiKeyModal}
          className={`absolute top-4 right-4 flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors ${
            !isApiKeySet 
            ? 'bg-amber-600 text-white hover:bg-amber-500 animate-pulse' 
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
          aria-label="Set API Key"
        >
          <KeyIcon className="w-4 h-4" />
          <span className="hidden sm:inline">API Key</span>
        </button>
        
        <VideoModelSelector
            selectedModel={model}
            onModelChange={(newModel) => {
              setModel(newModel);
              setError(null); // Hapus kesalahan saat mengganti model
            }}
            isDisabled={isUiDisabled}
        />

        {!isApiKeySet && (
             <div className="text-center text-sm text-amber-300 bg-amber-900/50 border border-amber-700 rounded-lg p-3 flex items-center justify-center gap-3">
                  <span>Silakan atur <strong>Kunci API</strong> Anda untuk mengaktifkan pembuatan video.</span>
              </div>
        )}

        <PromptInput 
          prompt={prompt} 
          setPrompt={setPrompt} 
          isDisabled={isUiDisabled} 
        />
        
        <ImageUploader 
          label="Gambar Referensi (Opsional, satu video per gambar)"
          multiple={true}
          onImagesChange={setImages}
          isDisabled={isUiDisabled}
        />

        <AspectRatioSelector
          selectedRatio={aspectRatio}
          onRatioChange={setAspectRatio}
          isDisabled={isUiDisabled}
          ratios={VIDEO_ASPECT_RATIOS}
        />

        {model === 'veo-3.0-fast-generate-001' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <ResolutionSelector
                  selectedResolution={resolution}
                  onResolutionChange={setResolution}
                  isDisabled={isUiDisabled}
              />
              <SoundToggle 
                  isEnabled={soundEnabled}
                  onToggle={setSoundEnabled}
                  isDisabled={isUiDisabled}
              />
          </div>
        )}

        <button
          onClick={handleGenerateClick}
          disabled={isGenerationDisabled}
          className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 disabled:bg-indigo-900/50 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
        >
          {getButtonText()}
        </button>
      </div>

      <div className="mt-8">
        {isLoading && <Loader message={loadingMessage} />}
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        {videoUrls.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videoUrls.map((url, index) => (
               <VideoPlayer key={url} videoUrl={url} prompt={`${prompt.substring(0,20)}_${index+1}`} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default VideoGenerator;