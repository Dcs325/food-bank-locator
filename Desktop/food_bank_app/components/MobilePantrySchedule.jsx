import React, { useState, useEffect } from 'react';
import foodBankService from '../services/foodBankService.js';

const MobilePantrySchedule = ({ user }) => {
  const [mobilePantries, setMobilePantries] = useState([]);
  const [popupEvents, setPopupEvents] = useState([]);
  const [activeTab, setActiveTab] = useState('mobile');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPantries, setSelectedPantries] = useState(new Set());
  const [selectedEvents, setSelectedEvents] = useState(new Set());
  const [showSelectionBanner, setShowSelectionBanner] = useState(false);

  useEffect(() => {
    const fetchSchedules = async () => {
      setIsLoading(true);
      try {
        const pantries = foodBankService.getMobilePantrySchedule();
        const events = foodBankService.getPopupEvents();
        setMobilePantries(pantries);
        setPopupEvents(events);
      } catch (error) {
        console.error('Error fetching schedules:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSchedules();
    
    // Load saved selections
    const savedPantries = localStorage.getItem(`selectedPantries_${user?.email}`);
    const savedEvents = localStorage.getItem(`selectedEvents_${user?.email}`);
    if (savedPantries) {
      setSelectedPantries(new Set(JSON.parse(savedPantries)));
    }
    if (savedEvents) {
      setSelectedEvents(new Set(JSON.parse(savedEvents)));
    }
  }, [user]);

  const handleCall = (phone) => {
    if (phone && phone !== 'N/A') {
      window.location.href = `tel:${phone}`;
    }
  };

  const getCurrentDay = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  };

  const isToday = (day) => {
    return day === getCurrentDay();
  };

  const isUpcoming = (dateString) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return eventDate >= today;
  };

  const handlePantrySelection = (pantryId) => {
    const newSelected = new Set(selectedPantries);
    if (newSelected.has(pantryId)) {
      newSelected.delete(pantryId);
    } else {
      newSelected.add(pantryId);
      setShowSelectionBanner(true);
      setTimeout(() => setShowSelectionBanner(false), 3000);
    }
    setSelectedPantries(newSelected);
    localStorage.setItem(`selectedPantries_${user?.email}`, JSON.stringify([...newSelected]));
  };

  const handleEventSelection = (eventId) => {
    const newSelected = new Set(selectedEvents);
    if (newSelected.has(eventId)) {
      newSelected.delete(eventId);
    } else {
      newSelected.add(eventId);
      setShowSelectionBanner(true);
      setTimeout(() => setShowSelectionBanner(false), 3000);
    }
    setSelectedEvents(newSelected);
    localStorage.setItem(`selectedEvents_${user?.email}`, JSON.stringify([...newSelected]));
  };

  const selectAllPantries = () => {
    const allIds = new Set(mobilePantries.map(p => p.id));
    setSelectedPantries(allIds);
    localStorage.setItem(`selectedPantries_${user?.email}`, JSON.stringify([...allIds]));
  };

  const clearAllPantries = () => {
    setSelectedPantries(new Set());
    localStorage.setItem(`selectedPantries_${user?.email}`, JSON.stringify([]));
  };

  const selectAllEvents = () => {
    const upcomingEvents = popupEvents.filter(event => isUpcoming(event.date));
    const allIds = new Set(upcomingEvents.map(e => e.id));
    setSelectedEvents(allIds);
    localStorage.setItem(`selectedEvents_${user?.email}`, JSON.stringify([...allIds]));
  };

  const clearAllEvents = () => {
    setSelectedEvents(new Set());
    localStorage.setItem(`selectedEvents_${user?.email}`, JSON.stringify([]));
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <p className="text-gray-600 mt-2">Loading schedules...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Selection Banner */}
      {showSelectionBanner && (
        <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-4 animate-pulse">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700">
                Item added to your selections! Check the "My Selections" tab to manage your saved items.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('mobile')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'mobile'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          🚚 Mobile Pantries ({selectedPantries.size} selected)
        </button>
        <button
          onClick={() => setActiveTab('popup')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ml-4 ${
            activeTab === 'popup'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          📅 Popup Events ({selectedEvents.size} selected)
        </button>
      </div>

      {/* Mobile Pantries Tab */}
      {activeTab === 'mobile' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Mobile Pantry Schedules</h2>
            <span className="text-sm text-gray-600">{mobilePantries.length} mobile pantries</span>
          </div>
          
          {/* Selection Controls */}
          <div className="flex justify-between items-center mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">
                {selectedPantries.size} of {mobilePantries.length} selected
              </span>
              {selectedPantries.size > 0 && (
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                  ⭐ {selectedPantries.size} in My Selections
                </span>
              )}
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={selectAllPantries}
                className="px-3 py-1 bg-blue-500 text-white text-sm rounded-md hover:bg-blue-600 transition-colors"
              >
                Select All
              </button>
              <button
                onClick={clearAllPantries}
                className="px-3 py-1 bg-gray-500 text-white text-sm rounded-md hover:bg-gray-600 transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>
          
          <div className="space-y-6">
            {mobilePantries.map((pantry) => (
              <div key={pantry.id} className={`border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 relative ${
                selectedPantries.has(pantry.id)
                  ? 'ring-2 ring-blue-500 bg-blue-50 transform scale-[1.02]'
                  : 'hover:shadow-lg'
              }`}>
                {/* Checkbox */}
                <div className="absolute top-4 left-4">
                  <input
                    type="checkbox"
                    checked={selectedPantries.has(pantry.id)}
                    onChange={() => handlePantrySelection(pantry.id)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                  />
                </div>
                
                <div className="flex justify-between items-start mb-3 ml-8">
                  <h3 className="text-lg font-semibold text-gray-800">{pantry.name}</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                    {pantry.type}
                  </span>
                </div>
                
                {/* Selected Badge */}
                {selectedPantries.has(pantry.id) && (
                  <div className="absolute bottom-2 right-2">
                    <span className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg">
                      ✓ Selected
                    </span>
                  </div>
                )}
                
                <div className="mb-4">
                  <h4 className="font-medium text-gray-700 mb-2">📅 Weekly Schedule:</h4>
                  <div className="space-y-2">
                    {pantry.schedule.map((slot, index) => (
                      <div 
                        key={index} 
                        className={`p-3 rounded-md border ${
                          isToday(slot.day) 
                            ? 'bg-blue-50 border-blue-200 border-2' 
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className={`font-medium ${
                              isToday(slot.day) ? 'text-blue-800' : 'text-gray-800'
                            }`}>
                              {slot.day} {isToday(slot.day) && '(Today)'}
                            </span>
                            <p className="text-sm text-gray-600">{slot.time}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-800">{slot.location}</p>
                            <p className="text-sm text-gray-600">{slot.address}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">📞 Phone:</span>
                      <button 
                        onClick={() => handleCall(pantry.phone)}
                        className="text-blue-600 hover:text-blue-800 underline ml-1"
                      >
                        {pantry.phone}
                      </button>
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      <span className="font-medium">ℹ️ Requirements:</span> {pantry.requirements}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Popup Events Tab */}
      {activeTab === 'popup' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Upcoming Popup Events</h2>
            <span className="text-sm text-gray-600">
              {popupEvents.filter(event => isUpcoming(event.date)).length} upcoming events
            </span>
          </div>
          
          {/* Selection Controls */}
          <div className="flex justify-between items-center mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">
                {selectedEvents.size} of {popupEvents.filter(event => isUpcoming(event.date)).length} selected
              </span>
              {selectedEvents.size > 0 && (
                <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2 py-1 rounded-full">
                  ⭐ {selectedEvents.size} in My Selections
                </span>
              )}
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={selectAllEvents}
                className="px-3 py-1 bg-orange-500 text-white text-sm rounded-md hover:bg-orange-600 transition-colors"
              >
                Select All
              </button>
              <button
                onClick={clearAllEvents}
                className="px-3 py-1 bg-gray-500 text-white text-sm rounded-md hover:bg-gray-600 transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {popupEvents
              .filter(event => isUpcoming(event.date))
              .map((event) => (
                <div key={event.id} className={`border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 relative ${
                  selectedEvents.has(event.id)
                    ? 'ring-2 ring-orange-500 bg-orange-50 transform scale-[1.02]'
                    : 'hover:shadow-lg'
                }`}>
                  {/* Checkbox */}
                  <div className="absolute top-4 left-4">
                    <input
                      type="checkbox"
                      checked={selectedEvents.has(event.id)}
                      onChange={() => handleEventSelection(event.id)}
                      className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 focus:ring-2"
                    />
                  </div>
                  
                  <div className="flex justify-between items-start mb-3 ml-8">
                    <h3 className="text-lg font-semibold text-gray-800">{event.name}</h3>
                    <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2 py-1 rounded-full">
                      {event.type}
                    </span>
                  </div>
                  
                  {/* Selected Badge */}
                  {selectedEvents.has(event.id) && (
                    <div className="absolute bottom-2 right-2">
                      <span className="bg-orange-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg">
                        ✓ Selected
                      </span>
                    </div>
                  )}
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">📅 Date:</span> {event.date}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">🕒 Time:</span> {event.time}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">📍 Location:</span> {event.location}
                      </p>
                      <p className="text-sm text-gray-600">{event.address}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{event.description}</p>
                  
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                    <div>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">📞 Contact:</span>
                        <button 
                          onClick={() => handleCall(event.phone)}
                          className="text-blue-600 hover:text-blue-800 underline ml-1"
                        >
                          {event.phone}
                        </button>
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">ℹ️ Requirements:</span> {event.requirements}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            }
            
            {popupEvents.filter(event => isUpcoming(event.date)).length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600">No upcoming popup events scheduled.</p>
                <p className="text-sm text-gray-500 mt-1">Check back later for new events!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MobilePantrySchedule;