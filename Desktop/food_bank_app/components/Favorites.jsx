import React, { useState, useEffect } from 'react';
import FoodBankCard from './FoodBankCard.jsx';
import favoritesService from '../services/favoritesService.js';
import { getAllFoodBanks } from '../data/foodBanksData';

const Favorites = ({ user }) => {
  const [favorites, setFavorites] = useState(new Set());
  const [favoriteFoodBanks, setFavoriteFoodBanks] = useState([]);
  const [allFoodBanks, setAllFoodBanks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError('');
      
      try {
        // Load all food banks
        const foodBanks = await getAllFoodBanks();
        setAllFoodBanks(foodBanks);
        
        // Load user's favorites
        const userFavorites = favoritesService.getFavorites(user?.email);
        setFavorites(userFavorites);
        
        // Filter favorite food banks
        const favoriteBanks = favoritesService.getFavoriteFoodBanks(user?.email, foodBanks);
        setFavoriteFoodBanks(favoriteBanks);
      } catch (err) {
        console.error('Error loading favorites:', err);
        setError('Failed to load favorites. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.email) {
      loadData();
    }
  }, [user]);

  const handleFavoriteToggle = (foodBankId) => {
    const newIsFavorite = favoritesService.toggleFavorite(user?.email, foodBankId);
    
    // Update local state
    const newFavorites = new Set(favorites);
    if (newIsFavorite) {
      newFavorites.add(foodBankId);
    } else {
      newFavorites.delete(foodBankId);
    }
    setFavorites(newFavorites);
    
    // Update favorite food banks list
    const updatedFavoriteBanks = favoritesService.getFavoriteFoodBanks(user?.email, allFoodBanks);
    setFavoriteFoodBanks(updatedFavoriteBanks);
    
    favoritesService.updateTimestamp(user?.email);
  };

  const clearAllFavorites = () => {
    if (window.confirm('Are you sure you want to remove all favorites?')) {
      favoritesService.clearFavorites(user?.email);
      setFavorites(new Set());
      setFavoriteFoodBanks([]);
    }
  };

  const exportFavorites = () => {
    const exportData = {
      ...favoritesService.exportFavorites(user?.email),
      favoriteFoodBanks: favoriteFoodBanks.map(fb => ({
        id: fb.id,
        name: fb.name,
        address: fb.address,
        borough: fb.borough,
        phone: fb.phone,
        hours: fb.hours,
        type: fb.type
      }))
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `my-favorite-food-banks-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
        <p className="text-gray-600 mt-2">Loading favorites...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            ❤️ My Favorite Food Banks
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Food banks you've marked as favorites for quick access
          </p>
        </div>
        
        {favoriteFoodBanks.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={exportFavorites}
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm font-medium"
            >
              📥 Export
            </button>
            <button
              onClick={clearAllFavorites}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm font-medium"
            >
              🗑️ Clear All
            </button>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Favorites Count */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Favorite Food Banks
        </h3>
        <span className="text-sm text-gray-600">
          {favoriteFoodBanks.length} favorite{favoriteFoodBanks.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Favorites Grid */}
      {favoriteFoodBanks.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favoriteFoodBanks.map((foodBank) => (
            <div key={foodBank.id} className="relative">
              <FoodBankCard 
                foodBank={foodBank} 
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={true}
                showFavoriteButton={true}
              />
              
              {/* Favorite Badge */}
              <div className="absolute top-2 left-2">
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                  ❤️ Favorite
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💔</div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">No Favorites Yet</h3>
          <p className="text-gray-600 mb-4">
            You haven't added any food banks to your favorites. Use the heart icon on any food bank card to add it to your favorites.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md mx-auto">
            <p className="text-sm text-red-700">
              💡 <strong>Tip:</strong> Favorites are different from selections - use favorites for food banks you love and want quick access to!
            </p>
          </div>
        </div>
      )}

      {/* Info Section */}
      {favoriteFoodBanks.length > 0 && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700 font-medium">
                ❤️ You have {favoriteFoodBanks.length} favorite food bank{favoriteFoodBanks.length !== 1 ? 's' : ''}
              </p>
              <p className="text-xs text-red-600 mt-1">
                Favorites are saved separately from your selections and provide quick access to food banks you love.
              </p>
            </div>
            <div className="text-2xl">
              ❤️
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Favorites;