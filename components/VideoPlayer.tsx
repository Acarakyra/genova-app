
import React from 'react';
import DownloadIcon from './icons/DownloadIcon';

interface VideoPlayerProps {
  videoUrl: string;
  prompt: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, prompt }) => {

  const handleDownload = () => {
    const safePrompt = prompt.substring(0, 30).replace(/\s+/g, '_');
    const fileName = `${safePrompt || 'generated_video'}.mp4`;

    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="w-full bg-gray-800 rounded-lg border border-gray-700 p-4 space-y-4">
      <video
        src={videoUrl}
        controls
        autoPlay
        loop
        className="w-full rounded-md aspect-video bg-black"
        aria-label={`Generated video for prompt: ${prompt}`}
      >
        Your browser does not support the video tag.
      </video>
      <div>
        <button
          onClick={handleDownload}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-all duration-200 transform hover:scale-105"
        >
          <DownloadIcon className="w-5 h-5" />
          <span>Unduh Video</span>
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;