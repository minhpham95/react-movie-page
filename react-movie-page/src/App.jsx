import React, { useState, useEffect } from 'react';
import Search from './components/Search';
import MovieCard from './components/MovieCard';
import CategoryFilter from './components/CategoryFilter';
import AuthModal from './components/AuthModal';
import SubscriptionModal from './components/SubscriptionModal';
import PaymentModal from './components/PaymentModal';
import VideoPlayerModal from './components/VideoPlayerModal';
import { getCurrentUser, logoutUser } from './lib/simpleAuth';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Auth & VIP States
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState('login');
  const [showSubModal, setShowSubModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Video Player State
  const [playingMovie, setPlayingMovie] = useState(null);

  // 1. Tải thông tin người dùng từ LocalStorage khi khởi chạy
  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  // 2. Hàm gọi API phim từ TMDb theo từ khóa hoặc thể loại
  const fetchMovies = async (query = '', genreId = 'all') => {
    setIsLoading(true);
    setError(null);
    try {
      let url = '';

      if (query.trim()) {
        // Ưu tiên tìm kiếm bằng Search bar nếu có từ khóa
        url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`;
      } else if (genreId !== 'all') {
        // Lọc theo thể loại nếu chọn khác 'all'
        url = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&with_genres=${genreId}`;
      } else {
        // Mặc định: Phim thịnh hành phổ biến
        url = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc';
      }

      const response = await fetch(url, {
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      console.error('Error fetching movie list:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Tự động fetch lại phim khi người dùng click đổi Thể loại
  useEffect(() => {
    if (!searchTerm.trim()) {
      fetchMovies('', selectedGenre);
    }
  }, [selectedGenre]);

  // 4. Tìm kiếm có debounce khi người dùng gõ phím
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm.trim()) {
        fetchMovies(searchTerm, 'all');
      } else {
        fetchMovies('', selectedGenre);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  // Xử lý đăng xuất
  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  // Xử lý khi bấm nút "Xem Phim"
  const handleWatchMovie = (movie, playType = 'full') => {
    // Luồng 1: Nếu bấm xem Trailer -> Cho phép phát ngay lập tức
    if (playType === 'trailer') {
      setPlayingMovie({ ...movie, playType: 'trailer' });
      return;
    }

    // Luồng 2: Xem Phim Full HD (VIP)
    // Nếu chưa đăng nhập -> Mở modal Đăng Nhập
    if (!user) {
      setAuthInitialMode('login');
      setShowAuthModal(true);
      return;
    }

    // Nếu đã đăng nhập nhưng chưa mua gói (gói là 'free') -> Mở modal Mua gói
    if (!user.subscription || user.subscription.plan === 'free') {
      setShowSubModal(true);
      return;
    }

    // Đã là VIP -> Phát phim ngay
    setPlayingMovie({ ...movie, playType: 'full' });
  };

  return (
    <main className="relative min-h-screen w-full bg-[#030014] overflow-x-hidden text-white">
      {/* Background Glow */}
      <div className="pattern absolute inset-0 -z-10 pointer-events-none" />

      {/* HEADER NAVIGATION */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setSelectedGenre('all'); setSearchTerm(''); }}>
          <h1 className="text-2xl font-black tracking-wider text-red-600">NETCLONE</h1>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3 bg-gray-900/80 px-4 py-2 rounded-full border border-gray-800">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-200">{user.name}</span>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                  user.subscription?.plan === 'premium'
                    ? 'bg-purple-600 text-white'
                    : user.subscription?.plan === 'basic'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}>
                  {user.subscription?.plan || 'Free'}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="text-xs text-gray-400 hover:text-red-400 font-semibold ml-2 cursor-pointer transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setAuthInitialMode('login'); setShowAuthModal(true); }}
                className="px-4 py-2 text-xs md:text-sm font-semibold rounded-full bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-700 cursor-pointer transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => { setAuthInitialMode('register'); setShowAuthModal(true); }}
                className="px-4 py-2 text-xs md:text-sm font-semibold rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer shadow-md shadow-red-600/30 transition-colors"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="text-center mt-6 px-4">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Discover Thousands of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-500">Top Movies</span>
        </h2>
        <p className="mt-3 text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
          Watch trailers and full movies in high quality. Enjoy a seamless movie experience with our demo platform.
        </p>

        {/* SEARCH BAR */}
        <div className="mt-6 max-w-xl mx-auto">
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
      </section>

      {/* CATEGORY FILTER - Thay thế nút 'Tất Cả' đơn độc trước đây */}
      <CategoryFilter
        selectedGenre={selectedGenre}
        onSelectGenre={(genreId) => {
          setSelectedGenre(genreId);
          setSearchTerm(''); // Xóa ô tìm kiếm khi click chọn thể loại
        }}
      />

      {/* MOVIE LIST SECTION */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h3 className="text-lg font-bold text-gray-200 mb-4">
          {searchTerm.trim() ? `Search Results for "${searchTerm}"` : 'Featured Movies'}
        </h3>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center text-red-400 py-10 font-semibold">{error}</div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onWatchMovie={handleWatchMovie}
              />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-16">No movies found matching your criteria.</div>
        )}
      </section>

      {/* CÁC MODAL HỖ TRỢ */}
      {showAuthModal && (
        <AuthModal
          initialMode={authInitialMode}
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={(loggedUser) => {
            setUser(loggedUser);
            setShowAuthModal(false);
          }}
        />
      )}

      {showSubModal && (
        <SubscriptionModal
          isOpen={showSubModal}
          onClose={() => setShowSubModal(false)}
          onSelectPlan={(plan) => {
            setSelectedPlan(plan);
            setShowSubModal(false);
            setShowPaymentModal(true);
          }}
        />
      )}

      {showPaymentModal && (
        <PaymentModal
          isOpen={showPaymentModal}
          selectedPlan={selectedPlan}
          onClose={() => setShowPaymentModal(false)}
          onPaymentSuccess={(updatedUser) => {
            setUser(updatedUser);
            setShowPaymentModal(false);
            if (playingMovie) {
              setPlayingMovie({ ...playingMovie, playType: 'full' });
            }
          }}
        />
      )}

      {/* {playingMovie && (
        <VideoPlayerModal
          movie={playingMovie}
          user={user}
          onClose={() => setPlayingMovie(null)}
          onUpgradeRequired={() => {
            setPlayingMovie(null);
            setShowSubModal(true);
          }}
        />
      )} */}

      {playingMovie && (
      <VideoPlayerModal
        isOpen={true}
        movie={playingMovie}
        user={user}
        onClose={() => setPlayingMovie(null)}
        onUpgradeRequired={() => {
          setPlayingMovie(null);
          // Nếu chưa đăng nhập -> mở modal đăng nhập, nếu đã đăng nhập -> mở modal gói VIP
          if (!user) {
            setAuthInitialMode('login');
            setShowAuthModal(true);
          } else {
            setShowSubModal(true);
          }
        }}
      />
    )}

    </main>
  );
};

export default App;
