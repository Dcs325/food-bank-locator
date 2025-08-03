import React, { useState, useEffect } from 'react';
import FoodBankCard from './FoodBankCard.jsx';
import MobilePantrySchedule from './MobilePantrySchedule.jsx';
import FoodBankSelection from './FoodBankSelection.jsx';
import SearchResultsWithSelection from './SearchResultsWithSelection.jsx';
import Favorites from './Favorites.jsx';
import { filterFoodBanksByZip, getAllFoodBanks } from '../data/foodBanksData';
import authService from '../services/authService';
import notificationService from '../services/notificationService.js';
import favoritesService from '../services/favoritesService.js';

const Dashboard = ({ user, onSignOut }) => {
  const [filteredFoodBanks, setFilteredFoodBanks] = useState([]);
  const [zipCode, setZipCode] = useState(user?.zipCode || '11226'); // Use user's zip code from registration or default to Brooklyn
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('search'); // 'search', 'schedule', 'selection', 'favorites'
  const [notificationStatus, setNotificationStatus] = useState(null);
  const [favorites, setFavorites] = useState(new Set());

  useEffect(() => {
    const fetchFoodBanks = async () => {
      setIsLoading(true);
      setError('');
      
      try {
        let filtered;
        if (zipCode) {
          filtered = await filterFoodBanksByZip(zipCode);
        } else {
          filtered = await getAllFoodBanks();
        }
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
  }, [zipCode]);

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

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Food Bank Finder</h1>
              <p className="text-gray-600">Welcome, {user?.email}</p>
              {notificationStatus && (
                <p className="text-xs text-gray-500">
                  Notifications: {notificationStatus.supported ? 
                    (notificationStatus.permission === 'granted' ? '✅ Enabled' : '⚠️ Permission needed') : 
                    '❌ Not supported'
                  }
                </p>
              )}
            </div>
            <button
              onClick={handleSignOut}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
            >
              Sign Out
            </button>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('search')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'search'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              🔍 Search Food Banks
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ml-4 ${
                activeTab === 'schedule'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              📅 Mobile Pantries & Events
            </button>
            <button
               onClick={() => setActiveTab('selection')}
               className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ml-4 ${
                 activeTab === 'selection'
                   ? 'border-blue-500 text-blue-600'
                   : 'border-transparent text-gray-500 hover:text-gray-700'
               }`}
             >
               ⭐ My Selections
             </button>
             <button
               onClick={() => setActiveTab('favorites')}
               className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ml-4 ${
                 activeTab === 'favorites'
                   ? 'border-red-500 text-red-600'
                   : 'border-transparent text-gray-500 hover:text-gray-700'
               }`}
             >
               ❤️ Favorites ({favorites.size})
             </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'search' && (
          <>
            {/* Search Controls */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-1">
                  <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Search by ZIP Code
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    value={zipCode}
                    onChange={handleZipCodeChange}
                    placeholder="Enter ZIP code (e.g., 10001)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength="5"
                  />
                </div>
                <button
                  onClick={handleRefresh}
                  disabled={isLoading}
                  className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Searching...' : 'Refresh'}
                </button>
              </div>
            </div>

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

        {activeTab === 'schedule' && (
          <MobilePantrySchedule />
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