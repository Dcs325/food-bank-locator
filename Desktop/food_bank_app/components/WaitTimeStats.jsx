import React, { useState, useEffect } from 'react';
import waitTimeService from '../services/waitTimeService.js';

const WaitTimeStats = ({ className = '' }) => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get initial stats
    const initialStats = waitTimeService.getWaitTimeStats();
    setStats(initialStats);
    setIsLoading(false);

    // Subscribe to updates and refresh stats
    const unsubscribe = waitTimeService.subscribe(() => {
      const updatedStats = waitTimeService.getWaitTimeStats();
      setStats(updatedStats);
    });

    return unsubscribe;
  }, []);

  if (isLoading || !stats) {
    return (
      <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="text-center">
                <div className="h-8 bg-gray-200 rounded w-12 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const timeSinceUpdate = waitTimeService.getTimeSinceUpdate(stats.lastUpdated);

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <span className="text-blue-600 text-xl">📊</span>
          <h3 className="text-lg font-semibold text-gray-800">Wait Time Overview</h3>
        </div>
        <div className="text-xs text-gray-500">
          Updated {timeSinceUpdate}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Locations */}
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-gray-800 mb-1">
            {stats.totalLocations}
          </div>
          <div className="text-sm text-gray-600">
            Total Locations
          </div>
        </div>

        {/* No Wait Locations */}
        <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="text-2xl font-bold text-green-700 mb-1">
            {stats.locationsWithNoWait}
          </div>
          <div className="text-sm text-green-600">
            No Wait
          </div>
        </div>

        {/* Short Wait Locations */}
        <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-2xl font-bold text-blue-700 mb-1">
            {stats.locationsWithShortWait}
          </div>
          <div className="text-sm text-blue-600">
            Short Wait
          </div>
        </div>

        {/* Average Wait Time */}
        <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <div className="text-2xl font-bold text-yellow-700 mb-1">
            {waitTimeService.formatWaitTime(stats.averageWaitTime)}
          </div>
          <div className="text-sm text-yellow-600">
            Avg Wait
          </div>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-blue-600">💡</span>
          <h4 className="text-sm font-semibold text-blue-800">Quick Insights</h4>
        </div>
        <div className="text-sm text-blue-700">
          {stats.locationsWithNoWait > 0 && (
            <p className="mb-1">
              ✅ {stats.locationsWithNoWait} location{stats.locationsWithNoWait !== 1 ? 's have' : ' has'} no wait time right now!
            </p>
          )}
          {stats.locationsWithShortWait > 0 && (
            <p className="mb-1">
              ⚡ {stats.locationsWithShortWait} location{stats.locationsWithShortWait !== 1 ? 's have' : ' has'} short wait times (≤10 min).
            </p>
          )}
          {stats.averageWaitTime > 30 && (
            <p className="text-orange-700">
              ⚠️ Average wait times are higher than usual today.
            </p>
          )}
          {stats.averageWaitTime <= 10 && (
            <p className="text-green-700">
              🎉 Great news! Wait times are generally low across all locations.
            </p>
          )}
        </div>
      </div>

      {/* Wait Time Distribution */}
      <div className="mt-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Wait Time Distribution</h4>
        <div className="space-y-2">
          {[
            { label: 'No Wait (0 min)', count: stats.locationsWithNoWait, color: 'bg-green-500' },
            { label: 'Short (1-10 min)', count: stats.locationsWithShortWait, color: 'bg-blue-500' },
            { 
              label: 'Moderate (11-25 min)', 
              count: stats.totalLocations - stats.locationsWithNoWait - stats.locationsWithShortWait - 
                     waitTimeService.getAllWaitTimes().filter(wt => wt.status === 'high').length, 
              color: 'bg-yellow-500' 
            },
            { 
              label: 'Long (25+ min)', 
              count: waitTimeService.getAllWaitTimes().filter(wt => wt.status === 'high').length, 
              color: 'bg-red-500' 
            }
          ].map((item, index) => {
            const percentage = stats.totalLocations > 0 ? (item.count / stats.totalLocations) * 100 : 0;
            return (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-24 text-xs text-gray-600">{item.label}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${item.color} transition-all duration-300`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="w-8 text-xs text-gray-600 text-right">{item.count}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WaitTimeStats;