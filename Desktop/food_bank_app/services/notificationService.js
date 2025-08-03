// Notification service for push messaging and alerts
class NotificationService {
  constructor() {
    this.subscribers = new Map(); // Store user subscriptions
    this.notificationQueue = [];
    this.isSupported = 'Notification' in window;
    this.permission = this.isSupported ? Notification.permission : 'denied';
  }

  // Request notification permission
  async requestPermission() {
    if (!this.isSupported) {
      throw new Error('Notifications are not supported in this browser');
    }

    if (this.permission === 'granted') {
      return 'granted';
    }

    const permission = await Notification.requestPermission();
    this.permission = permission;
    return permission;
  }

  // Subscribe user to notifications
  async subscribe(userId, preferences = {}) {
    try {
      await this.requestPermission();
      
      if (this.permission !== 'granted') {
        throw new Error('Notification permission denied');
      }

      const subscription = {
        userId,
        subscribedAt: new Date(),
        preferences: {
          mobilePantry: preferences.mobilePantry ?? true,
          popupEvents: preferences.popupEvents ?? true,
          newFoodBanks: preferences.newFoodBanks ?? true,
          emergencyAlerts: preferences.emergencyAlerts ?? true,
          ...preferences
        }
      };

      this.subscribers.set(userId, subscription);
      console.log(`User ${userId} subscribed to notifications`);
      
      // Send welcome notification
      this.sendNotification({
        title: 'Food Bank Finder Notifications',
        body: 'You\'ll now receive updates about food assistance opportunities!',
        icon: '🍽️'
      });

      return subscription;
    } catch (error) {
      console.error('Failed to subscribe to notifications:', error);
      throw error;
    }
  }

  // Unsubscribe user from notifications
  unsubscribe(userId) {
    if (this.subscribers.has(userId)) {
      this.subscribers.delete(userId);
      console.log(`User ${userId} unsubscribed from notifications`);
      return true;
    }
    return false;
  }

  // Update user notification preferences
  updatePreferences(userId, newPreferences) {
    const subscription = this.subscribers.get(userId);
    if (subscription) {
      subscription.preferences = { ...subscription.preferences, ...newPreferences };
      this.subscribers.set(userId, subscription);
      return subscription;
    }
    return null;
  }

  // Send notification to user
  sendNotification(notification, userId = null) {
    if (!this.isSupported || this.permission !== 'granted') {
      console.warn('Cannot send notification: permission not granted or not supported');
      return false;
    }

    try {
      const notificationOptions = {
        body: notification.body,
        icon: notification.icon || '🍽️',
        badge: '🍽️',
        tag: notification.tag || 'food-bank-update',
        requireInteraction: notification.requireInteraction || false,
        actions: notification.actions || [],
        data: notification.data || {}
      };

      const browserNotification = new Notification(notification.title, notificationOptions);
      
      // Auto-close after 5 seconds unless requireInteraction is true
      if (!notification.requireInteraction) {
        setTimeout(() => {
          browserNotification.close();
        }, 5000);
      }

      // Handle notification click
      browserNotification.onclick = () => {
        window.focus();
        if (notification.onClick) {
          notification.onClick();
        }
        browserNotification.close();
      };

      return true;
    } catch (error) {
      console.error('Failed to send notification:', error);
      return false;
    }
  }

  // Send notification to all subscribers with specific preference
  broadcastNotification(notification, preferenceType) {
    let sentCount = 0;
    
    this.subscribers.forEach((subscription, userId) => {
      if (subscription.preferences[preferenceType]) {
        if (this.sendNotification(notification, userId)) {
          sentCount++;
        }
      }
    });

    console.log(`Broadcast notification sent to ${sentCount} subscribers`);
    return sentCount;
  }

  // Notify about new mobile pantry schedule
  notifyMobilePantryUpdate(pantryInfo) {
    const notification = {
      title: 'Mobile Pantry Update',
      body: `${pantryInfo.name} has updated schedule. Check the app for details!`,
      icon: '🚚',
      tag: 'mobile-pantry-update',
      data: { type: 'mobile-pantry', pantryId: pantryInfo.id }
    };

    return this.broadcastNotification(notification, 'mobilePantry');
  }

  // Notify about new popup events
  notifyPopupEvent(eventInfo) {
    const notification = {
      title: 'New Food Distribution Event',
      body: `${eventInfo.name} - ${eventInfo.date} at ${eventInfo.time}`,
      icon: '📅',
      tag: 'popup-event',
      requireInteraction: true,
      data: { type: 'popup-event', eventId: eventInfo.id }
    };

    return this.broadcastNotification(notification, 'popupEvents');
  }

  // Notify about emergency food distribution
  notifyEmergencyAlert(alertInfo) {
    const notification = {
      title: 'Emergency Food Alert',
      body: alertInfo.message,
      icon: '🚨',
      tag: 'emergency-alert',
      requireInteraction: true,
      data: { type: 'emergency', alertId: alertInfo.id }
    };

    return this.broadcastNotification(notification, 'emergencyAlerts');
  }

  // Get user subscription status
  getSubscription(userId) {
    return this.subscribers.get(userId) || null;
  }

  // Check if notifications are supported and permission status
  getStatus() {
    return {
      supported: this.isSupported,
      permission: this.permission,
      subscriberCount: this.subscribers.size
    };
  }

  // Schedule notification for later (simple implementation)
  scheduleNotification(notification, delay) {
    setTimeout(() => {
      this.sendNotification(notification);
    }, delay);
  }

  // Clear all notifications with specific tag
  clearNotifications(tag) {
    // This is a browser limitation - we can't programmatically clear notifications
    // But we can track them for future reference
    console.log(`Clearing notifications with tag: ${tag}`);
  }
}

// Create and export singleton instance
const notificationService = new NotificationService();
export default notificationService;

// Export class for testing
export { NotificationService };