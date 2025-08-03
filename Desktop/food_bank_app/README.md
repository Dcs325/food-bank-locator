# Food Bank Finder - Modular React App

A modular web-based React application for finding local food banks. This app has been refactored from a monolithic structure into a clean, maintainable modular architecture.

## 🏗️ Project Structure

```
food_bank_app/
├── components/
│   ├── AuthForm.js          # Authentication form component
│   ├── Dashboard.js         # Main dashboard after login
│   └── FoodBankCard.js      # Individual food bank display card
├── services/
│   └── authService.js       # Authentication service with mock Firebase
├── data/
│   └── foodBanksData.js     # Food bank data and filtering utilities
├── hooks/
│   └── useAuth.js           # Custom hook for authentication state
├── main.js                  # Main App component (now modular)
├── package.json             # Project dependencies and scripts
└── README.md               # This file
```

## 🔧 Modular Architecture Benefits

### **Separation of Concerns**
- **Components**: UI components are isolated and reusable
- **Services**: Business logic separated from UI
- **Data**: Data management and utilities in dedicated modules
- **Hooks**: Custom React hooks for state management

### **Maintainability**
- Each module has a single responsibility
- Easy to test individual components
- Simple to add new features or modify existing ones
- Clear dependency structure

### **Reusability**
- Components can be easily reused across the app
- Services can be imported where needed
- Hooks provide shared state logic

## 📦 Key Modules

### Components
- **AuthForm**: Handles user login and registration
- **Dashboard**: Main interface showing food banks
- **FoodBankCard**: Displays individual food bank information

### Services
- **authService**: Mock authentication with Firebase-like API

### Data
- **foodBanksData**: Static food bank data and filtering functions

### Hooks
- **useAuth**: Custom hook managing authentication state

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## 🔐 Authentication

The app uses a mock authentication service. For testing:
- **Email**: test@example.com
- **Password**: password123

## 🎨 Styling

The app uses Tailwind CSS for styling with support for:
- Responsive design
- Dark mode
- Modern UI components

## 🔄 Migration from Monolithic

This app was successfully modularized from a single 243-line file into:
- 6 separate modules
- Clear separation of concerns
- Improved maintainability
- Better code organization

The refactoring maintained all original functionality while significantly improving code structure and maintainability.