class WaitTimeService {
  constructor() {
    this.waitTimes = new Map();
    this.updateInterval = null;
    this.subscribers = new Set();
    this.simulationMode = true; // For demo purposes
    this.initializeWaitTimes();
  }

  // Initialize with sample wait time data
  initializeWaitTimes() {
    const sampleWaitTimes = [
      { id: '1', currentWaitTime: 15, averageWaitTime: 20, lastUpdated: new Date(), peopleInLine: 8, status: 'normal' },
      { id: '2', currentWaitTime: 5, averageWaitTime: 12, lastUpdated: new Date(), peopleInLine: 3, status: 'low' },
      { id: '3', currentWaitTime: 35, averageWaitTime: 25, lastUpdated: new Date(), peopleInLine: 15, status: 'high' },
      { id: '4', currentWaitTime: 0, averageWaitTime: 8, lastUpdated: new Date(), peopleInLine: 0, status: 'none' },
      { id: '5', currentWaitTime: 22, averageWaitTime: 18, lastUpdated: new Date(), peopleInLine: 12, status: 'normal' },
      { id: '6', currentWaitTime: 8, averageWaitTime: 15, lastUpdated: new Date(), peopleInLine: 4, status: 'low' },
      { id: '7', currentWaitTime: 45, averageWaitTime: 30, lastUpdated: new Date(), peopleInLine: 20, status: 'high' },
      { id: '8', currentWaitTime: 12, averageWaitTime: 16, lastUpdated: new Date(), peopleInLine: 6, status: 'normal' },
      { id: '9', currentWaitTime: 28, averageWaitTime: 22, lastUpdated: new Date(), peopleInLine: 14, status: 'normal' },
      { id: '10', currentWaitTime: 3, averageWaitTime: 10, lastUpdated: new Date(), peopleInLine: 2, status: 'low' }
    ];

    sampleWaitTimes.forEach(waitTime => {
      this.waitTimes.set(waitTime.id, waitTime);
    });

    // Start simulation updates
    if (this.simulationMode) {
      this.startSimulation();
    }
  }

  // Get wait time for a specific food bank
  getWaitTime(foodBankId) {
    return this.waitTimes.get(foodBankId) || {
      id: foodBankId,
      currentWaitTime: 0,
      averageWaitTime: 0,
      lastUpdated: new Date(),
      peopleInLine: 0,
      status: 'unknown'
    };
  }

  // Get all wait times
  getAllWaitTimes() {
    return Array.from(this.waitTimes.values());
  }

  // Update wait time for a specific food bank
  updateWaitTime(foodBankId, waitTimeData) {
    const currentData = this.waitTimes.get(foodBankId) || {};
    const updatedData = {
      ...currentData,
      ...waitTimeData,
      id: foodBankId,
      lastUpdated: new Date(),
      status: this.calculateStatus(waitTimeData.currentWaitTime || 0)
    };

    this.waitTimes.set(foodBankId, updatedData);
    this.notifySubscribers(foodBankId, updatedData);
    return updatedData;
  }

  // Calculate wait time status based on current wait time
  calculateStatus(waitTime) {
    if (waitTime === 0) return 'none';
    if (waitTime <= 10) return 'low';
    if (waitTime <= 25) return 'normal';
    return 'high';
  }

  // Get status color for UI
  getStatusColor(status) {
    const colors = {
      'none': { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
      'low': { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
      'normal': { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
      'high': { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
      'unknown': { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' }
    };
    return colors[status] || colors.unknown;
  }

  // Get status text for display
  getStatusText(status) {
    const statusTexts = {
      'none': 'No Wait',
      'low': 'Short Wait',
      'normal': 'Moderate Wait',
      'high': 'Long Wait',
      'unknown': 'Unknown'
    };
    return statusTexts[status] || 'Unknown';
  }

  // Subscribe to wait time updates
  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  // Notify all subscribers of updates
  notifySubscribers(foodBankId, waitTimeData) {
    this.subscribers.forEach(callback => {
      try {
        callback(foodBankId, waitTimeData);
      } catch (error) {
        console.error('Error notifying wait time subscriber:', error);
      }
    });
  }

  // Start simulation for demo purposes
  startSimulation() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }

    this.updateInterval = setInterval(() => {
      this.simulateWaitTimeUpdates();
    }, 30000); // Update every 30 seconds
  }

  // Simulate realistic wait time changes
  simulateWaitTimeUpdates() {
    this.waitTimes.forEach((waitTime, id) => {
      // Simulate realistic wait time fluctuations
      const change = Math.floor(Math.random() * 11) - 5; // -5 to +5 minutes
      const newWaitTime = Math.max(0, waitTime.currentWaitTime + change);
      
      // Simulate people in line changes
      const peopleChange = Math.floor(Math.random() * 5) - 2; // -2 to +2 people
      const newPeopleInLine = Math.max(0, waitTime.peopleInLine + peopleChange);

      this.updateWaitTime(id, {
        currentWaitTime: newWaitTime,
        peopleInLine: newPeopleInLine,
        averageWaitTime: waitTime.averageWaitTime // Keep average stable
      });
    });
  }

  // Stop simulation
  stopSimulation() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  // Report wait time (for users to submit)
  reportWaitTime(foodBankId, reportedWaitTime, userEmail) {
    const currentData = this.getWaitTime(foodBankId);
    
    // Simple averaging with reported time
    const newWaitTime = Math.round((currentData.currentWaitTime + reportedWaitTime) / 2);
    
    this.updateWaitTime(foodBankId, {
      currentWaitTime: newWaitTime,
      lastReportedBy: userEmail,
      lastReportedAt: new Date()
    });

    return this.getWaitTime(foodBankId);
  }

  // Get wait time statistics
  getWaitTimeStats() {
    const allWaitTimes = this.getAllWaitTimes();
    const totalLocations = allWaitTimes.length;
    const locationsWithNoWait = allWaitTimes.filter(wt => wt.status === 'none').length;
    const locationsWithShortWait = allWaitTimes.filter(wt => wt.status === 'low').length;
    const averageWaitTime = allWaitTimes.reduce((sum, wt) => sum + wt.currentWaitTime, 0) / totalLocations;

    return {
      totalLocations,
      locationsWithNoWait,
      locationsWithShortWait,
      averageWaitTime: Math.round(averageWaitTime),
      lastUpdated: new Date()
    };
  }

  // Format wait time for display
  formatWaitTime(minutes) {
    if (minutes === 0) return 'No wait';
    if (minutes === 1) return '1 minute';
    if (minutes < 60) return `${minutes} minutes`;
    
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (remainingMinutes === 0) {
      return hours === 1 ? '1 hour' : `${hours} hours`;
    }
    
    return `${hours}h ${remainingMinutes}m`;
  }

  // Get time since last update
  getTimeSinceUpdate(lastUpdated) {
    const now = new Date();
    const diffMs = now - new Date(lastUpdated);
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes === 1) return '1 minute ago';
    if (diffMinutes < 60) return `${diffMinutes} minutes ago`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours === 1) return '1 hour ago';
    if (diffHours < 24) return `${diffHours} hours ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    return diffDays === 1 ? '1 day ago' : `${diffDays} days ago`;
  }

  // Cleanup
  destroy() {
    this.stopSimulation();
    this.subscribers.clear();
    this.waitTimes.clear();
  }
}

const waitTimeService = new WaitTimeService();
export default waitTimeService;
export { WaitTimeService };