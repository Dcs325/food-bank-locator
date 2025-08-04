import React from 'react';
import WaitTimeDisplay from './WaitTimeDisplay.jsx';
import foodBankService from '../services/foodBankService.js';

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
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1">
      {/* Header with Name, Distance, and Favorite Button */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 leading-tight mb-2">
            {foodBank.name}
          </h3>
          <div className="flex items-center space-x-2">
            {foodBank.type && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                foodBank.type === 'Food Bank' ? 'bg-green-100 text-green-800' :
                foodBank.type === 'Food Pantry' ? 'bg-blue-100 text-blue-800' :
                'bg-orange-100 text-orange-800'
              }`}>
                {foodBank.type}
              </span>
            )}
            {foodBank.distance && (
              <span className="text-sm text-blue-600 font-bold bg-gradient-to-r from-blue-50 to-blue-100 px-3 py-1 rounded-full border border-blue-200">
                📍 {foodBank.distance} mi
              </span>
            )}
          </div>
        </div>
        
        {showFavoriteButton && (
          <button
            onClick={handleFavoriteClick}
            className={`p-3 rounded-full transition-all duration-200 hover:scale-110 shadow-md ${
              isFavorite
                ? 'text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 border-2 border-red-200'
                : 'text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 border-2 border-gray-200 hover:border-red-200'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <span className="text-xl">{isFavorite ? '❤️' : '🤍'}</span>
          </button>
        )}
      </div>
      
      {/* Wait Time Display */}
       <WaitTimeDisplay 
         foodBankId={foodBank.id} 
         compact={false} 
         showReportButton={true} 
       />
 
       {/* Enhanced Contact Information */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-3">
        <div className="flex items-start space-x-3">
          <span className="text-blue-500 text-lg mt-0.5">📍</span>
          <div>
            <p className="text-gray-700 font-medium text-sm">Address</p>
            <p className="text-gray-600 text-sm">{foodBank.address}</p>
            <p className="text-gray-500 text-xs">{foodBank.borough}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-green-500 text-lg">🕒</span>
          <div>
            <p className="text-gray-700 font-medium text-sm">Hours</p>
            <p className="text-gray-600 text-sm">{foodBank.hours}</p>
          </div>
        </div>
        
        {foodBank.phone && foodBank.phone !== 'N/A' && (
          <div className="flex items-center space-x-3">
            <span className="text-purple-500 text-lg">📞</span>
            <div>
              <p className="text-gray-700 font-medium text-sm">Phone</p>
              <button 
                onClick={handleCall}
                className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors duration-200 hover:underline"
              >
                {foodBank.phone}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Additional Information */}
      <div className="space-y-4">
        {/* Enhanced Services */}
        {foodBank.services && foodBank.services.length > 0 && (
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <div className="flex items-center mb-3">
              <span className="text-blue-600 text-lg mr-2">🛠️</span>
              <h4 className="text-sm font-semibold text-blue-800">Available Services</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {foodBank.services.slice(0, 3).map((service, index) => (
                <span key={index} className="bg-blue-200 text-blue-900 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm">
                  {service}
                </span>
              ))}
              {foodBank.services.length > 3 && (
                <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  +{foodBank.services.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Enhanced Languages */}
        {foodBank.languages && foodBank.languages.length > 0 && (
          <div className="bg-green-50 rounded-lg p-4 mb-4">
            <div className="flex items-center mb-3">
              <span className="text-green-600 text-lg mr-2">🌍</span>
              <h4 className="text-sm font-semibold text-green-800">Languages Spoken</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {foodBank.languages.slice(0, 3).map((language, index) => (
                <span key={index} className="bg-green-200 text-green-900 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm">
                  {language}
                </span>
              ))}
              {foodBank.languages.length > 3 && (
                <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  +{foodBank.languages.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Enhanced Accessibility Info */}
        {foodBank.accessibility && (
          <div className="bg-purple-50 rounded-lg p-4 mb-4">
            <div className="flex items-center mb-3">
              <span className="text-purple-600 text-lg mr-2">♿</span>
              <h4 className="text-sm font-semibold text-purple-800">Accessibility Features</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {foodBank.accessibility.wheelchairAccessible && (
                <span className="bg-purple-200 text-purple-900 text-xs px-3 py-1.5 rounded-full flex items-center gap-1 font-medium shadow-sm">
                  ♿ Wheelchair Accessible
                </span>
              )}
              {foodBank.accessibility.parking && (
                <span className="bg-yellow-200 text-yellow-900 text-xs px-3 py-1.5 rounded-full flex items-center gap-1 font-medium shadow-sm">
                  🅿️ Parking Available
                </span>
              )}
              {foodBank.accessibility.publicTransit && (
                <span className="bg-indigo-200 text-indigo-900 text-xs px-3 py-1.5 rounded-full flex items-center gap-1 font-medium shadow-sm">
                  🚇 Public Transit
                </span>
              )}
            </div>
          </div>
        )}

         {/* Enhanced Operating Status */}
          {foodBank.operatingHours && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center mb-3">
                <span className="text-gray-600 text-lg mr-2">⏰</span>
                <h4 className="text-sm font-semibold text-gray-800">Current Status</h4>
              </div>
              <div className="flex gap-2">
                {foodBankService.isCurrentlyOpen && foodBankService.isCurrentlyOpen(foodBank) && (
                  <span className="bg-green-200 text-green-900 text-xs px-3 py-1.5 rounded-full flex items-center gap-1 font-medium shadow-sm animate-pulse">
                    🟢 Open Now
                  </span>
                )}
                {foodBankService.isOpenToday && foodBankService.isOpenToday(foodBank) && (
                  <span className="bg-blue-200 text-blue-900 text-xs px-3 py-1.5 rounded-full flex items-center gap-1 font-medium shadow-sm">
                    📅 Open Today
                  </span>
                )}
              </div>
            </div>
          )}
       </div>
      
       {/* Enhanced Action Section */}
       <div className="flex justify-between items-center pt-4 border-t-2 border-gray-100">
         <div className="flex items-center space-x-2">
           <span className="text-sm text-blue-600 font-bold bg-gradient-to-r from-blue-50 to-blue-100 px-3 py-2 rounded-lg border border-blue-200">
             📮 ZIP: {foodBank.zip}
           </span>
         </div>
         <button 
           onClick={handleGetDirections}
           className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2.5 text-sm rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 font-medium flex items-center space-x-2"
         >
           <span>🗺️</span>
           <span>Get Directions</span>
         </button>
       </div>
    </div>
  );
};

export default FoodBankCard;