import { useState } from 'react';
import { favoritesAPI } from '../../services/api';

const GameCard = ({ game, onFavoriteChange }) => {
  const [isFavorite, setIsFavorite] = useState(game.is_favorite);
  const [loading, setLoading] = useState(false);

  const handleFavoriteToggle = async () => {
    setLoading(true);
    try {
      if (isFavorite) {
        await favoritesAPI.remove(game.id);
      } else {
        await favoritesAPI.add(game.id);
      }
      setIsFavorite(!isFavorite);
      if (onFavoriteChange) onFavoriteChange();
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getSportEmoji = (sport) => {
    const emojis = {
      Cricket: '🏏',
      Football: '⚽',
      Tennis: '🎾',
      Basketball: '🏀',
      Rugby: '🏉',
    };
    return emojis[sport] || '🎯';
  };

  const getSportGradient = (sport) => {
    const gradients = {
      Cricket: 'from-amber-500 to-orange-500',
      Football: 'from-emerald-500 to-teal-500',
      Tennis: 'from-yellow-500 to-amber-500',
      Basketball: 'from-orange-500 to-red-500',
      Rugby: 'from-blue-500 to-indigo-500',
    };
    return gradients[sport] || 'from-slate-500 to-slate-600';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-4 sm:p-6 border border-slate-200 hover:scale-[1.02] group">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 sm:p-3 rounded-xl bg-gradient-to-br ${getSportGradient(game.sport)} shadow-md`}>
            <span className="text-2xl sm:text-3xl">{getSportEmoji(game.sport)}</span>
          </div>
          <div>
            <span className={`inline-block px-3 py-1 bg-gradient-to-r ${getSportGradient(game.sport)} text-white rounded-lg text-xs sm:text-sm font-semibold shadow-sm`}>
              {game.sport}
            </span>
          </div>
        </div>
        <button
          onClick={handleFavoriteToggle}
          disabled={loading}
          className={`text-2xl sm:text-3xl transition-all duration-300 ${
            loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-125 active:scale-95'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '⭐' : '☆'}
        </button>
      </div>

      {/* Content */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs sm:text-sm text-slate-500">League:</span>
          <span className="text-sm sm:text-base font-semibold text-slate-700">{game.league}</span>
        </div>
        
        {/* Teams */}
        <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
            <div className="flex-1 text-center sm:text-right w-full">
              <div className="font-bold text-slate-900 text-sm sm:text-base lg:text-sm break-words">
                {game.team_a}
              </div>
            </div>
            <div className="px-3 sm:px-4 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-md flex-shrink-0">
              <span className="text-white font-bold text-xs sm:text-sm">VS</span>
            </div>
            <div className="flex-1 text-center sm:text-left w-full">
              <div className="font-bold text-slate-900 text-sm sm:text-base lg:text-sm break-words">
                {game.team_b}
              </div>
            </div>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-center justify-center pt-2 sm:pt-3 border-t border-slate-200">
          <div className="flex items-center space-x-2 text-slate-600 bg-slate-50 px-3 sm:px-4 py-2 rounded-lg">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs sm:text-sm font-medium">{formatDate(game.start_time)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;