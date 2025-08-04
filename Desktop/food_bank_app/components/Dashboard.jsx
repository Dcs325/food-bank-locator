import React, { useState, useEffect, useCallback } from 'react';
import FoodBankCard from './FoodBankCard.jsx';
import MobilePantrySchedule from './MobilePantrySchedule.jsx';
import FoodBankSelection from './FoodBankSelection.jsx';
import SearchResultsWithSelection from './SearchResultsWithSelection.jsx';
import Favorites from './Favorites.jsx';
import FilterPanel from './FilterPanel.jsx';
import MapView from './MapView.jsx';
import WaitTimeStats from './WaitTimeStats.jsx';
import { filterFoodBanksByZip, getAllFoodBanks } from '../data/foodBanksData';
import authService from '../services/authService';
import notificationService from '../services/notificationService.js';
import favoritesService from '../services/favoritesService.js';
import foodBankService from '../services/foodBankService.js';

const Dashboard = ({ user, onSignOut }) => {
  const [filteredFoodBanks, setFilteredFoodBanks] = useState([]);
  const [allFoodBanks, setAllFoodBanks] = useState([]);
  const [zipCode, setZipCode] = useState(user?.zipCode || '11226'); // Use user's zip code from registration or default to Brooklyn
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('search'); // 'search', 'map', 'schedule', 'selection', 'favorites'
  const [notificationStatus, setNotificationStatus] = useState(null);
  const [favorites, setFavorites] = useState(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({});

  useEffect(() => {
    const fetchFoodBanks = async () => {
      setIsLoading(true);
      setError('');
      
      try {
        let foodBanks;
        if (zipCode) {
          foodBanks = await filterFoodBanksByZip(zipCode);
        } else {
          foodBanks = await getAllFoodBanks();
        }
        setAllFoodBanks(foodBanks);
        
        // Apply current filters to the results
        const filtered = foodBankService.filterFoodBanks(foodBanks, appliedFilters);
        setFilteredFoodBanks(filtered);
      } catch (err) {
        console.error('Error fetching food banks:', err);
        setError('Failed to load food banks. Please try again.');
        setFilteredFoodBanks([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFoodBanks();
  }, [zipCode, appliedFilters]);

  useEffect(() => {
    // Check notification status
    const status = notificationService.getStatus();
    setNotificationStatus(status);
    
    // Load user favorites
    if (user?.email) {
      const userFavorites = favoritesService.getFavorites(user.email);
      setFavorites(userFavorites);
    }
  }, [user]);

  const handleSignOut = async () => {
    try {
      await authService.signOut();
      onSignOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const handleZipCodeChange = (e) => {
    setZipCode(e.target.value);
  };

  const handleRefresh = () => {
    setZipCode(zipCode); // Trigger useEffect to refetch data
  };

  const handleFiltersChange = useCallback((filters) => {
    setAppliedFilters(filters);
    
    // Apply filters to current food banks
    const filtered = foodBankService.filterFoodBanks(allFoodBanks, filters);
    setFilteredFoodBanks(filtered);
  }, [allFoodBanks]);

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleFavoriteToggle = async (foodBankId) => {
    try {
      const newFavorites = await favoritesService.toggleFavorite(user?.email, foodBankId);
      setFavorites(new Set(newFavorites));
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Enhanced Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-gray-100 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-500 to-green-500 p-3 rounded-full">
                <span className="text-white text-2xl">🍽️</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Food Bank Finder
                </h1>
                <p className="text-gray-600 text-lg">Welcome back, <span className="font-medium text-blue-600">{user?.email}</span></p>
                {notificationStatus && (
                  <div className="flex items-center mt-2">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      notificationStatus.supported && notificationStatus.permission === 'granted' 
                        ? 'bg-green-400' 
                        : 'bg-yellow-400'
                    }`}></div>
                    <p className="text-sm text-gray-500">
                      Notifications: {notificationStatus.supported ? 
                        (notificationStatus.permission === 'granted' ? 'Enabled' : 'Permission needed') : 
                        'Not supported'
                      }
                    </p>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 font-medium"
            >
              Sign Out
            </button>
          </div>
          
          {/* Enhanced Tab Navigation */}
          <div className="flex flex-wrap gap-2 bg-gray-50 p-2 rounded-lg">
            <button
              onClick={() => setActiveTab('search')}
              className={`px-6 py-3 font-medium text-sm rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'search'
                  ? 'bg-blue-500 text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 shadow-sm hover:shadow-md'
              }`}
            >
              <span className="text-lg">🔍</span>
              <span>Search Food Banks</span>
            </button>
            <button
              onClick={() => setActiveTab('map')}
              className={`px-6 py-3 font-medium text-sm rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'map'
                  ? 'bg-green-500 text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 shadow-sm hover:shadow-md'
              }`}
            >
              <span className="text-lg">🗺️</span>
              <span>Map View</span>
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`px-6 py-3 font-medium text-sm rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'schedule'
                  ? 'bg-purple-500 text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600 shadow-sm hover:shadow-md'
              }`}
            >
              <span className="text-lg">📅</span>
              <span>Mobile Pantries</span>
            </button>
            <button
               onClick={() => setActiveTab('selection')}
               className={`px-6 py-3 font-medium text-sm rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                 activeTab === 'selection'
                   ? 'bg-yellow-500 text-white shadow-md transform scale-105'
                   : 'bg-white text-gray-600 hover:bg-yellow-50 hover:text-yellow-600 shadow-sm hover:shadow-md'
               }`}
             >
               <span className="text-lg">⭐</span>
               <span>My Selections</span>
             </button>
             <button
               onClick={() => setActiveTab('favorites')}
               className={`px-6 py-3 font-medium text-sm rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                 activeTab === 'favorites'
                   ? 'bg-red-500 text-white shadow-md transform scale-105'
                   : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-600 shadow-sm hover:shadow-md'
               }`}
             >
               <span className="text-lg">❤️</span>
               <span>Favorites</span>
               {favorites.size > 0 && (
                 <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full ml-1">
                   {favorites.size}
                 </span>
               )}
             </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'search' && (
          <>
            {/* Wait Time Statistics */}
            <WaitTimeStats className="mb-6" />

            {/* Enhanced Search Controls */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <span className="text-blue-600 text-xl">📍</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Find Food Banks Near You</h2>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 items-end">
                <div className="flex-1">
                  <label htmlFor="zipCode" className="block text-sm font-semibold text-gray-700 mb-3">
                    Enter Your ZIP Code
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="zipCode"
                      value={zipCode}
                      onChange={handleZipCodeChange}
                      placeholder="e.g., 10001"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg"
                      maxLength="5"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                      <span className="text-gray-400 text-lg">📮</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleRefresh}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:-translate-y-0.5 font-medium flex items-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>Searching...</span>
                    </>
                  ) : (
                    <>
                      <span>🔄</span>
                      <span>Search</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Filter Panel */}
            <FilterPanel
              foodBanks={allFoodBanks}
              onFiltersChange={handleFiltersChange}
              isVisible={showFilters}
              onToggle={toggleFilters}
            />

            {/* Results */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {zipCode ? `Food Banks in ${zipCode}` : 'All Food Banks'}
                </h2>
                {!isLoading && filteredFoodBanks.length > 0 && (
                  <span className="text-sm text-gray-600">
                    {filteredFoodBanks.length} location(s) found
                  </span>
                )}
              </div>
              
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
                  <p className="text-red-700">{error}</p>
                  <button
                    onClick={handleRefresh}
                    className="mt-2 text-red-600 hover:text-red-800 underline"
                  >
                    Try again
                  </button>
                </div>
              )}
              
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  <p className="text-gray-600 mt-2">Loading food banks...</p>
                </div>
              ) : filteredFoodBanks.length > 0 ? (
                <SearchResultsWithSelection foodBanks={filteredFoodBanks} user={user} />
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-2">
                    {zipCode ? `No food banks found in ${zipCode}.` : 'No food banks available.'}
                  </p>
                  <p className="text-sm text-gray-500">
                    Try searching with a different ZIP code or check back later.
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'map' && (
           <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
             <div className="flex items-center mb-6">
               <div className="bg-green-100 p-2 rounded-lg mr-3">
                 <span className="text-green-600 text-xl">🗺️</span>
               </div>
               <h2 className="text-xl font-semibold text-gray-800">Interactive Map View</h2>
             </div>
             <div className="h-[500px] rounded-lg overflow-hidden">
               <MapView 
                 foodBanks={filteredFoodBanks} 
                 user={user} 
                 favorites={favorites}
                 onFavoriteToggle={handleFavoriteToggle}
               />
             </div>
           </div>
         )}

        {activeTab === 'schedule' && (
          <MobilePantrySchedule user={user} />
        )}

        {activeTab === 'selection' && (
          <FoodBankSelection foodBanks={filteredFoodBanks} user={user} />
        )}

        {activeTab === 'favorites' && (
          <Favorites user={user} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;