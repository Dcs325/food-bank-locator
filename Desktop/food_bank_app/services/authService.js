// Authentication service with mock Firebase functionality including email verification
const mockAuth = {
  currentUser: null,
  verifiedEmails: new Set(['test@example.com', 'danielsylvester@pursuit.org']), // Mock verified emails storage
  pendingVerifications: new Map(), // Store pending verification codes
  
  // A mock function for creating a user
  createUserWithEmailAndPassword: (email, password, userData = {}) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email.includes('@') && password.length >= 6) {
          console.log(`User created with email: ${email}`);
          const user = { 
            email, 
            uid: 'user123', 
            emailVerified: mockAuth.verifiedEmails.has(email),
            firstName: userData.firstName || '',
            lastName: userData.lastName || '',
            streetAddress: userData.streetAddress || '',
            borough: userData.borough || '',
            state: userData.state || 'NY',
            zipCode: userData.zipCode || ''
          };
          mockAuth.currentUser = user;
          resolve(user);
        } else {
          reject({ code: 'auth/invalid-email', message: 'Invalid email or password' });
        }
      }, 1000);
    });
  },
  
  // A mock function for signing in a user
  signInWithEmailAndPassword: (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Accept multiple test accounts for development
        const validAccounts = {
          'test@example.com': { password: 'password123', firstName: 'Test', lastName: 'User', zipCode: '11226' },
          'danielsylvester@pursuit.org': { password: 'Brit123', firstName: 'Daniel', lastName: 'Sylvester', zipCode: '11236' }
        };
        
        const account = validAccounts[email];
        if (account && password === account.password) {
          console.log(`User signed in with email: ${email}`);
          const user = { 
            email, 
            uid: 'user123', 
            emailVerified: mockAuth.verifiedEmails.has(email),
            firstName: account.firstName,
            lastName: account.lastName,
            streetAddress: '123 Test St',
            borough: 'Brooklyn',
            state: 'NY',
            zipCode: account.zipCode
          };
          mockAuth.currentUser = user;
          resolve(user);
        } else {
          reject({ code: 'auth/wrong-password', message: 'Invalid credentials' });
        }
      }, 1000);
    });
  },
  
  // Mock function to send email verification
  sendEmailVerification: () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mockAuth.currentUser) {
          const verificationCode = Math.random().toString(36).substring(2, 8).toUpperCase();
          mockAuth.pendingVerifications.set(mockAuth.currentUser.email, verificationCode);
          console.log(`Email verification sent to ${mockAuth.currentUser.email}`);
          console.log(`Mock verification code: ${verificationCode}`);
          resolve();
        } else {
          reject({ code: 'auth/no-user', message: 'No user signed in' });
        }
      }, 1000);
    });
  },
  
  // Mock function to verify email with code
  verifyEmailWithCode: (code) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mockAuth.currentUser) {
          const expectedCode = mockAuth.pendingVerifications.get(mockAuth.currentUser.email);
          if (code === expectedCode) {
            mockAuth.verifiedEmails.add(mockAuth.currentUser.email);
            mockAuth.currentUser.emailVerified = true;
            mockAuth.pendingVerifications.delete(mockAuth.currentUser.email);
            console.log(`Email verified for ${mockAuth.currentUser.email}`);
            resolve();
          } else {
            reject({ code: 'auth/invalid-code', message: 'Invalid verification code' });
          }
        } else {
          reject({ code: 'auth/no-user', message: 'No user signed in' });
        }
      }, 1000);
    });
  },
  
  // A mock function for signing out a user
  signOut: () => {
    console.log('User signed out');
    mockAuth.currentUser = null;
  },
};

export default mockAuth;