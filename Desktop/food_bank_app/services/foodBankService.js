// Food Bank API Service for NYC Open Data integration
// This service handles fetching real food bank locations from NYC Open Data APIs

const API_KEY = 'hFObtRgQA9quYSzvrc3FoNSpMY3vpS5fyukPaqPM';

// NYC Zip Code Coordinates (approximate center points)
const ZIP_COORDINATES = {
  // Manhattan
  '10001': { lat: 40.7505, lng: -73.9934 },
  '10002': { lat: 40.7157, lng: -73.9860 },
  '10003': { lat: 40.7310, lng: -73.9896 },
  '10004': { lat: 40.7047, lng: -74.0138 },
  '10005': { lat: 40.7061, lng: -74.0087 },
  '10006': { lat: 40.7092, lng: -74.0131 },
  '10007': { lat: 40.7130, lng: -74.0088 },
  '10009': { lat: 40.7264, lng: -73.9776 },
  '10010': { lat: 40.7391, lng: -73.9826 },
  '10011': { lat: 40.7406, lng: -73.9938 },
  '10012': { lat: 40.7255, lng: -73.9980 },
  '10013': { lat: 40.7197, lng: -74.0030 },
  '10014': { lat: 40.7342, lng: -74.0065 },
  '10016': { lat: 40.7452, lng: -73.9785 },
  '10017': { lat: 40.7520, lng: -73.9717 },
  '10018': { lat: 40.7549, lng: -73.9925 },
  '10019': { lat: 40.7656, lng: -73.9877 },
  '10021': { lat: 40.7697, lng: -73.9584 },
  '10022': { lat: 40.7574, lng: -73.9718 },
  '10023': { lat: 40.7756, lng: -73.9828 },
  '10024': { lat: 40.7914, lng: -73.9760 },
  '10025': { lat: 40.7957, lng: -73.9667 },
  '10026': { lat: 40.8017, lng: -73.9527 },
  '10027': { lat: 40.8115, lng: -73.9534 },
  '10028': { lat: 40.7766, lng: -73.9534 },
  '10029': { lat: 40.7919, lng: -73.9441 },
  '10030': { lat: 40.8180, lng: -73.9428 },
  '10031': { lat: 40.8251, lng: -73.9501 },
  '10032': { lat: 40.8387, lng: -73.9422 },
  '10033': { lat: 40.8502, lng: -73.9343 },
  '10034': { lat: 40.8677, lng: -73.9250 },
  '10035': { lat: 40.7957, lng: -73.9389 },
  '10036': { lat: 40.7590, lng: -73.9845 },
  '10037': { lat: 40.8130, lng: -73.9370 },
  '10038': { lat: 40.7093, lng: -74.0021 },
  '10039': { lat: 40.8303, lng: -73.9365 },
  '10040': { lat: 40.8677, lng: -73.9250 },
  // Brooklyn
  '11201': { lat: 40.6928, lng: -73.9903 },
  '11203': { lat: 40.6501, lng: -73.9323 },
  '11204': { lat: 40.6181, lng: -73.9845 },
  '11205': { lat: 40.6955, lng: -73.9735 },
  '11206': { lat: 40.7018, lng: -73.9425 },
  '11207': { lat: 40.6719, lng: -73.8943 },
  '11208': { lat: 40.6719, lng: -73.8668 },
  '11209': { lat: 40.6214, lng: -74.0300 },
  '11210': { lat: 40.6284, lng: -73.9474 },
  '11211': { lat: 40.7115, lng: -73.9535 },
  '11212': { lat: 40.6627, lng: -73.9123 },
  '11213': { lat: 40.6710, lng: -73.9360 },
  '11214': { lat: 40.5992, lng: -73.9969 },
  '11215': { lat: 40.6628, lng: -73.9865 },
  '11216': { lat: 40.6839, lng: -73.9493 },
  '11217': { lat: 40.6839, lng: -73.9493 },
  '11218': { lat: 40.6439, lng: -73.9760 },
  '11219': { lat: 40.6323, lng: -73.9969 },
  '11220': { lat: 40.6414, lng: -74.0178 },
  '11221': { lat: 40.6915, lng: -73.9274 },
  '11222': { lat: 40.7284, lng: -73.9474 },
  '11223': { lat: 40.5992, lng: -73.9735 },
  '11224': { lat: 40.5776, lng: -73.9885 },
  '11225': { lat: 40.6628, lng: -73.9565 },
  '11226': { lat: 40.6464, lng: -73.9565 },
  '11228': { lat: 40.6181, lng: -74.0026 },
  '11229': { lat: 40.6011, lng: -73.9440 },
  '11230': { lat: 40.6214, lng: -73.9658 },
  '11231': { lat: 40.6776, lng: -74.0026 },
  '11232': { lat: 40.6565, lng: -74.0026 },
  '11233': { lat: 40.6780, lng: -73.9196 },
  '11234': { lat: 40.6011, lng: -73.9196 },
  '11235': { lat: 40.5776, lng: -73.9440 },
  '11236': { lat: 40.6464, lng: -73.9013 },
  '11237': { lat: 40.7018, lng: -73.9196 },
  '11238': { lat: 40.6780, lng: -73.9658 },
  '11239': { lat: 40.6464, lng: -73.8668 },
  // Queens
  '11101': { lat: 40.7505, lng: -73.9342 },
  '11102': { lat: 40.7505, lng: -73.9342 },
  '11103': { lat: 40.7628, lng: -73.9142 },
  '11104': { lat: 40.7444, lng: -73.9196 },
  '11105': { lat: 40.7628, lng: -73.9065 },
  '11106': { lat: 40.7628, lng: -73.9342 },
  '11109': { lat: 40.7444, lng: -73.9342 },
  '11354': { lat: 40.7628, lng: -73.8342 },
  '11355': { lat: 40.7505, lng: -73.8196 },
  '11356': { lat: 40.7851, lng: -73.8342 },
  '11357': { lat: 40.7851, lng: -73.8196 },
  '11358': { lat: 40.7628, lng: -73.7942 },
  '11360': { lat: 40.7851, lng: -73.7796 },
  '11361': { lat: 40.7628, lng: -73.7650 },
  '11362': { lat: 40.7505, lng: -73.7650 },
  '11363': { lat: 40.7628, lng: -73.7504 },
  '11364': { lat: 40.7505, lng: -73.7358 },
  '11365': { lat: 40.7382, lng: -73.7942 },
  '11366': { lat: 40.7259, lng: -73.7942 },
  '11367': { lat: 40.7259, lng: -73.8088 },
  '11368': { lat: 40.7505, lng: -73.8550 },
  '11369': { lat: 40.7628, lng: -73.8550 },
  '11370': { lat: 40.7628, lng: -73.8904 },
  '11372': { lat: 40.7505, lng: -73.8904 },
  '11373': { lat: 40.7382, lng: -73.8758 },
  '11374': { lat: 40.7259, lng: -73.8612 },
  '11375': { lat: 40.7136, lng: -73.8466 },
  '11377': { lat: 40.7382, lng: -73.8904 },
  '11378': { lat: 40.7259, lng: -73.9050 },
  '11379': { lat: 40.7136, lng: -73.8758 },
  '11385': { lat: 40.7013, lng: -73.8904 },
  '11411': { lat: 40.6890, lng: -73.7358 },
  '11412': { lat: 40.6890, lng: -73.7650 },
  '11413': { lat: 40.6767, lng: -73.7650 },
  '11414': { lat: 40.6644, lng: -73.8342 },
  '11415': { lat: 40.7013, lng: -73.8342 },
  '11416': { lat: 40.6890, lng: -73.8488 },
  '11417': { lat: 40.6767, lng: -73.8488 },
  '11418': { lat: 40.7013, lng: -73.8196 },
  '11419': { lat: 40.6890, lng: -73.8196 },
  '11420': { lat: 40.6767, lng: -73.8342 },
  '11421': { lat: 40.6644, lng: -73.8342 },
  '11422': { lat: 40.6644, lng: -73.7650 },
  '11423': { lat: 40.7136, lng: -73.7650 },
  '11426': { lat: 40.7259, lng: -73.7212 },
  '11427': { lat: 40.7136, lng: -73.7358 },
  '11428': { lat: 40.7013, lng: -73.7358 },
  '11429': { lat: 40.7136, lng: -73.7796 },
  // Bronx
  '10451': { lat: 40.8205, lng: -73.9246 },
  '10452': { lat: 40.8387, lng: -73.9198 },
  '10453': { lat: 40.8502, lng: -73.9198 },
  '10454': { lat: 40.8082, lng: -73.9198 },
  '10455': { lat: 40.8082, lng: -73.9050 },
  '10456': { lat: 40.8387, lng: -73.9050 },
  '10457': { lat: 40.8502, lng: -73.9050 },
  '10458': { lat: 40.8617, lng: -73.8904 },
  '10459': { lat: 40.8205, lng: -73.8904 },
  '10460': { lat: 40.8387, lng: -73.8758 },
  '10461': { lat: 40.8502, lng: -73.8342 },
  '10462': { lat: 40.8387, lng: -73.8612 },
  '10463': { lat: 40.8732, lng: -73.9050 },
  '10464': { lat: 40.8617, lng: -73.7942 },
  '10465': { lat: 40.8205, lng: -73.8196 },
  '10466': { lat: 40.8847, lng: -73.8466 },
  '10467': { lat: 40.8732, lng: -73.8758 },
  '10468': { lat: 40.8617, lng: -73.9050 },
  '10469': { lat: 40.8732, lng: -73.8466 },
  '10470': { lat: 40.8847, lng: -73.8196 },
  '10471': { lat: 40.8962, lng: -73.8904 },
  '10472': { lat: 40.8387, lng: -73.8342 },
  '10473': { lat: 40.8205, lng: -73.8550 },
  '10474': { lat: 40.8082, lng: -73.8758 },
  '10475': { lat: 40.8732, lng: -73.8196 },
  // Staten Island
  '10301': { lat: 40.6440, lng: -74.0776 },
  '10302': { lat: 40.6317, lng: -74.1026 },
  '10303': { lat: 40.6317, lng: -74.0776 },
  '10304': { lat: 40.6071, lng: -74.0859 },
  '10305': { lat: 40.5948, lng: -74.0693 },
  '10306': { lat: 40.5702, lng: -74.1193 },
  '10307': { lat: 40.5071, lng: -74.2443 },
  '10308': { lat: 40.5456, lng: -74.1526 },
  '10309': { lat: 40.5317, lng: -74.2193 },
  '10310': { lat: 40.6317, lng: -74.1193 },
  '10311': { lat: 40.6071, lng: -74.1693 },
  '10312': { lat: 40.5456, lng: -74.1943 },
  '10314': { lat: 40.5948, lng: -74.1610 }
};

