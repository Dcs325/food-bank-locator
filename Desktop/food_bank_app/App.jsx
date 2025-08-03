import React from 'react';
import AuthForm from './components/AuthForm.jsx';
import Dashboard from './components/Dashboard.jsx';
import EmailVerification from './components/EmailVerification.jsx';
import useAuth from './hooks/useAuth.js';

// This component is a modular web-based React application for a food bank finder.
// It has been converted from a React Native app to be runnable in a browser environment.
// Styling is handled entirely with Tailwind CSS.
// The app is now organized into separate components, services, and hooks for better maintainability.

const App = () => {
  const { user, initializing, setUser } = useAuth();

  const handleAuthSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
  };

  const handleSignOut = () => {
    setUser(null);
  };

  if (initializing) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-lg text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  // If a user is logged in but email not verified, show verification screen
  if (user && !user.emailVerified) {
    return (
      <EmailVerification 
        user={user} 
        onVerificationSuccess={() => {
          // Refresh user state after verification
          setUser({ ...user, emailVerified: true });
        }} 
      />
    );
  }

  // If a user is logged in and verified, show the main dashboard
  if (user && user.emailVerified) {
    return <Dashboard user={user} onSignOut={handleSignOut} />;
  }

  // If no user is logged in, show the authentication form
  return <AuthForm onAuthSuccess={handleAuthSuccess} />;
};

export default App;