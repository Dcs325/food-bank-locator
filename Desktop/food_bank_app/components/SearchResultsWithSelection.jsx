import React, { useState, useEffect } from 'react';
import FoodBankCard from './FoodBankCard.jsx';
import favoritesService from '../services/favoritesService.js';

const SearchResultsWithSelection = ({ foodBanks, user }) => {
  const [selectedFoodBanks, setSelectedFoodBanks] = useState(new Set());
  const [favorites, setFavorites] = useState(new Set());
  const [showSelectionBanner, setShowSelectionBanner] = useState(false);
  const [showFavoriteBanner, setShowFavoriteBanner] = useState(false);

  useEffect(() => {
    // Load saved selections from localStorage
    const savedSelections = localStorage.getItem(`selectedFoodBanks_${user?.email}`);
    if (savedSelections) {
      setSelectedFoodBanks(new Set(JSON.parse(savedSelections)));
    }
    
    // Load user favorites
    if (user?.email) {
      const userFavorites = favoritesService.getFavorites(user.email);
      setFavorites(userFavorites);
    }
  }, [user]);

  const toggleSelection = (foodBankId) => {
    const newSelected = new Set(selectedFoodBanks);
    const wasSelected = newSelected.has(foodBankId);
    
    if (wasSelected) {
      newSelected.delete(foodBankId);
    } else {
      newSelected.add(foodBankId);
      // Show banner when item is added
      setShowSelectionBanner(true);
      setTimeout(() => setShowSelectionBanner(false), 3000);
    }
    
    setSelectedFoodBanks(newSelected);
    
    // Save to localStorage
    localStorage.setItem(
      `selectedFoodBanks_${user?.email}`, 
      JSON.stringify(Array.from(newSelected))
    );
  };

  const selectAll = () => {
    const allIds = new Set(foodBanks.map(fb => fb.id));
    setSelectedFoodBanks(allIds);
    localStorage.setItem(
      `selectedFoodBanks_${user?.email}`, 
      JSON.stringify(Array.from(allIds))
    );
    setShowSelectionBanner(true);
    setTimeout(() => setShowSelectionBanner(false), 3000);
  };

  const clearAll = () => {
    setSelectedFoodBanks(new Set());
    localStorage.setItem(
      `selectedFoodBanks_${user?.email}`, 
      JSON.stringify([])
    );
  };

  const getSelectedCount = () => {
    return foodBanks.filter(fb => selectedFoodBanks.has(fb.id)).length;
  };

  const handleFavoriteToggle = (foodBankId) => {
    const newIsFavorite = favoritesService.toggleFavorite(user?.email, foodBankId);
    
    // Update local state
    const newFavorites = new Set(favorites);
    if (newIsFavorite) {
      newFavorites.add(foodBankId);
      setShowFavoriteBanner(true);
      setTimeout(() => setShowFavoriteBanner(false), 3000);
    } else {
      newFavorites.delete(foodBankId);
    }
    setFavorites(newFavorites);
    
    favoritesService.updateTimestamp(user?.email);
  };

  const getFavoriteCount = () => {
    return foodBanks.filter(fb => favorites.has(fb.id)).length;
  };

  return (
    <div>
      {/* Selection Banner */}
      {showSelectionBanner && (
        <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-4 animate-pulse">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700">
                Food bank added to your selections! Check the "My Selections" tab to manage your saved locations.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Favorite Banner */}
      {showFavoriteBanner && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4 animate-pulse">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-red-600 text-lg">❤️</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Food bank added to your favorites! Check the "Favorites" tab to see all your favorite locations.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Selection Controls */}
      <div className="flex justify-between items-center mb-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">
            {getSelectedCount()} of {foodBanks.length} selected
          </span>
          {getSelectedCount() > 0 && (
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
              ⭐ {getSelectedCount()} in My Selections
            </span>
          )}
          {getFavoriteCount() > 0 && (
            <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
              ❤️ {getFavoriteCount()} favorited
            </span>
          )}
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={selectAll}
            className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
          >
            Select All
          </button>
          {getSelectedCount() > 0 && (
            <button
              onClick={clearAll}
              className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Food Bank Grid with Selection */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {foodBanks.map((foodBank) => (
          <div key={foodBank.id} className="relative">
            {/* Selection Checkbox */}
            <div className="absolute top-2 right-2 z-10">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedFoodBanks.has(foodBank.id)}
                  onChange={() => toggleSelection(foodBank.id)}
                  className="w-5 h-5 text-blue-600 bg-white border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 shadow-lg"
                />
                <span className="sr-only">Select {foodBank.name}</span>
              </label>
            </div>
            
            {/* Food Bank Card */}
            <div className={`transition-all duration-200 ${
              selectedFoodBanks.has(foodBank.id)
                ? 'ring-2 ring-blue-500 bg-blue-50 transform scale-[1.02]'
                : 'hover:shadow-lg hover:transform hover:scale-[1.01]'
            }`}>
              <FoodBankCard 
                foodBank={foodBank} 
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={favorites.has(foodBank.id)}
                showFavoriteButton={true}
              />
            </div>
            
            {/* Status Badges */}
            <div className="absolute bottom-2 left-2 flex flex-col gap-1">
              {selectedFoodBanks.has(foodBank.id) && (
                <span className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg">
                  ✓ Selected
                </span>
              )}
              {favorites.has(foodBank.id) && (
                <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg">
                  ❤️ Favorite
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Info */}
      {getSelectedCount() > 0 && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-medium">
                📌 You have {getSelectedCount()} food bank{getSelectedCount() !== 1 ? 's' : ''} selected
              </p>
              <p className="text-xs text-blue-600 mt-1">
                Visit the "My Selections" tab to manage your saved locations and set up notifications.
              </p>
            </div>
            <div className="text-2xl">
              ⭐
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResultsWithSelection;