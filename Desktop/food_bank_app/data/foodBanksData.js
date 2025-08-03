// Food banks data and related utility functions
// Now integrated with real NYC Open Data API
import foodBankService from '../services/foodBankService.js';

// Legacy static data for fallback
export const staticFoodBanks = [
  { id: '1', name: 'City Harvest Food Bank', address: '123 Main St', borough: 'Manhattan', zip: '10001', hours: 'Mon-Fri: 9am-5pm' },
  { id: '2', name: 'Bronx Community Pantry', address: '456 River Ave', borough: 'Bronx', zip: '10451', hours: 'Tue, Thu: 10am-2pm' },
  { id: '3', name: 'Brooklyn Cares Food Center', address: '789 Flatbush Ave', borough: 'Brooklyn', zip: '11226', hours: 'Wed, Fri: 11am-3pm' },
  { id: '4', name: 'Queens Outreach Food Pantry', address: '101 Queens Blvd', borough: 'Queens', zip: '11375', hours: 'Sat: 10am-1pm' },
  { id: '5', name: 'Staten Island Food Hub', address: '202 Richmond Rd', borough: 'Staten Island', zip: '10304', hours: 'Mon, Wed: 1pm-4pm' },
  { id: '6', name: 'Hope NYC Food Center', address: '1431 Richmond Ave', borough: 'Staten Island', zip: '10314', hours: 'Thurs: 9am-12pm' },
];

// Filter food banks by zip code using real API
export const filterFoodBanksByZip = async (zipCode) => {
  if (!zipCode) return [];
  
  try {
    return await foodBankService.getFoodBanksByZip(zipCode);
  } catch (error) {
    console.error('Error fetching food banks by zip:', error);
    // Fallback to static data
    return staticFoodBanks.filter(bank => bank.zip === zipCode);
  }
};

// Filter food banks by borough using real API
export const filterFoodBanksByBorough = async (borough) => {
  if (!borough) return [];
  
  try {
    return await foodBankService.getFoodBanksByBorough(borough);
  } catch (error) {
    console.error('Error fetching food banks by borough:', error);
    // Fallback to static data
    return staticFoodBanks.filter(bank => 
      bank.borough.toLowerCase() === borough.toLowerCase()
    );
  }
};

// Get all food banks using real API
export const getAllFoodBanks = async () => {
  try {
    return await foodBankService.getFoodBanks();
  } catch (error) {
    console.error('Error fetching all food banks:', error);
    // Fallback to static data
    return staticFoodBanks;
  }
};

// Synchronous version for backward compatibility
export const getAllFoodBanksSync = () => {
  return staticFoodBanks;
};

// Export the service for direct use
export { foodBankService };