// Flag to disable API calls and use fallback data
// Set to true when API token is invalid or API calls consistently fail
const USE_MOCK_DATA = true; // Fallback to mock data due to invalid API token

// NYC Open Data endpoints for food assistance programs
const API_ENDPOINTS = {
  // Try multiple potential endpoints for food pantry data
  FOOD_PANTRIES_PRIMARY: 'https://data.cityofnewyork.us/resource/if26-z6xq.json', // Food Scrap locations (wrong dataset)
  FOOD_PANTRIES_CFC: 'https://data.cityofnewyork.us/resource/hmkd-2nya.json', // Community Food Connection
  FARMERS_MARKETS: 'https://data.cityofnewyork.us/resource/8vwk-6iz2.json', // Farmers Markets as backup
  // Alternative approach: Use NYC 311 service requests for food assistance
  SERVICE_REQUESTS: 'https://data.cityofnewyork.us/resource/erm2-nwe9.json'
};

class FoodBankService {
  constructor() {
    this.cache = new Map();
    this.cacheExpiry = 30 * 60 * 1000; // 30 minutes
  }

  // Calculate distance between two coordinates using Haversine formula
  calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 3959; // Earth's radius in miles
    const dLat = this.toRadians(lat2 - lat1);
    const dLng = this.toRadians(lng2 - lng1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in miles
  }

