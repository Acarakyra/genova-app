
import React from 'react';
import DownloadIcon from './icons/DownloadIcon';

interface ImageResultProps {
  images: string[];
  prompt: string;
}

const ImageResult: React.FC<ImageResultProps> = ({ images, prompt }) => {
  const handleDownload = (imageUrl: string, index: number) => {
    const safePrompt = prompt.substring(0, 30).replace(/\s+/g, '_');
    const fileName = `${safePrompt || 'generated_image'}_${index}.png`;

    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="w-full bg-gray-800 rounded-lg border border-gray-700 p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {images.map((imgSrc, index) => (
          <div key={index} className="space-y-3">
            <img
              src={imgSrc}
              alt={`Generated image ${index + 1} for prompt: ${prompt}`}
              className="w-full h-auto object-contain rounded-md bg-black"
            />
            <button
              onClick={() => handleDownload(imgSrc, index)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-all duration-200 transform hover:scale-105"
            >
              <DownloadIcon className="w-5 h-5" />
              <span>Unduh Gambar</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageResult;