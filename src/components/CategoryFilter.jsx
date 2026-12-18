import React from 'react';

// Danh sách ID thể loại chính thức từ TMDb API
export const GENRES = [
  { id: 'all', name: 'All' },
  { id: '28', name: 'Action' },
  { id: '35', name: 'Comedy' },
  { id: '16', name: 'Animation' },
  { id: '878', name: 'Science Fiction' },
  { id: '27', name: 'Horror' },
  { id: '10749', name: 'Romance' },
  { id: '99', name: 'Documentary' }
];

const CategoryFilter = ({ selectedGenre = 'all', onSelectGenre }) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-4">
      {/* Container trượt ngang mềm mại với no-scrollbar */}
      <div className="flex items-center gap-2.5 overflow-x-auto py-2 no-scrollbar">
        {GENRES.map((genre) => {
          const isActive = selectedGenre === genre.id;
          return (
            <button
              key={genre.id}
              onClick={() => onSelectGenre(genre.id)}
              className={`px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/40 scale-105'
                  : 'bg-gray-800/80 text-gray-300 hover:text-white hover:bg-gray-700 border border-gray-700/50'
              }`}
            >
              {genre.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;