  // Convert degrees to radians
  toRadians(degrees) {
    return degrees * (Math.PI / 180);
  }

  // Get coordinates for a zip code
  getZipCoordinates(zipCode) {
    return ZIP_COORDINATES[zipCode] || null;
  }

  // Generic API call method with error handling
  async makeAPICall(url, params = {}) {
    try {
      const queryParams = new URLSearchParams({
        '$$app_token': API_KEY,
        '$limit': 1000,
        ...params
      });

      const response = await fetch(`${url}?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API call error:', error);
      throw error;
    }
  }

  // Fetch all food pantries and soup kitchens
  async getFoodBanks() {
    const cacheKey = 'all_food_banks';
    
    // Check cache first
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey);
      if (Date.now() - cached.timestamp < this.cacheExpiry) {
        return cached.data;
      }
    }

    // Use mock data if API is disabled
    if (USE_MOCK_DATA) {
      console.log('Using mock food bank data (API disabled)');
      return this.getFallbackData();
    }

    // Try multiple real data sources
    const dataSources = [
      { name: 'CFC Programs', endpoint: API_ENDPOINTS.FOOD_PANTRIES_CFC },
      { name: 'Farmers Markets', endpoint: API_ENDPOINTS.FARMERS_MARKETS },
      { name: 'Service Requests', endpoint: API_ENDPOINTS.SERVICE_REQUESTS }
    ];

    for (const source of dataSources) {
      try {
        console.log(`Attempting to fetch from ${source.name}...`);
        const data = await this.makeAPICall(source.endpoint, { '$limit': 100 });
        
        if (data && data.length > 0) {
          console.log(`Successfully fetched ${data.length} records from ${source.name}`);
          
          // Transform the data based on the source
          const transformedData = this.transformDataBySource(data, source.name);
          
          if (transformedData.length > 0) {
            // Cache the results
            this.cache.set(cacheKey, {
              data: transformedData,
              timestamp: Date.now()
            });
            
            return transformedData;
          }
        }
      } catch (error) {
        console.error(`Failed to fetch from ${source.name}:`, error);
        continue; // Try next source
      }
    }

    // If all real APIs fail, return fallback data
    console.warn('All real data sources failed, using fallback data');
    return this.getFallbackData();
  }

  // Search food banks by zip code with distance-based filtering (15-mile radius)
  async getFoodBanksByZip(zipCode, radiusMiles = 15) {
    if (!zipCode) return [];

    // Get coordinates for the input zip code
    const zipCoords = this.getZipCoordinates(zipCode);
    if (!zipCoords) {
      console.warn(`No coordinates found for zip code ${zipCode}`);
      // If we don't have coordinates for this zip, return all food banks as fallback
      return await this.getFoodBanks();
    }

    try {
      // Get all food banks
      const allFoodBanks = await this.getFoodBanks();
      
      // Filter food banks within the specified radius
      const nearbyFoodBanks = allFoodBanks.filter(bank => {
        if (!bank.zip) return false;
        
        const bankCoords = this.getZipCoordinates(bank.zip);
        if (!bankCoords) return false;
        
        // Calculate distance between zip codes
        const distance = this.calculateDistance(
          zipCoords.lat, zipCoords.lng,
          bankCoords.lat, bankCoords.lng
        );
        
        return distance <= radiusMiles;
      });
      
      // Sort by distance (closest first)
      nearbyFoodBanks.sort((a, b) => {
        const aCoordsData = this.getZipCoordinates(a.zip);
        const bCoordsData = this.getZipCoordinates(b.zip);
        
        if (!aCoordsData || !bCoordsData) return 0;
        
        const distanceA = this.calculateDistance(
          zipCoords.lat, zipCoords.lng,
          aCoordsData.lat, aCoordsData.lng
        );
        const distanceB = this.calculateDistance(
          zipCoords.lat, zipCoords.lng,
          bCoordsData.lat, bCoordsData.lng
        );
        
        return distanceA - distanceB;
      });
      
      // Add distance information to each food bank
      const foodBanksWithDistance = nearbyFoodBanks.map(bank => {
        const bankCoords = this.getZipCoordinates(bank.zip);
        if (bankCoords) {
          const distance = this.calculateDistance(
            zipCoords.lat, zipCoords.lng,
            bankCoords.lat, bankCoords.lng
          );
          return {
            ...bank,
            distance: Math.round(distance * 10) / 10 // Round to 1 decimal place
          };
        }
        return bank;
      });
      
      console.log(`Found ${foodBanksWithDistance.length} food banks within ${radiusMiles} miles of zip code ${zipCode}`);
      return foodBanksWithDistance;
      
    } catch (error) {
      console.error('Failed to fetch food banks by zip:', error);
      return [];
    }
  }

  // Search food banks by borough
  async getFoodBanksByBorough(borough) {
    if (!borough) return [];

    try {
      const params = {
        '$where': `upper(borough)='${borough.toUpperCase()}'`
      };
      
      const data = await this.makeAPICall(API_ENDPOINTS.FOOD_PANTRIES, params);
      
      return data.map((item, index) => ({
        id: item.objectid || `fb_${borough}_${index}`,
        name: item.program_name || item.site_name || 'Unknown Food Bank',
        address: this.formatAddress(item),
        borough: item.borough || borough,
        zip: item.postcode || item.zip_code || '00000',
        hours: item.hours_of_operation || 'Contact for hours',
        phone: item.phone || 'N/A',
        type: item.program_type || 'Food Pantry',
        latitude: parseFloat(item.latitude) || null,
        longitude: parseFloat(item.longitude) || null
      }));
    } catch (error) {
      console.error('Failed to fetch food banks by borough:', error);
      const allFoodBanks = await this.getFoodBanks();
      return allFoodBanks.filter(bank => 
        bank.borough.toLowerCase() === borough.toLowerCase()
      );
    }
  }

  // Transform data based on the source API
  transformDataBySource(data, sourceName) {
    switch (sourceName) {
      case 'CFC Programs':
        return this.transformCFCData(data);
      case 'Farmers Markets':
        return this.transformFarmersMarketData(data);
      case 'Service Requests':
        return this.transformServiceRequestData(data);
      default:
        return this.transformGenericData(data);
    }
  }

  // Transform Community Food Connection data
  transformCFCData(data) {
    return data.map((item, index) => ({
      id: item.objectid || `cfc_${index}`,
      name: item.program_name || item.site_name || item.organization_name || 'Community Food Program',
      address: this.formatAddress(item),
      borough: item.borough || this.extractBoroughFromAddress(item) || 'Unknown',
      zip: item.postcode || item.zip_code || item.zipcode || '00000',
      hours: item.hours_of_operation || item.operating_hours || 'Contact for hours',
      phone: item.phone || item.phone_number || 'N/A',
      type: 'Food Pantry',
      latitude: parseFloat(item.latitude) || null,
      longitude: parseFloat(item.longitude) || null
    })).filter(item => item.name !== 'Community Food Program' || item.address !== 'Address not available');
  }

  // Transform Farmers Market data (as food access points)
  transformFarmersMarketData(data) {
    return data.map((item, index) => ({
      id: item.objectid || `fm_${index}`,
      name: item.facilityname || item.marketname || item.facility_name || 'Farmers Market',
      address: this.formatAddress(item),
      borough: item.borough || this.extractBoroughFromAddress(item) || 'Unknown',
      zip: item.zipcode || item.zip_code || '00000',
      hours: item.daysoperation || item.hours || 'Seasonal - Contact for hours',
      phone: 'N/A',
      type: 'Farmers Market',
      latitude: parseFloat(item.latitude) || null,
      longitude: parseFloat(item.longitude) || null
    })).filter(item => item.address !== 'Address not available');
  }

  // Transform 311 Service Request data (limited usefulness)
  transformServiceRequestData(data) {
    // Filter for food-related service requests
    const foodRelated = data.filter(item => 
      item.complaint_type && (
        item.complaint_type.toLowerCase().includes('food') ||
        item.complaint_type.toLowerCase().includes('hunger') ||
        item.complaint_type.toLowerCase().includes('pantry')
      )
    );

    return foodRelated.map((item, index) => ({
      id: item.unique_key || `sr_${index}`,
      name: `Food Assistance Location (${item.complaint_type})`,
      address: this.formatServiceRequestAddress(item),
      borough: item.borough || 'Unknown',
      zip: item.incident_zip || '00000',
      hours: 'Contact for hours',
      phone: 'N/A',
      type: 'Food Assistance',
      latitude: parseFloat(item.latitude) || null,
      longitude: parseFloat(item.longitude) || null
    })).filter(item => item.address !== 'Address not available');
  }

  // Transform generic data structure
  transformGenericData(data) {
    return data.map((item, index) => ({
      id: item.objectid || item.id || `fb_${index}`,
      name: item.program_name || item.site_name || item.name || 'Food Bank',
      address: this.formatAddress(item),
      borough: item.borough || 'Unknown',
      zip: item.postcode || item.zip_code || item.zipcode || '00000',
      hours: item.hours_of_operation || 'Contact for hours',
      phone: item.phone || 'N/A',
      type: item.program_type || 'Food Pantry',
      latitude: parseFloat(item.latitude) || null,
      longitude: parseFloat(item.longitude) || null
    }));
  }

  // Helper method to format address from API data
  formatAddress(item) {
    const parts = [];
    
    if (item.address) parts.push(item.address);
    else if (item.street_address) parts.push(item.street_address);
    else if (item.location) parts.push(item.location);
    else if (item.incident_address) parts.push(item.incident_address);
    
    if (item.city && item.city !== item.borough) parts.push(item.city);
    if (item.state) parts.push(item.state);
    
    return parts.length > 0 ? parts.join(', ') : 'Address not available';
  }

  // Helper method to format service request addresses
  formatServiceRequestAddress(item) {
    const parts = [];
    
    if (item.incident_address) parts.push(item.incident_address);
    if (item.street_name) parts.push(item.street_name);
    if (item.cross_street_1 && item.cross_street_2) {
      parts.push(`Near ${item.cross_street_1} & ${item.cross_street_2}`);
    }
    
    return parts.length > 0 ? parts.join(', ') : 'Address not available';
  }

  // Helper method to extract borough from address
  extractBoroughFromAddress(item) {
    const address = this.formatAddress(item).toLowerCase();
    const boroughs = ['manhattan', 'brooklyn', 'queens', 'bronx', 'staten island'];
    
    for (const borough of boroughs) {
      if (address.includes(borough)) {
        return borough.charAt(0).toUpperCase() + borough.slice(1);
      }
    }
    
    return null;
  }

  // Fallback mock data if API is unavailable
  getFallbackData() {
    return [
      { 
        id: '1', name: 'City Harvest Food Bank', address: '123 Main St', borough: 'Manhattan', zip: '10001', 
        hours: 'Mon-Fri: 9am-5pm', phone: '212-555-0001', type: 'Food Bank',
        latitude: 40.7505, longitude: -73.9934,
        services: ['Fresh Produce', 'Prepared Meals', 'Clothing', 'Personal Care Items'],
        languages: ['English', 'Spanish', 'Chinese'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: true },
        operatingHours: { monday: '9:00-17:00', tuesday: '9:00-17:00', wednesday: '9:00-17:00', thursday: '9:00-17:00', friday: '9:00-17:00', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '2', name: 'Bronx Community Pantry', address: '456 River Ave', borough: 'Bronx', zip: '10451', 
        hours: 'Tue, Thu: 10am-2pm', phone: '718-555-0002', type: 'Food Pantry',
        latitude: 40.8205, longitude: -73.9246,
        services: ['Fresh Produce', 'Canned Goods', 'Baby Formula'],
        languages: ['English', 'Spanish'],
        accessibility: { wheelchairAccessible: true, parking: false, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: '10:00-14:00', wednesday: 'closed', thursday: '10:00-14:00', friday: 'closed', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '3', name: 'Brooklyn Cares Food Center', address: '789 Flatbush Ave', borough: 'Brooklyn', zip: '11226', 
        hours: 'Wed, Fri: 11am-3pm', phone: '718-555-0003', type: 'Food Pantry',
        latitude: 40.6464, longitude: -73.9565,
        services: ['Fresh Produce', 'Prepared Meals', 'Hygiene Products'],
        languages: ['English', 'Spanish', 'Haitian Creole'],
        accessibility: { wheelchairAccessible: false, parking: true, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: 'closed', wednesday: '11:00-15:00', thursday: 'closed', friday: '11:00-15:00', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '4', name: 'Brooklyn Heights Food Pantry', address: '55 Remsen St', borough: 'Brooklyn', zip: '11201', 
        hours: 'Mon, Wed, Fri: 2pm-5pm', phone: '718-555-0006', type: 'Food Pantry',
        services: ['Fresh Produce', 'Canned Goods', 'Bread & Bakery'],
        languages: ['English', 'Arabic'],
        accessibility: { wheelchairAccessible: true, parking: false, publicTransit: true },
        operatingHours: { monday: '14:00-17:00', tuesday: 'closed', wednesday: '14:00-17:00', thursday: 'closed', friday: '14:00-17:00', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '5', name: 'Park Slope Community Kitchen', address: '123 7th Ave', borough: 'Brooklyn', zip: '11215', 
        hours: 'Tue, Thu: 12pm-4pm', phone: '718-555-0007', type: 'Soup Kitchen',
        services: ['Prepared Meals', 'Hot Soup', 'Beverages'],
        languages: ['English', 'Spanish', 'French'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: '12:00-16:00', wednesday: 'closed', thursday: '12:00-16:00', friday: 'closed', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '6', name: 'Williamsburg Food Network', address: '456 Grand St', borough: 'Brooklyn', zip: '11211', 
        hours: 'Wed, Sat: 10am-2pm', phone: '718-555-0008', type: 'Food Pantry',
        services: ['Fresh Produce', 'Kosher Food', 'Baby Formula'],
        languages: ['English', 'Spanish', 'Yiddish', 'Hebrew'],
        accessibility: { wheelchairAccessible: false, parking: false, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: 'closed', wednesday: '10:00-14:00', thursday: 'closed', friday: 'closed', saturday: '10:00-14:00', sunday: 'closed' }
      },
      { 
        id: '7', name: 'Crown Heights Community Center', address: '789 Eastern Pkwy', borough: 'Brooklyn', zip: '11213', 
        hours: 'Mon-Fri: 11am-3pm', phone: '718-555-0009', type: 'Food Bank',
        latitude: 40.6710, longitude: -73.9360,
        services: ['Fresh Produce', 'Prepared Meals', 'Clothing', 'Job Training'],
        languages: ['English', 'Spanish', 'Haitian Creole', 'French'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: true },
        operatingHours: { monday: '11:00-15:00', tuesday: '11:00-15:00', wednesday: '11:00-15:00', thursday: '11:00-15:00', friday: '11:00-15:00', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '8', name: 'Sunset Park Food Hub', address: '321 5th Ave', borough: 'Brooklyn', zip: '11220', 
        hours: 'Tue, Thu, Sat: 9am-1pm', phone: '718-555-0010', type: 'Food Pantry',
        latitude: 40.6414, longitude: -74.0178,
        services: ['Fresh Produce', 'Canned Goods', 'Personal Care Items'],
        languages: ['English', 'Spanish', 'Chinese', 'Arabic'],
        accessibility: { wheelchairAccessible: true, parking: false, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: '9:00-13:00', wednesday: 'closed', thursday: '9:00-13:00', friday: 'closed', saturday: '9:00-13:00', sunday: 'closed' }
      },
      { 
        id: '9', name: 'Bushwick Community Pantry', address: '654 Myrtle Ave', borough: 'Brooklyn', zip: '11221', 
        hours: 'Wed, Fri: 1pm-5pm', phone: '718-555-0011', type: 'Food Pantry',
        latitude: 40.6915, longitude: -73.9274,
        services: ['Fresh Produce', 'Prepared Meals', 'Hygiene Products'],
        languages: ['English', 'Spanish'],
        accessibility: { wheelchairAccessible: false, parking: true, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: 'closed', wednesday: '13:00-17:00', thursday: 'closed', friday: '13:00-17:00', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '10', name: 'Bay Ridge Food Center', address: '987 86th St', borough: 'Brooklyn', zip: '11209', 
        hours: 'Mon, Wed: 10am-2pm', phone: '718-555-0012', type: 'Food Bank',
        services: ['Fresh Produce', 'Canned Goods', 'Bread & Bakery', 'Clothing'],
        languages: ['English', 'Arabic', 'Russian'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: false },
        operatingHours: { monday: '10:00-14:00', tuesday: 'closed', wednesday: '10:00-14:00', thursday: 'closed', friday: 'closed', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '11', name: 'Flatbush Community Kitchen', address: '147 Church Ave', borough: 'Brooklyn', zip: '11226', 
        hours: 'Tue, Thu: 3pm-6pm', phone: '718-555-0013', type: 'Soup Kitchen',
        services: ['Prepared Meals', 'Hot Soup', 'Beverages', 'Clothing'],
        languages: ['English', 'Spanish', 'Haitian Creole'],
        accessibility: { wheelchairAccessible: true, parking: false, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: '15:00-18:00', wednesday: 'closed', thursday: '15:00-18:00', friday: 'closed', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '12', name: 'Red Hook Food Pantry', address: '258 Van Brunt St', borough: 'Brooklyn', zip: '11231', 
        hours: 'Sat: 11am-3pm', phone: '718-555-0014', type: 'Food Pantry',
        services: ['Fresh Produce', 'Canned Goods', 'Baby Formula'],
        languages: ['English', 'Spanish'],
        accessibility: { wheelchairAccessible: false, parking: true, publicTransit: false },
        operatingHours: { monday: 'closed', tuesday: 'closed', wednesday: 'closed', thursday: 'closed', friday: 'closed', saturday: '11:00-15:00', sunday: 'closed' }
      },
      { 
        id: '13', name: 'Bensonhurst Community Center', address: '369 86th St', borough: 'Brooklyn', zip: '11214', 
        hours: 'Mon, Wed, Fri: 12pm-4pm', phone: '718-555-0015', type: 'Food Bank',
        services: ['Fresh Produce', 'Prepared Meals', 'Clothing', 'Personal Care Items'],
        languages: ['English', 'Chinese', 'Russian', 'Italian'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: true },
        operatingHours: { monday: '12:00-16:00', tuesday: 'closed', wednesday: '12:00-16:00', thursday: 'closed', friday: '12:00-16:00', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '14', name: 'Fort Greene Food Network', address: '741 DeKalb Ave', borough: 'Brooklyn', zip: '11205', 
        hours: 'Tue, Thu: 2pm-6pm', phone: '718-555-0016', type: 'Food Pantry',
        services: ['Fresh Produce', 'Canned Goods', 'Hygiene Products'],
        languages: ['English', 'Spanish', 'French'],
        accessibility: { wheelchairAccessible: true, parking: false, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: '14:00-18:00', wednesday: 'closed', thursday: '14:00-18:00', friday: 'closed', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '15', name: 'Sheepshead Bay Food Hub', address: '852 Sheepshead Bay Rd', borough: 'Brooklyn', zip: '11235', 
        hours: 'Wed, Fri: 10am-2pm', phone: '718-555-0017', type: 'Food Pantry',
        services: ['Fresh Produce', 'Kosher Food', 'Baby Formula'],
        languages: ['English', 'Russian', 'Hebrew'],
        accessibility: { wheelchairAccessible: false, parking: true, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: 'closed', wednesday: '10:00-14:00', thursday: 'closed', friday: '10:00-14:00', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '16', name: 'Canarsie Community Kitchen', address: '963 Rockaway Pkwy', borough: 'Brooklyn', zip: '11236', 
        hours: 'Mon, Thu: 1pm-5pm', phone: '718-555-0018', type: 'Soup Kitchen',
        services: ['Prepared Meals', 'Hot Soup', 'Beverages'],
        languages: ['English', 'Spanish', 'Haitian Creole'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: false },
        operatingHours: { monday: '13:00-17:00', tuesday: 'closed', wednesday: 'closed', thursday: '13:00-17:00', friday: 'closed', saturday: 'closed', sunday: 'closed' }
      },
      { 
        id: '17', name: 'Queens Outreach Food Pantry', address: '101 Queens Blvd', borough: 'Queens', zip: '11375', 
        hours: 'Sat: 10am-1pm', phone: '718-555-0004', type: 'Food Pantry',
        latitude: 40.7136, longitude: -73.8466,
        services: ['Fresh Produce', 'Canned Goods', 'Personal Care Items'],
        languages: ['English', 'Spanish', 'Korean', 'Chinese'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: true },
        operatingHours: { monday: 'closed', tuesday: 'closed', wednesday: 'closed', thursday: 'closed', friday: 'closed', saturday: '10:00-13:00', sunday: 'closed' }
      },
      { 
        id: '18', name: 'Staten Island Food Hub', address: '202 Richmond Rd', borough: 'Staten Island', zip: '10304', 
        hours: 'Mon, Wed: 1pm-4pm', phone: '718-555-0005', type: 'Food Bank',
        latitude: 40.6071, longitude: -74.0859,
        services: ['Fresh Produce', 'Prepared Meals', 'Clothing', 'Job Training'],
        languages: ['English', 'Spanish', 'Italian'],
        accessibility: { wheelchairAccessible: true, parking: true, publicTransit: false },
        operatingHours: { monday: '13:00-16:00', tuesday: 'closed', wednesday: '13:00-16:00', thursday: 'closed', friday: 'closed', saturday: 'closed', sunday: 'closed' }
      }
    ];
  }

  // Get mobile pantry schedules
  getMobilePantrySchedule() {
    return [
      {
        id: 'mp1',
        name: 'Brooklyn Mobile Food Pantry',
        type: 'Mobile Pantry',
        schedule: [
          { day: 'Monday', time: '10:00 AM - 2:00 PM', location: 'Prospect Park - Grand Army Plaza', address: 'Grand Army Plaza, Brooklyn, NY 11238' },
          { day: 'Wednesday', time: '11:00 AM - 3:00 PM', location: 'McCarren Park', address: 'McCarren Park, Brooklyn, NY 11222' },
          { day: 'Friday', time: '9:00 AM - 1:00 PM', location: 'Brooklyn Bridge Park', address: 'Brooklyn Bridge Park, Brooklyn, NY 11201' }
        ],
        phone: '718-555-MOBILE',
        requirements: 'No ID required, first come first served'
      },
      {
        id: 'mp2',
        name: 'Queens Mobile Food Distribution',
        type: 'Mobile Pantry',
        schedule: [
          { day: 'Tuesday', time: '12:00 PM - 4:00 PM', location: 'Flushing Meadows Corona Park', address: 'Flushing Meadows Corona Park, Queens, NY 11368' },
          { day: 'Thursday', time: '10:00 AM - 2:00 PM', location: 'Astoria Park', address: 'Astoria Park, Queens, NY 11102' },
          { day: 'Saturday', time: '9:00 AM - 1:00 PM', location: 'Forest Park', address: 'Forest Park, Queens, NY 11385' }
        ],
        phone: '718-555-QUEENS',
        requirements: 'Bring your own bags'
      },
      {
        id: 'mp3',
        name: 'Manhattan Mobile Outreach',
        type: 'Mobile Pantry',
        schedule: [
          { day: 'Wednesday', time: '1:00 PM - 5:00 PM', location: 'Washington Square Park', address: 'Washington Square Park, New York, NY 10012' },
          { day: 'Saturday', time: '10:00 AM - 2:00 PM', location: 'Central Park - Sheep Meadow', address: 'Central Park, New York, NY 10019' }
        ],
        phone: '212-555-MOBILE',
        requirements: 'Proof of residence preferred but not required'
      },
      {
        id: 'mp4',
        name: 'Bronx Community Mobile Pantry',
        type: 'Mobile Pantry',
        schedule: [
          { day: 'Monday', time: '11:00 AM - 3:00 PM', location: 'Yankee Stadium Parking Lot', address: '1 E 161st St, Bronx, NY 10451' },
          { day: 'Thursday', time: '10:00 AM - 2:00 PM', location: 'Bronx Zoo Parking Area', address: '2300 Southern Blvd, Bronx, NY 10460' },
          { day: 'Saturday', time: '9:00 AM - 1:00 PM', location: 'Van Cortlandt Park', address: 'Van Cortlandt Park, Bronx, NY 10471' }
        ],
        phone: '718-555-BRONX',
        requirements: 'Family size verification helpful'
      }
    ];
  }

  // Get popup food events
  getPopupEvents() {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return [
      {
        id: 'popup1',
        name: 'Emergency Food Distribution',
        type: 'Popup Event',
        date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        time: '2:00 PM - 6:00 PM',
        location: 'Brooklyn Community Center',
        address: '456 Atlantic Ave, Brooklyn, NY 11217',
        description: 'Special distribution for families in need',
        phone: '718-555-POPUP',
        requirements: 'Bring ID and proof of address'
      },
      {
        id: 'popup2',
        name: 'Holiday Food Giveaway',
        type: 'Popup Event',
        date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        time: '10:00 AM - 2:00 PM',
        location: 'Queens Community Church',
        address: '789 Northern Blvd, Queens, NY 11372',
        description: 'Holiday meal packages for families',
        phone: '718-555-HOLIDAY',
        requirements: 'Pre-registration preferred'
      },
      {
        id: 'popup3',
        name: 'Fresh Produce Distribution',
        type: 'Popup Event',
        date: nextWeek.toLocaleDateString(),
        time: '9:00 AM - 12:00 PM',
        location: 'Manhattan Farmers Market',
        address: '123 Union Square, New York, NY 10003',
        description: 'Fresh fruits and vegetables distribution',
        phone: '212-555-FRESH',
        requirements: 'First come, first served'
      }
    ];
  }

  // Clear cache (useful for testing or manual refresh)
  // Advanced filtering methods
  filterFoodBanks(foodBanks, filters = {}) {
    let filtered = [...foodBanks];

    // Filter by services
    if (filters.services && filters.services.length > 0) {
      filtered = filtered.filter(bank => 
        filters.services.some(service => 
          bank.services && bank.services.includes(service)
        )
      );
    }

    // Filter by accessibility
    if (filters.accessibility) {
      if (filters.accessibility.wheelchairAccessible !== undefined) {
        filtered = filtered.filter(bank => 
          bank.accessibility && 
          bank.accessibility.wheelchairAccessible === filters.accessibility.wheelchairAccessible
        );
      }
      if (filters.accessibility.parking !== undefined) {
        filtered = filtered.filter(bank => 
          bank.accessibility && 
          bank.accessibility.parking === filters.accessibility.parking
        );
      }
      if (filters.accessibility.publicTransit !== undefined) {
        filtered = filtered.filter(bank => 
          bank.accessibility && 
          bank.accessibility.publicTransit === filters.accessibility.publicTransit
        );
      }
    }

    // Filter by languages
    if (filters.languages && filters.languages.length > 0) {
      filtered = filtered.filter(bank => 
        filters.languages.some(language => 
          bank.languages && bank.languages.includes(language)
        )
      );
    }

    // Filter by operating hours (Open Now / Open Today)
    if (filters.operatingHours) {
      const now = new Date();
      const currentDay = now.toLocaleDateString('en-US', { weekday: 'lowercase' });
      const currentTime = now.toTimeString().slice(0, 5); // HH:MM format

      if (filters.operatingHours === 'openNow') {
        filtered = filtered.filter(bank => {
          if (!bank.operatingHours || !bank.operatingHours[currentDay]) return false;
          const dayHours = bank.operatingHours[currentDay];
          if (dayHours === 'closed') return false;
          
          const [openTime, closeTime] = dayHours.split('-');
          return currentTime >= openTime && currentTime <= closeTime;
        });
      } else if (filters.operatingHours === 'openToday') {
        filtered = filtered.filter(bank => {
          if (!bank.operatingHours || !bank.operatingHours[currentDay]) return false;
          return bank.operatingHours[currentDay] !== 'closed';
        });
      }
    }

    // Filter by food bank type
    if (filters.type && filters.type.length > 0) {
      filtered = filtered.filter(bank => 
        filters.type.includes(bank.type)
      );
    }

    return filtered;
  }

  // Get unique values for filter options
  getFilterOptions(foodBanks) {
    const services = new Set();
    const languages = new Set();
    const types = new Set();

    foodBanks.forEach(bank => {
      if (bank.services) {
        bank.services.forEach(service => services.add(service));
      }
      if (bank.languages) {
        bank.languages.forEach(language => languages.add(language));
      }
      if (bank.type) {
        types.add(bank.type);
      }
    });

    return {
      services: Array.from(services).sort(),
      languages: Array.from(languages).sort(),
      types: Array.from(types).sort()
    };
  }

  // Check if a food bank is currently open
  isCurrentlyOpen(foodBank) {
    if (!foodBank.operatingHours) return false;
    
    const now = new Date();
    const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const currentTime = now.toTimeString().slice(0, 5);
    
    const dayHours = foodBank.operatingHours[currentDay];
    if (!dayHours || dayHours === 'closed') return false;
    
    const [openTime, closeTime] = dayHours.split('-');
    return currentTime >= openTime && currentTime <= closeTime;
  }

  // Check if a food bank is open today
  isOpenToday(foodBank) {
    if (!foodBank.operatingHours) return false;
    
    const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const dayHours = foodBank.operatingHours[currentDay];
    
    return dayHours && dayHours !== 'closed';
  }

  clearCache() {
    this.cache.clear();
  }
}

// Create and export singleton instance
const foodBankService = new FoodBankService();
export default foodBankService;

export { FoodBankService };