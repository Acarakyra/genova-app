
import React, { useState, useCallback, useRef } from 'react';
import type { ImageData } from '../types';
import UploadIcon from './icons/UploadIcon';
import XCircleIcon from './icons/XCircleIcon';

interface ImageUploaderProps {
  onImagesChange: (images: ImageData[]) => void;
  isDisabled: boolean;
  multiple?: boolean;
  label?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  onImagesChange, 
  isDisabled, 
  multiple = true,
  label = 'Gambar Referensi (Boleh lebih dari satu)'
}) => {
  const [uploadedImages, setUploadedImages] = useState<ImageData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setError(null);
    const newImages: ImageData[] = [];
    const errors: string[] = [];

    const filesToProcess = multiple ? Array.from(files) : [files[0]];

    const filePromises = filesToProcess.map(file => {
      // Validation
      if (!file.type.startsWith('image/')) {
        errors.push(`'${file.name}' is not a valid image file.`);
        return Promise.resolve(null);
      }
      if (file.size > 5 * 1024 * 1024) {
        errors.push(`'${file.name}' exceeds the 5MB size limit.`);
        return Promise.resolve(null);
      }

      return new Promise<ImageData | null>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const dataUrl = reader.result as string;
          const [header, base64Data] = dataUrl.split(',');
          const mimeTypeMatch = header.match(/:(.*?);/);
          if (mimeTypeMatch && base64Data) {
            resolve({
              data: base64Data,
              mimeType: mimeTypeMatch[1],
              preview: dataUrl,
            });
          } else {
            resolve(null);
          }
        };
        reader.onerror = () => {
          errors.push(`Failed to read '${file.name}'.`);
          resolve(null);
        };
        reader.readAsDataURL(file);
      });
    });

    const results = await Promise.all(filePromises);
    results.forEach(result => {
      if (result) newImages.push(result);
    });

    if (errors.length > 0) {
      setError(errors.join(' '));
    }

    if (newImages.length > 0) {
      // If multiple, append. If not, replace.
      const updatedImages = multiple ? [...uploadedImages, ...newImages] : newImages;
      setUploadedImages(updatedImages);
      onImagesChange(updatedImages);
    }
  }, [onImagesChange, uploadedImages, multiple]);

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    // Allows re-uploading the same file if desired
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const handleRemoveImage = useCallback((indexToRemove: number) => {
    const updatedImages = uploadedImages.filter((_, index) => index !== indexToRemove);
    setUploadedImages(updatedImages);
    onImagesChange(updatedImages);
    setError(null);
  }, [onImagesChange, uploadedImages]);
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (isDisabled) return;
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {label}
      </label>
      
      {uploadedImages.length > 0 && (
        <div className={`grid gap-4 mb-4 ${multiple ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4' : 'grid-cols-1 max-w-sm mx-auto'}`}>
            {uploadedImages.map((image, index) => (
                <div key={index} className="relative group">
                    <img src={image.preview} alt={`Reference preview ${index + 1}`} className="w-full h-auto max-h-72 object-contain rounded-lg bg-gray-900"/>
                    <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        disabled={isDisabled}
                        className="absolute top-1 right-1 p-0.5 bg-black/60 rounded-full text-white hover:bg-black/80 transition-opacity opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50"
                        aria-label="Hapus gambar"
                    >
                        <XCircleIcon className="w-5 h-5"/>
                    </button>
                </div>
            ))}
        </div>
      )}

      <div
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`
          flex justify-center items-center w-full px-6 py-10 border-2 border-dashed rounded-lg cursor-pointer transition-colors
          ${isDisabled ? 'border-gray-700 bg-gray-800/50 cursor-not-allowed' : 'border-gray-600 hover:border-indigo-500 hover:bg-gray-800/50'}
          ${!multiple && uploadedImages.length > 0 ? 'mt-4' : ''}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
          onChange={onFileInputChange}
          disabled={isDisabled}
        />
        <div className="text-center">
          <UploadIcon className="mx-auto h-10 w-10 text-gray-500" />
          <p className="mt-2 text-sm text-gray-400">
            <span className="font-semibold text-indigo-400">
                {(!multiple && uploadedImages.length > 0) ? 'Klik untuk mengganti' : 'Klik untuk mengunggah'}
            </span> atau seret dan lepas
          </p>
          <p className="text-xs text-gray-500">PNG, JPG, WEBP hingga 5MB</p>
        </div>
      </div>

      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
};

export default ImageUploader;