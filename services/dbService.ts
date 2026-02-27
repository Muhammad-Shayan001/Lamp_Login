// REFACTORED TO USE MONGODB BACKEND
// Matches the previous interface so components don't break

const API_URL = 'http://localhost:5000/api';

// Types for database operations
export interface BirthdayWishRecord {
  $id?: string;
  recipientName: string;
  senderName: string;
  wish: string;
  message: string;
  specialMessages?: string[];
  createdAt?: string;
}

export interface UserMessage {
  $id?: string;
  text: string;
  timestamp?: string;
}

export interface UserWishlist {
  $id?: string;
  selectedWishes: string[];
  customWish?: string;
  timestamp?: string;
}

/**
 * Save a birthday wish to MongoDB
 */
export const saveBirthdayWish = async (wish: BirthdayWishRecord): Promise<BirthdayWishRecord> => {
  try {
    const response = await fetch(`${API_URL}/wishes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(wish),
    });
    if (!response.ok) throw new Error('Failed to save wish to MongoDB');
    return await response.json();
  } catch (error) {
    console.error('Error saving birthday wish:', error);
    throw error;
  }
};

/**
 * Get all birthday wishes
 */
export const getAllBirthdayWishes = async (): Promise<BirthdayWishRecord[]> => {
  try {
    const response = await fetch(`${API_URL}/wishes`);
    if (!response.ok) throw new Error('Failed to fetch wishes');
    return await response.json();
  } catch (error) {
    console.error('Error fetching birthday wishes:', error);
    throw error;
  }
};

// Placeholder - MongoDB implementation optional
export const getBirthdayWishesByRecipient = async (recipientName: string): Promise<BirthdayWishRecord[]> => {
  // Not implemented in this simple server yet, returning empty
  return [];
};

export const updateBirthdayWish = async (docId: string, updates: Partial<BirthdayWishRecord>): Promise<BirthdayWishRecord> => {
   // Placeholder
   return {} as BirthdayWishRecord;
};

export const deleteBirthdayWish = async (docId: string): Promise<void> => {
  // Placeholder
};

/**
 * Save a user message to MongoDB
 */
export const saveUserMessage = async (message: UserMessage): Promise<UserMessage> => {
  try {
    const response = await fetch(`${API_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });
    
    if (!response.ok) {
        // If server is not running, log it
        throw new Error('Server not responding (Is backend running on port 5000?)');
    }

    return await response.json();
  } catch (error) {
    console.error('Error saving user message:', error);
    throw error;
  }
};

/**
 * Save a user wishlist to MongoDB
 */
export const saveWishlist = async (wishlist: UserWishlist): Promise<UserWishlist> => {
  try {
    const response = await fetch(`${API_URL}/wishlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(wishlist),
    });
    
    if (!response.ok) {
        throw new Error('Server not responding (Is backend running on port 5000?)');
    }

    return await response.json();
  } catch (error) {
    console.error('Error saving wishlist:', error);
    throw error;
  }
};

/**
 * Track a visit to the site
 */
export const trackVisit = async (): Promise<void> => {
  try {
    // Generate or retrieve a unique ID for this browser
    let visitorId = localStorage.getItem('visitor_id');
    
    if (!visitorId) {
       // Fallback for random ID if crypto is not available
       visitorId = 'user_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
       localStorage.setItem('visitor_id', visitorId);
    }

    const response = await fetch(`${API_URL}/visit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        visitorId,
        userAgent: navigator.userAgent 
      }),
    });
    
    if (response.ok) {
        const data = await response.json();
        // console.log("Visit tracked:", data.label); 
    }
  } catch (error) {
    // Fail silently, don't block app, and don't spam console
    // console.warn('Backend tracking unavailable (is server:5000 running?)');
  }
};

export default {
  saveBirthdayWish,
  getAllBirthdayWishes,
  saveUserMessage,
  saveWishlist,
  trackVisit,
};
