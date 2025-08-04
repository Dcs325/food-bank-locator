import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import WaitTimeDisplay from './WaitTimeDisplay.jsx';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different food bank types
const createCustomIcon = (type, isFavorite = false) => {
  const color = isFavorite ? '#ef4444' : 
    type === 'Food Bank' ? '#10b981' :
    type === 'Food Pantry' ? '#3b82f6' :
    '#f59e0b';
  
  return L.divIcon({
    html: `
      <div style="
        background-color: ${color};
        width: 25px;
        height: 25px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: white;
        font-weight: bold;
      ">
        ${isFavorite ? '❤️' : type === 'Food Bank' ? '🏪' : type === 'Food Pantry' ? '🥫' : '🍎'}
      </div>
    `,
    className: 'custom-div-icon',
    iconSize: [25, 25],
    iconAnchor: [12, 12]
  });
};

// Map Controller Component to handle programmatic map updates
const MapController = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, zoom);
    }
  }, [map, center, zoom]);
  
  return null;
};

const MapView = ({ foodBanks, userLocation, favorites = new Set(), onFavoriteToggle }) => {
  const [mapCenter, setMapCenter] = useState([40.7128, -74.0060]); // Default to NYC
  const [mapZoom, setMapZoom] = useState(12);
  const [selectedFoodBank, setSelectedFoodBank] = useState(null);
  const [userPosition, setUserPosition] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef();

  // Ensure map is ready for rendering
  useEffect(() => {
    const timer = setTimeout(() => {
      setMapReady(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserPosition([latitude, longitude]);
          if (!userLocation) {
            setMapCenter([latitude, longitude]);
            setMapZoom(13);
          }
        },
        (error) => {
          console.warn('Could not get user location:', error);
        }
      );
    }
  }, [userLocation]);

  // Update map center when userLocation changes
  useEffect(() => {
    if (userLocation) {
      setMapCenter(userLocation);
      setMapZoom(13);
    }
  }, [userLocation]);

  // Center map on food banks if available
  useEffect(() => {
    if (foodBanks.length > 0 && !userLocation && !userPosition) {
      // Calculate bounds to fit all food banks
      const validBanks = foodBanks.filter(bank => bank.latitude && bank.longitude);
      if (validBanks.length > 0) {
        const lats = validBanks.map(bank => bank.latitude);
        const lngs = validBanks.map(bank => bank.longitude);
        const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
        const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
        setMapCenter([centerLat, centerLng]);
      }
    }
  }, [foodBanks, userLocation, userPosition]);

  const handleGetDirections = (foodBank) => {
    const destination = `${foodBank.latitude},${foodBank.longitude}`;
    const origin = userPosition ? `${userPosition[0]},${userPosition[1]}` : '';
    
    // Open Google Maps with directions
    const url = `https://www.google.com/maps/dir/${origin}/${destination}`;
    window.open(url, '_blank');
  };

  const handleCall = (phone) => {
    if (phone && phone !== 'N/A') {
      window.location.href = `tel:${phone}`;
    }
  };

  // Create user location icon
  const userIcon = L.divIcon({
    html: `
      <div style="
        background-color: #3b82f6;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: pulse 2s infinite;
      ">
        <div style="
          background-color: white;
          width: 8px;
          height: 8px;
          border-radius: 50%;
        "></div>
      </div>
      <style>
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
          100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
      </style>
    `,
    className: 'user-location-icon',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  return (
    <div className="h-full w-full relative">
      {/* Map Legend */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 z-[1000]">
        <h4 className="font-semibold text-sm mb-2">Map Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">📍</div>
            <span>Your Location</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">🏪</div>
            <span>Food Bank</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">🥫</div>
            <span>Food Pantry</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">❤️</div>
            <span>Favorite</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      {mapReady ? (
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          style={{ height: '100%', width: '100%' }}
          ref={mapRef}
          key={`${mapCenter[0]}-${mapCenter[1]}`}
        >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapController center={mapCenter} zoom={mapZoom} />
        
        {/* User Location Marker */}
        {userPosition && (
          <Marker position={userPosition} icon={userIcon}>
            <Popup>
              <div className="text-center">
                <strong>Your Location</strong>
              </div>
            </Popup>
          </Marker>
        )}
        
        {/* Food Bank Markers */}
        {foodBanks
          .filter(bank => bank.latitude && bank.longitude)
          .map((bank) => {
            const isFavorite = favorites.has(bank.id);
            return (
              <Marker
                key={bank.id}
                position={[bank.latitude, bank.longitude]}
                icon={createCustomIcon(bank.type, isFavorite)}
                eventHandlers={{
                  click: () => setSelectedFoodBank(bank)
                }}
              >
                <Popup maxWidth={300}>
                  <div className="p-2 min-w-[280px]">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-gray-800 flex-1">{bank.name}</h3>
                      <button
                        onClick={() => onFavoriteToggle && onFavoriteToggle(bank.id)}
                        className={`ml-2 p-1 rounded-full transition-colors ${
                          isFavorite 
                            ? 'text-red-500 hover:text-red-600' 
                            : 'text-gray-400 hover:text-red-500'
                        }`}
                        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        {isFavorite ? '❤️' : '🤍'}
                      </button>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-600">
                        <span className="font-medium">📍 Address:</span> {bank.address}
                      </p>
                      <p className="text-gray-600">
                        <span className="font-medium">🏙️ Borough:</span> {bank.borough}
                      </p>
                      {bank.distance && (
                        <p className="text-gray-600">
                          <span className="font-medium">📏 Distance:</span> 
                          <span className="text-green-600 font-semibold">{bank.distance} miles</span>
                        </p>
                      )}
                      
                      {/* Wait Time Display */}
                      <div className="mb-3">
                        <WaitTimeDisplay 
                          foodBankId={bank.id} 
                          compact={true} 
                          showReportButton={false} 
                        />
                      </div>
                      
                      <p className="text-gray-600">
                        <span className="font-medium">🕒 Hours:</span> {bank.hours}
                      </p>
                      {bank.phone && bank.phone !== 'N/A' && (
                        <p className="text-gray-600">
                          <span className="font-medium">📞 Phone:</span> 
                          <button 
                            onClick={() => handleCall(bank.phone)}
                            className="text-blue-600 hover:text-blue-800 underline ml-1"
                          >
                            {bank.phone}
                          </button>
                        </p>
                      )}
                      
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleGetDirections(bank)}
                          className="bg-blue-500 text-white px-3 py-1 rounded-md text-xs hover:bg-blue-600 transition-colors flex items-center gap-1"
                        >
                          🗺️ Directions
                        </button>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          bank.type === 'Food Bank' ? 'bg-green-100 text-green-800' :
                          bank.type === 'Food Pantry' ? 'bg-blue-100 text-blue-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {bank.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })
        }
      </MapContainer>
      ) : (
        <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
            <p className="text-gray-600">Loading map...</p>
          </div>
        </div>
      )}
      
      {/* Map Controls */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-2 z-[1000]">
        <div className="text-xs text-gray-600 mb-2">
          <strong>{foodBanks.length}</strong> locations shown
        </div>
        {userPosition && (
          <button
            onClick={() => {
              setMapCenter(userPosition);
              setMapZoom(15);
            }}
            className="bg-blue-500 text-white px-3 py-1 rounded-md text-xs hover:bg-blue-600 transition-colors flex items-center gap-1"
          >
            📍 My Location
          </button>
        )}
      </div>
    </div>
  );
};

export default MapView;