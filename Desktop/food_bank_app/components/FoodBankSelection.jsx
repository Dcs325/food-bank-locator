import React, { useState, useEffect } from 'react';
import FoodBankCard from './FoodBankCard.jsx';
import notificationService from '../services/notificationService.js';
import favoritesService from '../services/favoritesService.js';

const FoodBankSelection = ({ foodBanks, user }) => {
  const [selectedFoodBanks, setSelectedFoodBanks] = useState(new Set());
  const [showSelected, setShowSelected] = useState(false);
  const [favorites, setFavorites] = useState(new Set());
  const [notificationPreferences, setNotificationPreferences] = useState({
    mobilePantry: true,
    popupEvents: true,
    newFoodBanks: true,
    emergencyAlerts: true
  });
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    // Load saved selections from localStorage
    const savedSelections = localStorage.getItem(`selectedFoodBanks_${user?.email}`);
    if (savedSelections) {
      setSelectedFoodBanks(new Set(JSON.parse(savedSelections)));
    }

    // Load favorites
    if (user?.email) {
      const userFavorites = favoritesService.getFavorites(user.email);
      setFavorites(userFavorites);
    }

    // Check notification subscription status
    const subscription = notificationService.getSubscription(user?.email);
    if (subscription) {
      setIsSubscribed(true);
      setNotificationPreferences(subscription.preferences);
    }
  }, [user]);

  const toggleSelection = (foodBankId) => {
    const newSelected = new Set(selectedFoodBanks);
    if (newSelected.has(foodBankId)) {
      newSelected.delete(foodBankId);
    } else {
      newSelected.add(foodBankId);
    }
    setSelectedFoodBanks(newSelected);
    
    // Save to localStorage
    localStorage.setItem(
      `selectedFoodBanks_${user?.email}`, 
      JSON.stringify(Array.from(newSelected))
    );
  };

  const clearSelections = () => {
    setSelectedFoodBanks(new Set());
    localStorage.removeItem(`selectedFoodBanks_${user?.email}`);
  };

  const getSelectedFoodBanks = () => {
    return foodBanks.filter(fb => selectedFoodBanks.has(fb.id));
  };

  const handleNotificationToggle = async () => {
    try {
      if (isSubscribed) {
        // Unsubscribe
        notificationService.unsubscribe(user?.email);
        setIsSubscribed(false);
      } else {
        // Subscribe
        await notificationService.subscribe(user?.email, notificationPreferences);
        setIsSubscribed(true);
      }
    } catch (error) {
      console.error('Failed to toggle notifications:', error);
      alert('Failed to update notification settings. Please check your browser permissions.');
    }
  };

  const handlePreferenceChange = (preference, value) => {
    const newPreferences = { ...notificationPreferences, [preference]: value };
    setNotificationPreferences(newPreferences);
    
    if (isSubscribed) {
      notificationService.updatePreferences(user?.email, newPreferences);
    }
  };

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
    
    favoritesService.updateTimestamp(user?.email);
  };

  const exportSelections = () => {
    const selected = getSelectedFoodBanks();
    const exportData = {
      user: user?.email,
      exportDate: new Date().toISOString(),
      selectedFoodBanks: selected.map(fb => ({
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
    link.download = `my-food-banks-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Selection Controls */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">My Food Bank Selections</h2>
          <div className="flex gap-2">
            {selectedFoodBanks.size > 0 && (
              <>
                <button
                  onClick={exportSelections}
                  className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm font-medium"
                >
                  📥 Export
                </button>
                <button
                  onClick={clearSelections}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm font-medium"
                >
                  🗑️ Clear All
                </button>
              </>
            )}
          </div>
        </div>
        
        <div className="text-sm text-gray-600 mb-4">
          <p>Select food banks you want to visit or get updates about. Your selections are saved automatically.</p>
        </div>

        {/* Notification Settings */}
        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-medium text-gray-800">🔔 Notification Settings</h3>
            <button
              onClick={handleNotificationToggle}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isSubscribed
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              {isSubscribed ? 'Unsubscribe' : 'Subscribe to Notifications'}
            </button>
          </div>
          
          {isSubscribed && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={notificationPreferences.mobilePantry}
                  onChange={(e) => handlePreferenceChange('mobilePantry', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Mobile Pantries</span>
              </label>
              
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={notificationPreferences.popupEvents}
                  onChange={(e) => handlePreferenceChange('popupEvents', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Popup Events</span>
              </label>
              
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={notificationPreferences.newFoodBanks}
                  onChange={(e) => handlePreferenceChange('newFoodBanks', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">New Food Banks</span>
              </label>
              
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={notificationPreferences.emergencyAlerts}
                  onChange={(e) => handlePreferenceChange('emergencyAlerts', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Emergency Alerts</span>
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Food Bank Grid */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            My Selected Food Banks
          </h3>
          <span className="text-sm text-gray-600">
            {getSelectedFoodBanks().length} selected
          </span>
        </div>
        
        {getSelectedFoodBanks().length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {getSelectedFoodBanks().map((foodBank) => (
              <div key={foodBank.id} className="relative">
                {/* Selection Checkbox */}
                <div className="absolute top-2 right-2 z-10">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedFoodBanks.has(foodBank.id)}
                      onChange={() => toggleSelection(foodBank.id)}
                      className="w-5 h-5 text-blue-600 bg-white border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <span className="sr-only">Select {foodBank.name}</span>
                  </label>
                </div>
                
                {/* Food Bank Card */}
                <div className={`transition-all duration-200 ${
                  selectedFoodBanks.has(foodBank.id)
                    ? 'ring-2 ring-blue-500 bg-blue-50'
                    : 'hover:shadow-lg'
                }`}>
                  <FoodBankCard 
                    foodBank={foodBank} 
                    onFavoriteToggle={handleFavoriteToggle}
                    isFavorite={favorites.has(foodBank.id)}
                    showFavoriteButton={true}
                  />
                </div>
                
                {/* Selected Badge */}
                {selectedFoodBanks.has(foodBank.id) && (
                  <div className="absolute bottom-2 left-2">
                    <span className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                      ✓ Selected
                    </span>
                  </div>
                )}
                
                {/* Favorite Badge */}
                {favorites.has(foodBank.id) && (
                  <div className="absolute bottom-2 right-2">
                    <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                      ❤️ Favorite
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📍</div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">No Food Banks Selected</h3>
            <p className="text-gray-600 mb-4">
              You haven't selected any food banks yet. Go to the "Search Food Banks" tab to find and select food banks you're interested in.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-sm text-blue-700">
                💡 <strong>Tip:</strong> Use the checkboxes in the search results to add food banks to your selections.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodBankSelection;