import React, { useState, useEffect } from 'react';
import ImageUploader from './ImageUploader';
import XCircleIcon from './icons/XCircleIcon';
import type { ImageData } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveIcon: (icon: ImageData | null) => void;
  currentIcon?: Pick<ImageData, 'data' | 'mimeType'>;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onSaveIcon, currentIcon }) => {
  const [newIcon, setNewIcon] = useState<ImageData | null>(null);

  useEffect(() => {
    // When the modal opens, if there's a current icon, create an ImageData object for the uploader
    if (isOpen && currentIcon) {
        const dataUrl = `data:${currentIcon.mimeType};base64,${currentIcon.data}`;
        setNewIcon({
            data: currentIcon.data,
            mimeType: currentIcon.mimeType,
            preview: dataUrl,
        });
    } else if (!isOpen) {
        // Reset when modal closes
        setNewIcon(null);
    }
  }, [isOpen, currentIcon]);

  if (!isOpen) {
    return null;
  }

  const handleImageChange = (images: ImageData[]) => {
    setNewIcon(images.length > 0 ? images[0] : null);
  };
  
  const handleSave = () => {
    onSaveIcon(newIcon);
  };
  
  const handleRemove = () => {
    onSaveIcon(null);
  }

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      aria-modal="true"
      role="dialog"
    >
      <div className="relative w-full max-w-md bg-gray-800 border border-gray-700 rounded-xl p-6 space-y-4 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Pengaturan</h2>
          <button onClick={onClose} aria-label="Close settings">
            <XCircleIcon className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
          </button>
        </div>

        <ImageUploader
          label="Unggah Ikon Aplikasi Kustom"
          onImagesChange={handleImageChange}
          isDisabled={false}
          multiple={false}
        />
        
        <div className="flex flex-col sm:flex-row gap-3">
          {currentIcon && (
             <button
                onClick={handleRemove}
                className="w-full px-4 py-2 text-sm font-bold rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors"
              >
                Hapus Ikon Kustom
              </button>
          )}
          <button
            onClick={handleSave}
            className="w-full px-4 py-2 text-sm font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
          >
            Simpan Perubahan
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;