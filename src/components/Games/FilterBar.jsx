import { useState, useEffect } from 'react';
import { gamesAPI } from '../../services/api';

const FilterBar = ({ onFilterChange, onSearchChange }) => {
  const [sports, setSports] = useState([]);
  const [leagues, setLeagues] = useState([]);
  const [selectedSport, setSelectedSport] = useState('');
  const [selectedLeague, setSelectedLeague] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchFilters();
  }, []);

  const fetchFilters = async () => {
    try {
      const [sportsRes, leaguesRes] = await Promise.all([
        gamesAPI.getSports(),
        gamesAPI.getLeagues(),
      ]);
      setSports(sportsRes.data);
      setLeagues(leaguesRes.data);
    } catch (error) {
      console.error('Error fetching filters:', error);
    }
  };

  const handleSportChange = (sport) => {
    setSelectedSport(sport);
    setSelectedLeague('');
    onFilterChange({ sport: sport || undefined, league: undefined });
  };

  const handleLeagueChange = (league) => {
    setSelectedLeague(league);
    onFilterChange({ 
      sport: selectedSport || undefined, 
      league: league || undefined 
    });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  const handleReset = () => {
    setSelectedSport('');
    setSelectedLeague('');
    setSearchTerm('');
    onFilterChange({});
    onSearchChange('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 mb-6 border border-slate-200">
      {/* Title */}
      <div className="flex items-center space-x-2 mb-4 sm:mb-6">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        <h2 className="text-lg sm:text-xl font-bold text-slate-800">Filter & Search</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Search */}
        <div className="sm:col-span-2 lg:col-span-1">
          <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
            Search Teams
          </label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by team..."
              className="w-full pl-10 pr-4 py-2.5 sm:py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none text-sm"
            />
          </div>
        </div>

        {/* Sport Filter */}
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
            Sport
          </label>
          <select
            value={selectedSport}
            onChange={(e) => handleSportChange(e.target.value)}
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none text-sm bg-white appearance-none cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em 1.5em',
              paddingRight: '2.5rem'
            }}
          >
            <option value="">All Sports</option>
            {sports.map((sport) => (
              <option key={sport} value={sport}>
                {sport}
              </option>
            ))}
          </select>
        </div>

        {/* League Filter */}
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
            League
          </label>
          <select
            value={selectedLeague}
            onChange={(e) => handleLeagueChange(e.target.value)}
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none text-sm bg-white appearance-none cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em 1.5em',
              paddingRight: '2.5rem'
            }}
          >
            <option value="">All Leagues</option>
            {leagues.map((league) => (
              <option key={league} value={league}>
                {league}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end sm:col-span-2 lg:col-span-1">
          <button
            onClick={handleReset}
            className="w-full px-4 py-2.5 sm:py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition-all font-semibold text-sm shadow-sm hover:shadow-md flex items-center justify-center space-x-2"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {(selectedSport || selectedLeague || searchTerm) && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex flex-wrap gap-2">
            <span className="text-xs sm:text-sm text-slate-600 font-medium">Active filters:</span>
            {selectedSport && (
              <span className="inline-flex items-center px-3 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-medium">
                Sport: {selectedSport}
              </span>
            )}
            {selectedLeague && (
              <span className="inline-flex items-center px-3 py-1 rounded-lg bg-teal-100 text-teal-700 text-xs sm:text-sm font-medium">
                League: {selectedLeague}
              </span>
            )}
            {searchTerm && (
              <span className="inline-flex items-center px-3 py-1 rounded-lg bg-amber-100 text-amber-700 text-xs sm:text-sm font-medium">
                Search: "{searchTerm}"
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;