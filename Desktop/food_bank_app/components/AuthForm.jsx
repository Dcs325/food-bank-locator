import React, { useState } from 'react';
import authService from '../services/authService';

const AuthForm = ({ onAuthSuccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    streetAddress: '',
    borough: '',
    state: 'NY',
    zipCode: '',
    password: '',
    confirmPassword: ''
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (isRegistering) {
      if (!formData.firstName.trim()) {
        setErrorMessage('First name is required');
        return false;
      }
      if (!formData.lastName.trim()) {
        setErrorMessage('Last name is required');
        return false;
      }
      if (!formData.streetAddress.trim()) {
        setErrorMessage('Street address is required');
        return false;
      }
      if (!formData.borough.trim()) {
        setErrorMessage('Borough is required');
        return false;
      }
      if (!formData.zipCode.trim()) {
        setErrorMessage('ZIP code is required');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setErrorMessage('Passwords do not match');
        return false;
      }
      if (formData.password.length < 6) {
        setErrorMessage('Password must be at least 6 characters');
        return false;
      }
    }
    
    if (!formData.email.trim()) {
      setErrorMessage('Email is required');
      return false;
    }
    if (!formData.password.trim()) {
      setErrorMessage('Password is required');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);

    try {
       let user;
       if (isRegistering) {
         user = await authService.createUserWithEmailAndPassword(formData.email, formData.password, {
           firstName: formData.firstName,
           lastName: formData.lastName,
           streetAddress: formData.streetAddress,
           borough: formData.borough,
           state: formData.state,
           zipCode: formData.zipCode
         });
         // Send email verification after successful registration
         if (user && !user.emailVerified) {
           await authService.sendEmailVerification(user.email);
         }
       } else {
         user = await authService.signInWithEmailAndPassword(formData.email, formData.password);
       }
       onAuthSuccess(user);
     } catch (error) {
       setErrorMessage(error.message);
     } finally {
       setIsLoading(false);
     }
  };

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
    setErrorMessage('');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      streetAddress: '',
      borough: '',
      state: 'NY',
      zipCode: '',
      password: '',
      confirmPassword: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-lg p-8 border-4 border-black">
        <h2 className="text-3xl font-bold text-center text-black mb-8">
          {isRegistering ? 'Register' : 'Sign In'}
        </h2>
        
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-6">
            <p className="text-red-700 text-sm">{errorMessage}</p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {isRegistering ? (
            <>
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="first name"
                    className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="last name"
                    className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                    required
                  />
                </div>
              </div>
              
              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="email address"
                  className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                  required
                />
              </div>
              
              {/* Street Address */}
              <div>
                <input
                  type="text"
                  name="streetAddress"
                  value={formData.streetAddress}
                  onChange={handleInputChange}
                  placeholder="street address"
                  className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                  required
                />
              </div>
              
              {/* Borough, State, ZIP */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <input
                    type="text"
                    name="borough"
                    value={formData.borough}
                    onChange={handleInputChange}
                    placeholder="borough"
                    className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="state"
                    className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="zip code"
                    className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                    maxLength="5"
                    required
                  />
                </div>
              </div>
              
              {/* Password Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="password"
                    className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="confirm password"
                    className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
                  >
                    {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Login Form */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="email address"
                  className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center"
                  required
                />
              </div>
              
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="password"
                  className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:outline-none focus:ring-0 focus:border-black text-center pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </>
          )}
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-500 text-white py-3 px-6 rounded-2xl hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg"
          >
            {isLoading ? 'Please wait...' : (isRegistering ? 'Register' : 'Sign In')}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <button
            onClick={toggleForm}
            className="text-blue-500 hover:text-blue-600 text-sm font-medium"
          >
            {isRegistering ? 'Already have an account? Sign in' : 'Need an account? Register'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;