import React, { useState, useEffect } from 'react';
import foodBankService from '../services/foodBankService.js';

const FilterPanel = ({ foodBanks, onFiltersChange, isVisible, onToggle }) => {
  const [filters, setFilters] = useState({
    services: [],
    accessibility: {
      wheelchairAccessible: undefined,
      parking: undefined,
      publicTransit: undefined
    },
    languages: [],
    operatingHours: '',
    type: []
  });
  
  const [filterOptions, setFilterOptions] = useState({
    services: [],
    languages: [],
    types: []
  });
  
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  useEffect(() => {
    if (foodBanks && foodBanks.length > 0) {
      const options = foodBankService.getFilterOptions(foodBanks);
      setFilterOptions(options);
    }
  }, [foodBanks]);

  useEffect(() => {
    // Count active filters
    let count = 0;
    if (filters.services.length > 0) count++;
    if (filters.languages.length > 0) count++;
    if (filters.type.length > 0) count++;
    if (filters.operatingHours) count++;
    if (filters.accessibility.wheelchairAccessible !== undefined) count++;
    if (filters.accessibility.parking !== undefined) count++;
    if (filters.accessibility.publicTransit !== undefined) count++;
    
    setActiveFiltersCount(count);
    
    // Apply filters
    if (onFiltersChange) {
      onFiltersChange(filters);
    }
  }, [filters]);

  const handleServiceChange = (service) => {
    setFilters(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleLanguageChange = (language) => {
    setFilters(prev => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter(l => l !== language)
        : [...prev.languages, language]
    }));
  };

  const handleTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      type: prev.type.includes(type)
        ? prev.type.filter(t => t !== type)
        : [...prev.type, type]
    }));
  };

  const handleAccessibilityChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      accessibility: {
        ...prev.accessibility,
        [key]: value === prev.accessibility[key] ? undefined : value
      }
    }));
  };

  const handleOperatingHoursChange = (value) => {
    setFilters(prev => ({
      ...prev,
      operatingHours: prev.operatingHours === value ? '' : value
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      services: [],
      accessibility: {
        wheelchairAccessible: undefined,
        parking: undefined,
        publicTransit: undefined
      },
      languages: [],
      operatingHours: '',
      type: []
    });
  };

  if (!isVisible) {
    return (
      <div className="mb-4">
        <button
          onClick={onToggle}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          🔍 Advanced Filters
          {activeFiltersCount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          🔍 Advanced Filters
          {activeFiltersCount > 0 && (
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2 py-1 rounded-full">
              {activeFiltersCount} active
            </span>
          )}
        </h3>
        <div className="flex gap-2">
          {activeFiltersCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="px-3 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition-colors"
            >
              Clear All
            </button>
          )}
          <button
            onClick={onToggle}
            className="px-3 py-1 bg-gray-500 text-white text-sm rounded-md hover:bg-gray-600 transition-colors"
          >
            Hide Filters
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Services Filter */}
        <div>
          <h4 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            🍎 Services Offered
          </h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {filterOptions.services.map(service => (
              <label key={service} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                <input
                  type="checkbox"
                  checked={filters.services.includes(service)}
                  onChange={() => handleServiceChange(service)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{service}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Accessibility Filter */}
        <div>
          <h4 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            ♿ Accessibility
          </h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Wheelchair Accessible</label>
              <div className="flex gap-2">
                <button
                  onClick={() => handleAccessibilityChange('wheelchairAccessible', true)}
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${
                    filters.accessibility.wheelchairAccessible === true
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => handleAccessibilityChange('wheelchairAccessible', false)}
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${
                    filters.accessibility.wheelchairAccessible === false
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Parking Available</label>
              <div className="flex gap-2">
                <button
                  onClick={() => handleAccessibilityChange('parking', true)}
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${
                    filters.accessibility.parking === true
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => handleAccessibilityChange('parking', false)}
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${
                    filters.accessibility.parking === false
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Public Transit</label>
              <div className="flex gap-2">
                <button
                  onClick={() => handleAccessibilityChange('publicTransit', true)}
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${
                    filters.accessibility.publicTransit === true
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => handleAccessibilityChange('publicTransit', false)}
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${
                    filters.accessibility.publicTransit === false
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Languages Filter */}
        <div>
          <h4 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            🗣️ Languages Spoken
          </h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {filterOptions.languages.map(language => (
              <label key={language} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                <input
                  type="checkbox"
                  checked={filters.languages.includes(language)}
                  onChange={() => handleLanguageChange(language)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{language}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Operating Hours Filter */}
        <div>
          <h4 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            🕒 Operating Hours
          </h4>
          <div className="space-y-2">
            <button
              onClick={() => handleOperatingHoursChange('openNow')}
              className={`w-full px-3 py-2 text-sm rounded-md transition-colors text-left ${
                filters.operatingHours === 'openNow'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🟢 Open Now
            </button>
            <button
              onClick={() => handleOperatingHoursChange('openToday')}
              className={`w-full px-3 py-2 text-sm rounded-md transition-colors text-left ${
                filters.operatingHours === 'openToday'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📅 Open Today
            </button>
          </div>
        </div>

        {/* Type Filter */}
        <div>
          <h4 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            🏢 Organization Type
          </h4>
          <div className="space-y-2">
            {filterOptions.types.map(type => (
              <label key={type} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                <input
                  type="checkbox"
                  checked={filters.type.includes(type)}
                  onChange={() => handleTypeChange(type)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Filter Summary */}
        <div className="md:col-span-2 lg:col-span-1">
          <h4 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            📊 Filter Summary
          </h4>
          <div className="bg-gray-50 rounded-md p-3 text-sm">
            {activeFiltersCount === 0 ? (
              <p className="text-gray-600">No filters applied</p>
            ) : (
              <div className="space-y-1">
                <p className="font-medium text-gray-800">
                  {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} active
                </p>
                {filters.services.length > 0 && (
                  <p className="text-gray-600">• {filters.services.length} service{filters.services.length !== 1 ? 's' : ''}</p>
                )}
                {filters.languages.length > 0 && (
                  <p className="text-gray-600">• {filters.languages.length} language{filters.languages.length !== 1 ? 's' : ''}</p>
                )}
                {filters.type.length > 0 && (
                  <p className="text-gray-600">• {filters.type.length} type{filters.type.length !== 1 ? 's' : ''}</p>
                )}
                {filters.operatingHours && (
                  <p className="text-gray-600">• {filters.operatingHours === 'openNow' ? 'Open now' : 'Open today'}</p>
                )}
                {Object.values(filters.accessibility).some(v => v !== undefined) && (
                  <p className="text-gray-600">• Accessibility filters</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;