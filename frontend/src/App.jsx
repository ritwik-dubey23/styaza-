import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import Footer from './components/Footer';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import OwnerDashboard from './pages/OwnerDashboard';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import SavedPropertiesPage from './pages/SavedPropertiesPage';
import MyVisitsPage from './pages/MyVisitsPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const [toastMessage, setToastMessage] = useState('');

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-surface text-on-surface flex flex-col font-sans transition-colors duration-200">
            
            {/* Single Responsive Navbar with Official Stayza Logo */}
            <Navbar onOpenSearch={() => {}} />

            {/* Main Application Content */}
            <main className="flex-1 pt-16">
              <Routes>
                <Route path="/" element={<HomePage toastMessage={toastMessage} setToastMessage={setToastMessage} />} />
                <Route path="/property/:id" element={<PropertyDetailsPage setToastMessage={setToastMessage} />} />
                <Route path="/owner" element={<OwnerDashboard setToastMessage={setToastMessage} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/saved" element={<SavedPropertiesPage setToastMessage={setToastMessage} />} />
                <Route path="/my-visits" element={<MyVisitsPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage setToastMessage={setToastMessage} />} />
              </Routes>
            </main>

            {/* Rich Responsive Footer */}
            <Footer />

            {/* Mobile Bottom Navigation Bar */}
            <MobileNav />

            {/* Toast Notification */}
            {toastMessage && (
              <Toast
                message={toastMessage}
                onClose={() => setToastMessage('')}
              />
            )}

          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
