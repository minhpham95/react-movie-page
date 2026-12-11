// import React from 'react';

// // Danh sách video mẫu chuẩn CORS từ CDN quốc tế
// const DEMO_VIDEOS = [
//   {
//     name: 'Oceans Nature (VideoJS CDN)',
//     url: 'https://vjs.zencdn.net/v/oceans.mp4'
//   },
//   {
//     name: 'Big Buck Bunny Clip (W3Schools CDN)',
//     url: 'https://www.w3schools.com/html/mov_bbb.mp4'
//   },
//   {
//     name: 'Flowers Bloom (MDN CDN)',
//     url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
//   }
// ];

// const VideoPlayerModal = ({ isOpen, onClose, movie, playType = 'full' }) => {
//   if (!isOpen || !movie) return null;

//   // Chọn video theo ID phim để mỗi bộ phim phát một đoạn khác nhau
//   const videoIndex = Math.abs(Number(movie.id) || 0) % DEMO_VIDEOS.length;
//   const currentVideo = DEMO_VIDEOS[videoIndex];

//   const isTrailer = playType === 'trailer';

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
//       <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
//         {/* Header thanh điều khiển video */}
//         <div className="flex items-center justify-between px-6 py-4 bg-[#121026] border-b border-gray-800">
//           <div className="flex items-center gap-2">
//             <span
//               className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded text-white ${
//                 isTrailer ? 'bg-amber-600' : 'bg-red-600'
//               }`}
//             >
//               {isTrailer ? '🎬 Trailer' : '⭐ Full Movie HD / 4K'}
//             </span>
//             <span className="text-white font-bold text-base line-clamp-1">{movie.title}</span>
//           </div>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-white text-xl font-bold cursor-pointer transition-colors"
//           >
//             ✕
//           </button>
//         </div>

//         {/* Trình phát Video HTML5 */}
//         <div className="aspect-video w-full bg-black flex items-center justify-center">
//           <video
//             key={currentVideo.url}
//             src={currentVideo.url}
//             controls
//             autoPlay
//             playsInline
//             className="w-full h-full object-contain"
//           >
//             Your browser does not support the video tag.
//           </video>
//         </div>

//         {/* Thông tin mô tả bên dưới video */}
//         <div className="p-4 bg-[#0a0818] flex items-center justify-between text-xs text-gray-400">
//           <p className="line-clamp-1 max-w-lg">
//             {movie.overview || 'Experience high-quality demo video playback.'}
//           </p>
//           <span className="text-green-400 font-semibold whitespace-nowrap ml-4">
//             {isTrailer ? 'Movie: 720p' : 'Resolution: 4K Ultra HD'}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VideoPlayerModal;


import React, { useRef, useState, useEffect } from 'react';

// Danh sách video mẫu tốc độ cao từ CDN quốc tế (không bao giờ bị lỗi 403 Forbidden)
const DEMO_VIDEOS = {
  // Video Trailer ngắn (15-30 giây)
  trailer: 'https://vjs.zencdn.net/v/oceans.mp4',
  
  // Video Phim Full chuẩn Basic HD
  fullBasic: 'https://www.w3schools.com/html/mov_bbb.mp4',
  
  // Video Phim Full chuẩn VIP 4K UHD
  //fullVIP: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
  fullVIP: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
};

const VideoPlayerModal = ({
  isOpen = true, // Mặc định là true nếu App.jsx render có điều kiện {playingMovie && ...}
  movie,
  user,
  onClose,
  onUpgradeRequired
}) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isBuffering, setIsBuffering] = useState(true);

  // Nhận diện kiểu xem: lấy từ movie.playType hoặc mặc định 'trailer'
  const playType = movie?.playType || 'trailer';
  const isTrailer = playType === 'trailer';
  const isPremium = user?.subscription?.plan === 'premium';

  // Chọn nguồn video phù hợp
  const videoSource = isTrailer
    ? DEMO_VIDEOS.trailer
    : isPremium
    ? DEMO_VIDEOS.fullVIP
    : DEMO_VIDEOS.fullBasic;

  // Lắng nghe phím ESC để đóng Modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Nếu movie rỗng thì không hiển thị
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

        {/* KHUNG PHÁT VIDEO HTML5 */}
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

          {/* Vòng xoay tải video (Buffer loader) */}
          {isBuffering && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 pointer-events-none">
              <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-gray-300 mt-2 font-medium">Đang tải video...</span>
            </div>
          )}
        </div>

        {/* FOOTER & THÔNG TIN BỘ PHIM */}
        <div className="p-4 bg-gray-950/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-400">
          <div>
            <p className="line-clamp-2 text-gray-300 mb-1">{movie.overview || 'Không có mô tả cho bộ phim này.'}</p>
            <div className="flex items-center gap-2">
              <span>Rating: ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
              <span>•</span>
              <span>Year: {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</span>
            </div>
          </div>

          {/* Nút nâng cấp nếu đang xem trailer hoặc gói basic */}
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