import { useState, useEffect } from 'react';
import authService from '../services/authService';

const useAuth = () => {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const subscriber = () => {
      const currentUser = authService.currentUser;
      setUser(currentUser);
      if (currentUser) {
        console.log('User logged in:', currentUser.email);
      }
      if (initializing) setInitializing(false);
    };

    subscriber(); // Initial check
    const interval = setInterval(subscriber, 1000); // Check every second for demo purposes

    // Clean up
    return () => clearInterval(interval);
  }, [initializing]);

  return { user, initializing, setUser };
};

export default useAuth;