import React from 'react';
import FilmIcon from './icons/FilmIcon';

type VideoModel = 'veo-2.0-generate-001' | 'veo-3.0-fast-generate-001';

interface VideoModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: VideoModel) => void;
  isDisabled: boolean;
}

const MODELS = [
  {
    id: 'veo-2.0-generate-001' as VideoModel,
    name: 'Veo 2',
    description: 'Model standar untuk kualitas video yang tinggi.',
    icon: FilmIcon,
  },
  {
    id: 'veo-3.0-fast-generate-001' as VideoModel,
    name: 'Veo 3 Fast',
    description: 'Model yang lebih cepat, ideal untuk iterasi cepat.',
    icon: FilmIcon,
  },
];

const VideoModelSelector: React.FC<VideoModelSelectorProps> = ({ selectedModel, onModelChange, isDisabled }) => {
  return (
    <div className="w-full">
      <h3 className="text-sm font-medium text-gray-300 mb-2">Model Video</h3>
      <div className="grid grid-cols-2 gap-3">
        {MODELS.map((model) => (
          <button
            key={model.id}
            type="button"
            onClick={() => onModelChange(model.id)}
            disabled={isDisabled}
            className={`
              flex items-start text-left
              p-4 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
              ${selectedModel === model.id
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700
            `}
          >
            <model.icon className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
            <div>
              <div className="font-bold">{model.name}</div>
              <div className="text-xs opacity-80">{model.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default VideoModelSelector;
