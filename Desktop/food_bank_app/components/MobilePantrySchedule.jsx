import React, { useState, useEffect } from 'react';
import foodBankService from '../services/foodBankService.js';

const MobilePantrySchedule = () => {
  const [mobilePantries, setMobilePantries] = useState([]);
  const [popupEvents, setPopupEvents] = useState([]);
  const [activeTab, setActiveTab] = useState('mobile');
  const [isLoading, setIsLoading] = useState(true);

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
  }, []);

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
          🚚 Mobile Pantries
        </button>
        <button
          onClick={() => setActiveTab('popup')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ml-4 ${
            activeTab === 'popup'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          📅 Popup Events
        </button>
      </div>

      {/* Mobile Pantries Tab */}
      {activeTab === 'mobile' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Mobile Pantry Schedules</h2>
            <span className="text-sm text-gray-600">{mobilePantries.length} mobile pantries</span>
          </div>
          
          <div className="space-y-6">
            {mobilePantries.map((pantry) => (
              <div key={pantry.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">{pantry.name}</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                    {pantry.type}
                  </span>
                </div>
                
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
          
          <div className="space-y-4">
            {popupEvents
              .filter(event => isUpcoming(event.date))
              .map((event) => (
                <div key={event.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-800">{event.name}</h3>
                    <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2 py-1 rounded-full">
                      {event.type}
                    </span>
                  </div>
                  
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