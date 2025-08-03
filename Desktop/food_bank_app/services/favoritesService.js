// Favorites service for managing user's favorite food banks
class FavoritesService {
  constructor() {
    this.storageKey = 'foodBankFavorites';
  }

  // Get user's favorite food bank IDs
  getFavorites(userEmail) {
    if (!userEmail) return new Set();
    
    try {
      const stored = localStorage.getItem(`${this.storageKey}_${userEmail}`);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch (error) {
      console.error('Error loading favorites:', error);
      return new Set();
    }
  }

  // Save favorites to localStorage
  saveFavorites(userEmail, favorites) {
    if (!userEmail) return false;
    
    try {
      const favoritesArray = Array.from(favorites);
      localStorage.setItem(`${this.storageKey}_${userEmail}`, JSON.stringify(favoritesArray));
      return true;
    } catch (error) {
      console.error('Error saving favorites:', error);
      return false;
    }
  }

  // Add a food bank to favorites
  addFavorite(userEmail, foodBankId) {
    const favorites = this.getFavorites(userEmail);
    favorites.add(foodBankId);
    return this.saveFavorites(userEmail, favorites);
  }

  // Remove a food bank from favorites
  removeFavorite(userEmail, foodBankId) {
    const favorites = this.getFavorites(userEmail);
    favorites.delete(foodBankId);
    return this.saveFavorites(userEmail, favorites);
  }

  // Toggle favorite status
  toggleFavorite(userEmail, foodBankId) {
    const favorites = this.getFavorites(userEmail);
    const wasFavorite = favorites.has(foodBankId);
    
    if (wasFavorite) {
      favorites.delete(foodBankId);
    } else {
      favorites.add(foodBankId);
    }
    
    this.saveFavorites(userEmail, favorites);
    return !wasFavorite; // Return new favorite status
  }

  // Check if a food bank is favorited
  isFavorite(userEmail, foodBankId) {
    const favorites = this.getFavorites(userEmail);
    return favorites.has(foodBankId);
  }

  // Get count of favorites
  getFavoriteCount(userEmail) {
    const favorites = this.getFavorites(userEmail);
    return favorites.size;
  }

  // Clear all favorites
  clearFavorites(userEmail) {
    if (!userEmail) return false;
    
    try {
      localStorage.removeItem(`${this.storageKey}_${userEmail}`);
      return true;
    } catch (error) {
      console.error('Error clearing favorites:', error);
      return false;
    }
  }

  // Get favorite food banks from a list
  getFavoriteFoodBanks(userEmail, allFoodBanks) {
    const favorites = this.getFavorites(userEmail);
    return allFoodBanks.filter(foodBank => favorites.has(foodBank.id));
  }

  // Export favorites data
  exportFavorites(userEmail) {
    const favorites = this.getFavorites(userEmail);
    return {
      userEmail,
      exportDate: new Date().toISOString(),
      favoriteIds: Array.from(favorites),
      count: favorites.size
    };
  }

  // Import favorites data
  importFavorites(userEmail, favoritesData) {
    if (!userEmail || !favoritesData || !Array.isArray(favoritesData.favoriteIds)) {
      return false;
    }
    
    const favorites = new Set(favoritesData.favoriteIds);
    return this.saveFavorites(userEmail, favorites);
  }

  // Get statistics
  getStats(userEmail) {
    const favorites = this.getFavorites(userEmail);
    return {
      totalFavorites: favorites.size,
      lastUpdated: localStorage.getItem(`${this.storageKey}_${userEmail}_lastUpdated`) || null
    };
  }

  // Update last modified timestamp
  updateTimestamp(userEmail) {
    if (!userEmail) return;
    
    try {
      localStorage.setItem(`${this.storageKey}_${userEmail}_lastUpdated`, new Date().toISOString());
    } catch (error) {
      console.error('Error updating timestamp:', error);
    }
  }
}

// Create and export singleton instance
const favoritesService = new FavoritesService();
export default favoritesService;

// Export class for testing
export { FavoritesService };