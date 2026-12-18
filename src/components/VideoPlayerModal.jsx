import React, { useRef, useState, useEffect } from 'react';

const DEMO_VIDEOS = {
  trailer: 'https://vjs.zencdn.net/v/oceans.mp4',
  fullBasic: 'https://www.w3schools.com/html/mov_bbb.mp4',
  fullVIP: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
};

const VideoPlayerModal = ({
  isOpen = true,
  movie,
  user,
  onClose,
  onUpgradeRequired
}) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isBuffering, setIsBuffering] = useState(true);

  const playType = movie?.playType || 'trailer';
  const isTrailer = playType === 'trailer';
  const isPremium = user?.subscription?.plan === 'premium';

  const videoSource = isTrailer
    ? DEMO_VIDEOS.trailer
    : isPremium
    ? DEMO_VIDEOS.fullVIP
    : DEMO_VIDEOS.fullBasic;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#0f0c29] border border-gray-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* HEADER MODAL */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-gray-900/90 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <span
              className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                isTrailer
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  : isPremium
                  ? 'bg-purple-600 text-white'
                  : 'bg-red-600 text-white'
              }`}
            >
              {isTrailer ? '🎬 Official Teaser / Trailer' : isPremium ? '⭐ VIP 4K Ultra HD' : '▶ Full Movie (1080p)'}
            </span>
            <h3 className="text-white font-bold text-sm sm:text-base line-clamp-1 max-w-[280px] sm:max-w-md">
              {movie.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-800 hover:bg-red-600 text-gray-300 hover:text-white flex items-center justify-center text-sm font-bold transition-all cursor-pointer"
            title="Close video"
          >
            ✕
          </button>
        </div>

        {/* VIDEO HTML5 */}
        <div className="relative aspect-video bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            src={videoSource}
            controls
            autoPlay
            playsInline
            onWaiting={() => setIsBuffering(true)}
            onPlaying={() => {
              setIsBuffering(false);
              setIsPlaying(true);
            }}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-contain"
          />

          {/* Loading video spinner (Buffer loader) */}
          {isBuffering && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 pointer-events-none">
              <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-gray-300 mt-2 font-medium">Đang tải video...</span>
            </div>
          )}
        </div>

        {/* FOOTER & MOVIE INFO */}
        <div className="p-4 bg-gray-950/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-400">
          <div>
            <p className="line-clamp-2 text-gray-300 mb-1">{movie.overview || 'Không có mô tả cho bộ phim này.'}</p>
            <div className="flex items-center gap-2">
              <span>Rating: ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
              <span>•</span>
              <span>Year: {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</span>
            </div>
          </div>

          {/* Upgrade plan button */}
          {isTrailer && (
            <button
              onClick={() => {
                onClose();
                onUpgradeRequired && onUpgradeRequired();
              }}
              className="whitespace-nowrap px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all cursor-pointer"
            >
              Full HD ➜
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerModal;