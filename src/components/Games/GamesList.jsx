import { useState, useEffect } from 'react';
import { gamesAPI } from '../../services/api';
import GameCard from './GameCard';
import FilterBar from './FilterBar';
import Navbar from '../Layout/Navbar';

const GamesList = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchGames();
  }, [filters, searchTerm]);

  const fetchGames = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { ...filters };
      if (searchTerm) params.search = searchTerm;
      
      const response = await gamesAPI.getAll(params);
      setGames(response.data.games);
    } catch (err) {
      setError('Failed to load games. Please try again.');
      console.error('Error fetching games:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearchChange = (search) => {
    setSearchTerm(search);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-6 sm:py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
            All Games
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">Browse and track your favorite sports matches</p>
        </div>
        
        <FilterBar 
          onFilterChange={handleFilterChange}
          onSearchChange={handleSearchChange}
        />

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 sm:h-96">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 sm:h-20 sm:w-20 border-4 border-slate-200"></div>
              <div className="animate-spin rounded-full h-16 w-16 sm:h-20 sm:w-20 border-4 border-emerald-600 border-t-transparent absolute top-0 left-0"></div>
            </div>
            <p className="mt-4 text-slate-600 font-medium text-sm sm:text-base">Loading games...</p>
          </div>
        ) : games.length === 0 ? (
          // Empty State
          <div className="text-center py-12 sm:py-16">
            <div className="inline-block p-4 sm:p-6 bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl mb-4 sm:mb-6">
              <svg className="w-16 h-16 sm:w-20 sm:h-20 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-700 mb-2">No games found</h2>
            <p className="text-slate-500 text-sm sm:text-base mb-6">Try adjusting your filters or search terms</p>
            <button
              onClick={() => {
                setFilters({});
                setSearchTerm('');
              }}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            {/* Results Count */}
            <div className="mb-4 sm:mb-6 flex items-center justify-between flex-wrap gap-2">
              <p className="text-slate-600 text-sm sm:text-base">
                Showing <span className="font-bold text-emerald-600">{games.length}</span> {games.length === 1 ? 'game' : 'games'}
              </p>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Click the star to add to favorites</span>
              </div>
            </div>

            {/* Games Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {games.map((game) => (
                <GameCard 
                  key={game.id} 
                  game={game} 
                  onFavoriteChange={fetchGames}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GamesList;