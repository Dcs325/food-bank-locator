import React from 'react';

const FoodBankCard = ({ foodBank, onFavoriteToggle, isFavorite = false, showFavoriteButton = true }) => {
  const handleGetDirections = () => {
    if (foodBank.latitude && foodBank.longitude) {
      // Use coordinates for more accurate directions
      const url = `https://www.google.com/maps/dir/?api=1&destination=${foodBank.latitude},${foodBank.longitude}`;
      window.open(url, '_blank');
    } else {
      // Fallback to address search
      const address = encodeURIComponent(`${foodBank.address}, ${foodBank.borough}, NY`);
      const url = `https://www.google.com/maps/search/?api=1&query=${address}`;
      window.open(url, '_blank');
    }
  };

  const handleCall = () => {
    if (foodBank.phone && foodBank.phone !== 'N/A') {
      window.location.href = `tel:${foodBank.phone}`;
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (onFavoriteToggle) {
      onFavoriteToggle(foodBank.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
      {/* Header with Name, Distance, and Favorite Button */}
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800 leading-tight flex-1">
          {foodBank.name}
        </h3>
        <div className="flex items-center gap-2 ml-2 flex-shrink-0">
          {foodBank.distance && (
            <span className="text-sm text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">
              {foodBank.distance} mi
            </span>
          )}
          {showFavoriteButton && (
            <button
              onClick={handleFavoriteClick}
              className={`p-1 rounded-full transition-all duration-200 hover:scale-110 ${
                isFavorite
                  ? 'text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100'
                  : 'text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50'
              }`}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          )}
          {foodBank.type && (
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
              {foodBank.type}
            </span>
          )}
        </div>
      </div>
      
      <div className="space-y-2 mb-4">
        <p className="text-gray-600 text-sm">
          <span className="font-medium">📍 Address:</span> {foodBank.address}
        </p>
        <p className="text-gray-600 text-sm">
          <span className="font-medium">🏙️ Borough:</span> {foodBank.borough}
        </p>
        {foodBank.distance && (
          <p className="text-gray-600 text-sm">
            <span className="font-medium">📏 Distance:</span> 
            <span className="text-green-600 font-semibold">{foodBank.distance} miles</span>
          </p>
        )}
        <p className="text-gray-600 text-sm">
          <span className="font-medium">🕒 Hours:</span> {foodBank.hours}
        </p>
        {foodBank.phone && foodBank.phone !== 'N/A' && (
          <p className="text-gray-600 text-sm">
            <span className="font-medium">📞 Phone:</span> 
            <button 
              onClick={handleCall}
              className="text-blue-600 hover:text-blue-800 underline ml-1"
            >
              {foodBank.phone}
            </button>
          </p>
        )}
      </div>
      
      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <span className="text-sm text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
          ZIP: {foodBank.zip}
        </span>
        <div className="flex gap-2">
          <button 
            onClick={handleGetDirections}
            className="bg-blue-500 text-white px-3 py-1.5 text-sm rounded hover:bg-blue-600 transition-colors"
          >
            Directions
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodBankCard;