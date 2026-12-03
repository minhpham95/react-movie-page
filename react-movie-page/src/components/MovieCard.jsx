
const MovieCard = ({ movie }) => {
  return (
    <li className='movie-card'>
      <img
        src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '/no-movie.png'}
        alt={movie.title}
      />
      <div className="mt-4">
        <h3 className='text-white'>{movie.title}</h3>
        <div className="content">
            <div className="rating">
                <img src="star.svg" alt="Star Icon" style={{ width: '20px', height: '20px' }} />
                <p className='text-white font-extrabold'>{movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
                <span className='text-white'>-</span>
                <p className="lang text-white">{movie.original_language.toUpperCase()}</p>
                <span className='text-white'>-</span>
                <p className='text-white'>{movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</p>
            </div>
            
        </div>
    
      </div>
    </li>
  )
}

export default MovieCard