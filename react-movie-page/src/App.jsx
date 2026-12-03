import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Search from './components/Search'
import Spinner from './components/Spinner'
import MovieCard from './components/MovieCard'

import {useDebounce} from 'react-use'
import { updateSearchCount, getTrendingMovies } from './appwrite';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
};

function App() {
  // const [count, setCount] = useState(0)
  const [searchTerm, setSearchTerm] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  const [trendingMovies, setTrendingMovies] = useState([]);

  useDebounce(
    () => {
      setDebouncedSearchTerm(searchTerm);
    },
    500,
    [searchTerm]
  );

  useEffect(() => {
    // if (debouncedSearchTerm) {
    //   fetchMovies(debouncedSearchTerm);
    // } else {
    //   fetchMovies();
    // }
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const endpoint = query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}` : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);
      if(!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      if(data.Response === 'False') {
        setErrorMessage(data.Error || 'No movies found.');
        setMovieList([]);
        return;
      } else {
        // setErrorMessage('');
        setMovieList(data.results || []);
        // updateSearchCount();

        if(query && data.results.length > 0) {
          const movie = data.results[0];
          await updateSearchCount(query, movie);
        }
      }
      console.log(data);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setErrorMessage('Failed to fetch movies. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadTrendingMovies = async () => {
    try {
      const trending = await getTrendingMovies();
      setTrendingMovies(trending);
    } catch (error) {
      console.error('Error fetching trending movies:', error);
      // setErrorMessage('Failed to fetch trending movies. Please try again.');
    }
  };

  // useEffect(() => {
  //   fetchMovies(searchTerm);
  // }, [searchTerm]);

  return (
    <main>
      <div className='pattern' />
      <div className='wrapper'>
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
              Find <span className='text-gradient'>Movies</span>  You'll enjoy without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {/* {trendingMovies.length > 0 && (
          <section className='trending'>
            <h2>Trending Movies</h2>
            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id} className='movie-card'>
                  <p>{index + 1}</p>
                  <img
                    src={movie.poster_url}
                    alt={`Movie ID: ${movie.movie_id}`}
                  />
                  <h3 className='text-white'>Movie ID: {movie.movie_id}</h3>
                  <p className='text-white'>Search Term: {movie.searchTerm}</p>
                  <p className='text-white'>Count: {movie.count}</p>
                </li>
              ))}
            </ul>
          </section>
        )} */}

        <section className='all-movies'>
          <h2>All Movies</h2>
          {isLoading ? (
            // <p className='text-white'>Loading movies...</p>
            <Spinner />
          ) : errorMessage ? (
            <p className='text-red-500'>{errorMessage}</p>
          ) : (
            // <div className='movie-list'>
            //   {movieList.map((movie) => (
            //     <div key={movie.id} className='movie-card'>
            //       <img
            //         src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            //         alt={movie.title}
            //       />
            //       <h3>{movie.title}</h3>
            //       <p>Release Date: {movie.release_date}</p>
            //       <p>Rating: {movie.vote_average}</p>
            //     </div>
            //   ))}
            // </div>
            <ul>
            {movieList.map((movie) => (
              // <li key={movie.id} className='movie-card'>
              //   <img
              //     src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              //     alt={movie.title}
              //   />
              //   <h3 className='text-white'>{movie.title}</h3>
              //   <p className='text-white'>Release Date: {movie.release_date}</p>
              //   <p className='text-white'>Rating: {movie.vote_average}</p>
              // </li>
              <MovieCard key={movie.id} movie={movie} />
            ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
