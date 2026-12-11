
// const MovieCard = ({ movie }) => {
//   return (
//     <li className='movie-card'>
//       <img
//         src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '/no-movie.png'}
//         alt={movie.title}
//       />
//       <div className="mt-4">
//         <h3 className='text-white'>{movie.title}</h3>
//         <div className="content">
//             <div className="rating">
//                 <img src="star.svg" alt="Star Icon" style={{ width: '20px', height: '20px' }} />
//                 <p className='text-white font-extrabold'>{movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
//                 <span className='text-white'>-</span>
//                 <p className="lang text-white">{movie.original_language.toUpperCase()}</p>
//                 <span className='text-white'>-</span>
//                 <p className='text-white'>{movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</p>
//             </div>
            
//         </div>
    
//       </div>
//     </li>
//   )
// }

// export default MovieCard


import React from 'react';

const MovieCard = ({ movie, onWatchMovie }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : '/no-movie.png';

  return (
    <div className="movie-card group relative bg-[#0e0c20] p-4 rounded-2xl border border-gray-800/80 hover:border-red-500/50 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="relative overflow-hidden rounded-xl aspect-[2/3] mb-3">
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          {/* Lớp phủ Hover có 2 nút hành động */}
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2.5 p-3">
            <button
              onClick={() => onWatchMovie && onWatchMovie(movie, 'trailer')}
              className="w-full py-2 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/40 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              🎬 Watch Trailer
            </button>

            <button
              onClick={() => onWatchMovie && onWatchMovie(movie, 'full')}
              className="w-full py-2 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-red-600/40 transition-all cursor-pointer"
            >
              ▶ Watch Full HD (VIP)
            </button>
          </div>
        </div>

        <h3 className="font-bold text-sm text-white line-clamp-1 mb-1">{movie.title}</h3>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</span>
          <span>•</span>
          <span>{movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</span>
        </div>
      </div>

      {/* 2 nút cố định dưới chân Card */}
      <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-gray-800/60">
        <button
          onClick={() => onWatchMovie && onWatchMovie(movie, 'trailer')}
          className="py-1.5 px-2 rounded-lg bg-gray-800/80 hover:bg-gray-700 text-gray-300 text-[11px] font-semibold transition-all cursor-pointer text-center"
        >
          Watch Trailer
        </button>
        <button
          onClick={() => onWatchMovie && onWatchMovie(movie, 'full')}
          className="py-1.5 px-2 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 text-[11px] font-semibold transition-all cursor-pointer text-center"
        >
          Watch Full
        </button>
      </div>
    </div>
  );
};

export default MovieCard;