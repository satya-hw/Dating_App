import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();
  const [onlineStatus, setOnlineStatus] = useState(true);
  const [showDistance, setShowDistance] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [age, setAge] = useState(25);
  const [activeSection, setActiveSection] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editProfileCount, setEditProfileCount] = useState(() => {
    return parseInt(localStorage.getItem("editProfileCount") || "0");
  });

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDeleteAccount = () => {
    // Clear all user data
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("darkMode");
    localStorage.removeItem("preferences");
    localStorage.removeItem("editProfileCount");
    
    // Navigate to landing page
    navigate("/");
  };

  const handleEditProfile = () => {
    const currentCount = parseInt(localStorage.getItem("editProfileCount") || "0");
    
    if (currentCount >= 2) {
      alert("⚠️ You have reached the maximum limit of 2 profile edits. Profile editing is now locked.");
      return;
    }
    
    // Allow edit and increment counter
    const newCount = currentCount + 1;
    setEditProfileCount(newCount);
    localStorage.setItem("editProfileCount", newCount.toString());
    
    // Navigate to profile page
    navigate("/profile");
  };

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", newDarkMode);
    
    // Apply dark mode to document
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Check for saved dark mode preference on mount
  React.useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true";
    if (savedDarkMode !== darkMode) {
      setDarkMode(savedDarkMode);
      if (savedDarkMode) {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white' 
        : 'bg-gradient-to-br from-pink-900 via-purple-900 to-black text-white'
    }`}>
      
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate("/home")}
              className="p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold">Settings</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-8 px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* Account Section */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection('account')}
            >
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                Account
              </h2>
              <svg className={`w-5 h-5 transition-transform ${activeSection === 'account' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {activeSection === 'account' && (
              <div className="mt-4 space-y-3">
                <button 
                  onClick={handleEditProfile}
                  disabled={editProfileCount >= 2}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                    editProfileCount >= 2 
                      ? 'bg-gray-800/30 cursor-not-allowed opacity-50' 
                      : 'bg-gray-800/50 hover:bg-gray-800/70'
                  }`}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Edit Profile</span>
                    <span className="text-xs text-gray-400">
                      {editProfileCount >= 2 
                        ? "Maximum limit reached" 
                        : `${2 - editProfileCount} edits remaining`
                      }
                    </span>
                  </div>
                  <svg className={`w-5 h-5 ${editProfileCount >= 2 ? 'text-gray-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors">
                  <span>Change Password</span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-between p-3 bg-red-500/20 rounded-lg hover:bg-red-500/30 transition-colors text-red-400"
                >
                  <span>Logout</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Privacy Section */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection('privacy')}
            >
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                Privacy
              </h2>
              <svg className={`w-5 h-5 transition-transform ${activeSection === 'privacy' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {activeSection === 'privacy' && (
              <div className="mt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Show Online Status</p>
                    <p className="text-sm text-gray-400">Let others see when you're online</p>
                  </div>
                  <button
                    onClick={() => setOnlineStatus(!onlineStatus)}
                    className={`w-12 h-6 rounded-full transition-colors ${onlineStatus ? 'bg-pink-500' : 'bg-gray-600'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${onlineStatus ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Show Distance</p>
                    <p className="text-sm text-gray-400">Display distance in profiles</p>
                  </div>
                  <button
                    onClick={() => setShowDistance(!showDistance)}
                    className={`w-12 h-6 rounded-full transition-colors ${showDistance ? 'bg-pink-500' : 'bg-gray-600'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${showDistance ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Preferences Section */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection('preferences')}
            >
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                Preferences
              </h2>
              <svg className={`w-5 h-5 transition-transform ${activeSection === 'preferences' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {activeSection === 'preferences' && (
              <div className="mt-4 space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium">Preferred Age Range</p>
                    <span className="text-pink-400 font-semibold">{age} years</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="60"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>18</span>
                    <span>60</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Notifications Section */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection('notifications')}
            >
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                Notifications
              </h2>
              <svg className={`w-5 h-5 transition-transform ${activeSection === 'notifications' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {activeSection === 'notifications' && (
              <div className="mt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-gray-400">Get notified about new matches</p>
                  </div>
                  <button
                    onClick={() => setNotifications(!notifications)}
                    className={`w-12 h-6 rounded-full transition-colors ${notifications ? 'bg-pink-500' : 'bg-gray-600'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* App Settings Section */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection('app')}
            >
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                App Settings
              </h2>
              <svg className={`w-5 h-5 transition-transform ${activeSection === 'app' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {activeSection === 'app' && (
              <div className="mt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-gray-400">Use dark theme throughout app</p>
                  </div>
                  <button
                    onClick={toggleDarkMode}
                    className={`w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-pink-500' : 'bg-gray-600'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Danger Zone */}
          <div className="bg-red-500/10 backdrop-blur-lg rounded-2xl p-6 border border-red-500/30">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection('danger')}
            >
              <h2 className="text-xl font-semibold flex items-center gap-3 text-red-400">
                <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                Danger Zone
              </h2>
              <svg className={`w-5 h-5 text-red-400 transition-transform ${activeSection === 'danger' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {activeSection === 'danger' && (
              <div className="mt-4 space-y-4">
                <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/30">
                  <p className="text-red-400 mb-3">Permanently delete your account and all data</p>
                  <button 
                    onClick={() => setShowDeleteModal(true)}
                    className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg transition-colors"
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: linear-gradient(to right, #ec4899, #f43f5e);
          border-radius: 50%;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: linear-gradient(to right, #ec4899, #f43f5e);
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl p-6 max-w-md w-full border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-red-400">Delete Account</h3>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-300">
                Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently lost.
              </p>
              
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                <p className="text-sm text-red-400">
                  <strong>Warning:</strong> This will permanently delete:
                </p>
                <ul className="text-sm text-red-300 mt-2 space-y-1">
                  <li> Your profile information</li>
                  <li> All matches and conversations</li>
                  <li> Account settings and preferences</li>
                  <li> All stored data</li>
                </ul>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={handleDeleteAccount}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Yes, Delete Account
                </button>
                <button 
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;