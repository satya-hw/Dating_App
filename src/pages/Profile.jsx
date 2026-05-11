import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  
  // Mock user data - in real app, this would come from auth context or API
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    age: 28,
    height: "6'2\"",
    location: "San Francisco, CA",
    job: "Software Engineer",
    education: "MBA",
    bio: "Tech entrepreneur by day, musician by night. Seeking meaningful connections and great conversations!",
    interests: ["Technology", "Music", "Startups", "Reading", "Gaming"],
    zodiac: "Leo",
    verified: true,
    premium: true,
    profileImage: "https://randomuser.me/api/portraits/men/1.jpg"
  });

  const [showPhotoOptions, setShowPhotoOptions] = useState(false);
  const [profileCompletion, setProfileCompletion] = useState(0);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({...user});

  // Calculate profile completion percentage
  const calculateProfileCompletion = (userData) => {
    const requiredFields = [
      'name',
      'email', 
      'phone',
      'age',
      'height',
      'location',
      'job',
      'education',
      'bio',
      'interests',
      'zodiac'
    ];
    
    const optionalFields = [
      'verified',
      'premium'
    ];
    
    let completedFields = 0;
    let totalFields = requiredFields.length;
    
    // Check required fields
    requiredFields.forEach(field => {
      if (userData[field]) {
        if (Array.isArray(userData[field])) {
          if (userData[field].length > 0) completedFields++;
        } else if (typeof userData[field] === 'string') {
          if (userData[field].trim().length > 0) completedFields++;
        } else {
          completedFields++;
        }
      }
    });
    
    // Check optional fields (bonus points)
    optionalFields.forEach(field => {
      if (userData[field]) {
        completedFields += 0.5; // 5% bonus for each optional field
        totalFields += 0.5;
      }
    });
    
    // Check if profile image is the default one
    if (userData.profileImage && !userData.profileImage.includes('randomuser.me')) {
      completedFields += 0.5;
      totalFields += 0.5;
    }
    
    return Math.round((completedFields / totalFields) * 100);
  };

  // Update profile completion when user data changes
  useEffect(() => {
    const completion = calculateProfileCompletion(user);
    setProfileCompletion(completion);
  }, [user]);

  // Update edit form data when user data changes
  useEffect(() => {
    setEditFormData({...user});
  }, [user]);

  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
    if (!isEditMode) {
      setEditFormData({...user});
    }
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInterestsChange = (e) => {
    const interests = e.target.value.split(',').map(i => i.trim()).filter(i => i);
    setEditFormData(prev => ({
      ...prev,
      interests
    }));
  };

  const handleSaveProfile = () => {
    setUser(editFormData);
    setIsEditMode(false);
  };

  const handleCancelEdit = () => {
    setEditFormData({...user});
    setIsEditMode(false);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser(prev => ({
          ...prev,
          profileImage: reader.result
        }));
        setShowPhotoOptions(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = async () => {
    try {
      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      });
      
      // Create video element for camera preview
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();
      
      // Create canvas to capture image
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 480;
      const context = canvas.getContext('2d');
      
      // Wait for video to load
      video.onloadedmetadata = () => {
        setTimeout(() => {
          // Draw video frame to canvas
          context.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          // Convert canvas to image
          const imageData = canvas.toDataURL('image/jpeg');
          setUser(prev => ({
            ...prev,
            profileImage: imageData
          }));
          
          // Stop camera stream
          stream.getTracks().forEach(track => track.stop());
          setShowPhotoOptions(false);
        }, 1000); // Give user 1 second to pose
      };
    } catch (error) {
      console.error('Camera access denied:', error);
      alert('Camera access denied. Please allow camera access to capture photo.');
    }
  };

  const handleLogout = () => {
    // Clear user session/data
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    
    // Navigate to login page
    navigate("/login");
  };

  const openPhotoOptions = () => {
    setShowPhotoOptions(true);
  };

  const closePhotoOptions = () => {
    setShowPhotoOptions(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-black text-white">
      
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
            <h1 className="text-xl font-bold">My Profile</h1>
          </div>
          
          <button 
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-8 px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* Profile Header */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div 
                  onClick={openPhotoOptions}
                  className="cursor-pointer group"
                >
                  {/* Circular Progress Indicator */}
                  <div className="relative w-32 h-32">
                    <svg className="absolute inset-0 w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="4"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="url(#gradient)"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 60}`}
                        strokeDashoffset={`${2 * Math.PI * 60 * (1 - profileCompletion / 100)}`}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ec4899" />
                          <stop offset="100%" stopColor="#f43f5e" />
                        </linearGradient>
                      </defs>
                    </svg>
                    
                    {/* Profile Image */}
                    <div className="absolute inset-2 rounded-full overflow-hidden">
                      <img 
                        src={user.profileImage}
                        alt="Profile" 
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    
                    {/* Percentage Badge */}
                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-red-500 rounded-full w-12 h-12 flex items-center justify-center border-2 border-black">
                      <span className="text-xs font-bold text-white">{profileCompletion}%</span>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full border-2 border-black flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              
              <div className="flex-1">
                {isEditMode ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      name="name"
                      value={editFormData.name}
                      onChange={handleEditFormChange}
                      className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                      placeholder="Name"
                    />
                    <div className="flex gap-3">
                      <input
                        type="number"
                        name="age"
                        value={editFormData.age}
                        onChange={handleEditFormChange}
                        className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                        placeholder="Age"
                      />
                      <input
                        type="text"
                        name="height"
                        value={editFormData.height}
                        onChange={handleEditFormChange}
                        className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                        placeholder="Height"
                      />
                    </div>
                    <input
                      type="text"
                      name="job"
                      value={editFormData.job}
                      onChange={handleEditFormChange}
                      className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                      placeholder="Job"
                    />
                    <input
                      type="text"
                      name="education"
                      value={editFormData.education}
                      onChange={handleEditFormChange}
                      className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                      placeholder="Education"
                    />
                    <input
                      type="email"
                      name="email"
                      value={editFormData.email}
                      onChange={handleEditFormChange}
                      className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                      placeholder="Email"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={editFormData.phone}
                      onChange={handleEditFormChange}
                      className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                      placeholder="Phone Number"
                    />
                    <input
                      type="text"
                      name="location"
                      value={editFormData.location}
                      onChange={handleEditFormChange}
                      className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                      placeholder="Location"
                    />
                    <div className="flex gap-3">
                      <input
                        type="text"
                        name="zodiac"
                        value={editFormData.zodiac}
                        onChange={handleEditFormChange}
                        className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                        placeholder="Zodiac Sign"
                      />
                      <select
                        name="verified"
                        value={editFormData.verified ? 'true' : 'false'}
                        onChange={handleEditFormChange}
                        className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                      >
                        <option value="true">Verified</option>
                        <option value="false">Not Verified</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-bold">{user.name}</h2>
                      <span className="text-2xl">{user.zodiac}</span>
                      {user.premium && (
                        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 px-3 py-1 rounded-full flex items-center gap-1">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="text-sm font-medium text-white">Premium</span>
                        </div>
                      )}
                    </div>
                    <p className="text-lg text-gray-300 mb-1">{user.age} years old</p>
                    <p className="text-lg text-gray-300 mb-1">{user.height}</p>
                    <p className="text-lg text-gray-300 mb-1">{user.job}</p>
                    <p className="text-lg text-gray-300 mb-1">{user.education}</p>
                    <p className="text-lg text-gray-300 mb-1">{user.email}</p>
                    <p className="text-lg text-gray-300 mb-1">{user.phone}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <svg className="w-4 h-4 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300">{user.location}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <h3 className="text-xl font-semibold mb-3">About Me</h3>
            {isEditMode ? (
              <textarea
                name="bio"
                value={editFormData.bio}
                onChange={handleEditFormChange}
                className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none resize-none"
                rows="4"
                placeholder="Tell us about yourself..."
              />
            ) : (
              <p className="text-gray-300 leading-relaxed">{user.bio}</p>
            )}
          </div>

          {/* Interests Section */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <h3 className="text-xl font-semibold mb-3">Interests</h3>
            {isEditMode ? (
              <input
                type="text"
                value={editFormData.interests.join(', ')}
                onChange={handleInterestsChange}
                className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none"
                placeholder="Enter interests separated by commas..."
              />
            ) : (
              <div className="flex flex-wrap gap-2">
                {user.interests.map((interest, index) => (
                  <span key={index} className="bg-pink-500/20 px-4 py-2 rounded-full text-pink-300">
                    #{interest}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Account Details */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-800">
            <h3 className="text-xl font-semibold mb-3">Account Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Email</span>
                <span className="text-white">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Member Since</span>
                <span className="text-white">January 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Account Type</span>
                <span className="text-white">{user.premium ? 'Premium' : 'Free'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Verification Status</span>
                <span className="text-white">{user.verified ? 'Verified' : 'Not Verified'}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            {isEditMode ? (
              <>
                <button 
                  onClick={handleSaveProfile}
                  className="flex-1 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  Save Profile
                </button>
                <button 
                  onClick={handleCancelEdit}
                  className="flex-1 bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button 
                onClick={handleEditToggle}
                className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition-colors"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Photo Options Modal */}
      {showPhotoOptions && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl p-6 max-w-sm w-full border border-gray-800">
            <h3 className="text-xl font-semibold mb-4">Change Profile Photo</h3>
            
            <div className="space-y-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <div className="text-left">
                  <p className="font-medium">Upload Photo</p>
                  <p className="text-sm text-gray-400">Choose from your device</p>
                </div>
              </button>
              
              <button
                onClick={handleCameraCapture}
                className="w-full flex items-center gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="text-left">
                  <p className="font-medium">Take Photo</p>
                  <p className="text-sm text-gray-400">Use your camera</p>
                </div>
              </button>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={closePhotoOptions}
                className="flex-1 bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="camera"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
}

export default Profile;