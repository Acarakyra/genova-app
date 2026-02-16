import React, { useState, useCallback, useEffect } from 'react';
import PromptInput from './PromptInput';
import Loader from './Loader';
import { generateImage } from '../services/geminiService';
import type { ImageData, AspectRatio } from '../types';
import ImageUploader from './ImageUploader';
import ImageModelSelector from './ImageModelSelector';
import ImageResult from './ImageResult';
import AspectRatioSelector from './AspectRatioSelector';
import ImageCountSelector from './ImageCountSelector';
import { ASPECT_RATIOS } from '../constants';

type ImageModel = 'imagen-4.0-generate-001' | 'gemini-2.5-flash-image-preview';

interface ImageGeneratorProps {
  initialPrompt?: string;
  onPromptUsed?: () => void;
  isApiKeySet: boolean;
  onOpenApiKeyModal: () => void;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ initialPrompt, onPromptUsed, isApiKeySet, onOpenApiKeyModal }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [images, setImages] = useState<ImageData[]>([]);
  const [model, setModel] = useState<ImageModel>('gemini-2.5-flash-image-preview');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [imageCount, setImageCount] = useState<number>(4);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isOnCooldown, setIsOnCooldown] = useState<boolean>(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
      if (onPromptUsed) {
        onPromptUsed();
      }
    }
  }, [initialPrompt, onPromptUsed]);

  const isEditModel = model === 'gemini-2.5-flash-image-preview';

  const handleGenerateClick = useCallback(async () => {
    if (!prompt || isLoading || (isEditModel && images.length === 0) || isOnCooldown || !isApiKeySet) {
      if (isEditModel && images.length === 0) {
        setError('Please upload at least one image to edit with Nano Banana.');
      }
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const imageInputs = images.map(img => ({ data: img.data, mimeType: img.mimeType }));
      const urls = await generateImage(prompt, model, imageInputs, aspectRatio, imageCount);
      setGeneratedImages(urls);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate image. ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
      setIsOnCooldown(true);
      setTimeout(() => setIsOnCooldown(false), 3000); // 3-second cooldown
    }
  }, [prompt, model, isLoading, images, isEditModel, aspectRatio, imageCount, isOnCooldown, isApiKeySet]);

  const handleModelChange = (newModel: ImageModel) => {
    setModel(newModel);
    // Clear images if switching to a model that doesn't use them
    if (newModel === 'imagen-4.0-generate-001') {
      setImages([]);
    }
     setError(null);
  };
  
  const isUiDisabled = isLoading || isOnCooldown;
  const isGenerationDisabled = !prompt || isUiDisabled || (isEditModel && images.length === 0) || !isApiKeySet;

  return (
    <>
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 space-y-6 shadow-2xl">
        <ImageModelSelector
          selectedModel={model}
          onModelChange={handleModelChange}
          isDisabled={isUiDisabled}
        />
        
        {!isApiKeySet && (
            <div className="text-center text-sm text-amber-300 bg-amber-900/50 border border-amber-700 rounded-lg p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <span>Silakan atur <strong>Kunci API</strong> Anda untuk mengaktifkan pembuatan gambar.</span>
                <button
                    onClick={onOpenApiKeyModal}
                    className="px-4 py-1.5 text-xs font-bold rounded-lg bg-amber-600 hover:bg-amber-500 text-white transition-colors"
                >
                    Atur Kunci API
                </button>
            </div>
        )}

        <PromptInput
          prompt={prompt}
          setPrompt={setPrompt}
          isDisabled={isUiDisabled}
        />

        {isEditModel && (
          <ImageUploader 
            label="Gambar Referensi (Boleh lebih dari satu untuk edit)"
            onImagesChange={setImages}
            isDisabled={isUiDisabled}
          />
        )}
        
        <ImageCountSelector
            selectedCount={imageCount}
            onCountChange={setImageCount}
            isDisabled={isUiDisabled}
        />

        <AspectRatioSelector
          selectedRatio={aspectRatio}
          onRatioChange={setAspectRatio}
          isDisabled={isUiDisabled}
          ratios={ASPECT_RATIOS}
        />
        
        {isEditModel && (
            <p className="space-y-1 -mt-4 text-xs text-gray-500 text-center">
                Catatan: Rasio aspek untuk Nano Banana bersifat sugestif dan model akan memprioritaskan dimensi gambar asli.
            </p>
        )}

        <button
          onClick={handleGenerateClick}
          disabled={isGenerationDisabled}
          className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 disabled:bg-indigo-900/50 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
        >
          {isLoading ? 'Membuat...' : 'Buat Gambar'}
        </button>
      </div>

      <div className="mt-8">
        {isLoading && <Loader message="Menyiapkan gambar Anda..." />}
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        {generatedImages.length > 0 && <ImageResult images={generatedImages} prompt={prompt} />}
      </div>
    </>
  );
};

export default ImageGenerator;