import React, { useState, useEffect } from 'react';
import waitTimeService from '../services/waitTimeService.js';

const WaitTimeDisplay = ({ foodBankId, compact = false, showReportButton = true }) => {
  const [waitTimeData, setWaitTimeData] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportedTime, setReportedTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Get initial wait time data
    const data = waitTimeService.getWaitTime(foodBankId);
    setWaitTimeData(data);

    // Subscribe to updates
    const unsubscribe = waitTimeService.subscribe((updatedId, updatedData) => {
      if (updatedId === foodBankId) {
        setWaitTimeData(updatedData);
      }
    });

    return unsubscribe;
  }, [foodBankId]);

  const handleReportWaitTime = async () => {
    if (!reportedTime || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const minutes = parseInt(reportedTime);
      if (isNaN(minutes) || minutes < 0) {
        alert('Please enter a valid wait time in minutes.');
        return;
      }

      waitTimeService.reportWaitTime(foodBankId, minutes, 'user@example.com');
      setShowReportModal(false);
      setReportedTime('');
    } catch (error) {
      console.error('Error reporting wait time:', error);
      alert('Failed to report wait time. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!waitTimeData) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-16"></div>
      </div>
    );
  }

  const statusColors = waitTimeService.getStatusColor(waitTimeData.status);
  const statusText = waitTimeService.getStatusText(waitTimeData.status);
  const formattedWaitTime = waitTimeService.formatWaitTime(waitTimeData.currentWaitTime);
  const timeSinceUpdate = waitTimeService.getTimeSinceUpdate(waitTimeData.lastUpdated);

  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors.bg} ${statusColors.text} ${statusColors.border} border`}>
          ⏱️ {formattedWaitTime}
        </div>
        {waitTimeData.peopleInLine > 0 && (
          <span className="text-xs text-gray-500">
            👥 {waitTimeData.peopleInLine} in line
          </span>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-gray-600 text-lg">⏱️</span>
            <h4 className="text-sm font-semibold text-gray-800">Current Wait Time</h4>
          </div>
          {showReportButton && (
            <button
              onClick={() => setShowReportModal(true)}
              className="text-xs text-blue-600 hover:text-blue-800 underline"
            >
              Report Wait Time
            </button>
          )}
        </div>

        <div className="space-y-3">
          {/* Current Wait Time */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`px-3 py-2 rounded-lg ${statusColors.bg} ${statusColors.text} ${statusColors.border} border`}>
                <div className="text-lg font-bold">{formattedWaitTime}</div>
                <div className="text-xs">{statusText}</div>
              </div>
              {waitTimeData.peopleInLine > 0 && (
                <div className="text-sm text-gray-600">
                  <div className="font-medium">👥 {waitTimeData.peopleInLine}</div>
                  <div className="text-xs">people in line</div>
                </div>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="flex justify-between text-xs text-gray-500">
            <span>Avg: {waitTimeService.formatWaitTime(waitTimeData.averageWaitTime)}</span>
            <span>Updated {timeSinceUpdate}</span>
          </div>

          {/* Wait Time Indicator Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                waitTimeData.status === 'none' ? 'bg-green-500' :
                waitTimeData.status === 'low' ? 'bg-blue-500' :
                waitTimeData.status === 'normal' ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ 
                width: `${Math.min(100, (waitTimeData.currentWaitTime / 60) * 100)}%` 
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Report Wait Time Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Report Wait Time</h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-3">
                Help others by reporting the current wait time at this location.
              </p>
              
              <label htmlFor="waitTime" className="block text-sm font-medium text-gray-700 mb-2">
                Wait time (in minutes)
              </label>
              <input
                type="number"
                id="waitTime"
                value={reportedTime}
                onChange={(e) => setReportedTime(e.target.value)}
                placeholder="e.g., 15"
                min="0"
                max="180"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReportWaitTime}
                disabled={!reportedTime || isSubmitting}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WaitTimeDisplay;