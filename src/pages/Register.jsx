import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    birthMonth: "",
    birthDay: "",
    birthYear: "",
    gender: "",
    interestedIn: "",
    lookingFor: "",
    showGender: false,
    agreeToTerms: false,
    profilePhotos: [],
    // Step 2 fields
    height: "",
    ethnicity: "",
    children: "",
    familyPlans: "",
    homeTown: "",
    work: "",
    religiousBeliefs: "",
    politicalBeliefs: "",
    drinking: "",
    drugs: "",
  });

  const [showMoreLookingFor, setShowMoreLookingFor] = useState(false);
  const [photoPreviews, setPhotoPreviews] = useState([null, null]);
  const [currentStep, setCurrentStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [usernameAvailable, setUsernameAvailable] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    // Validate username if it's being changed
    if (name === "username") {
      validateUsername(value);
    }
  };

  const validateUsername = (username) => {
    // Reset previous validation
    setUsernameError("");
    setUsernameAvailable(null);

    if (!username) {
      setUsernameError("Username is required");
      return false;
    }

    if (username.length < 5) {
      setUsernameError("Username must be at least 5 characters long");
      return false;
    }

    // Check if username contains both letters and numbers
    const hasLetters = /[a-zA-Z]/.test(username);
    const hasNumbers = /[0-9]/.test(username);
    
    if (!hasLetters || !hasNumbers) {
      setUsernameError("Username must contain both letters and numbers");
      return false;
    }

    // Check for unique username (mock validation)
    checkUsernameAvailability(username);
    return true;
  };

  const checkUsernameAvailability = async (username) => {
    // Mock API call to check username availability
    // In real app, this would be an API call
    const mockUsernames = ["john123", "jane456", "admin789", "user123"];
    
    setTimeout(() => {
      if (mockUsernames.includes(username.toLowerCase())) {
        setUsernameError("Username is already taken");
        setUsernameAvailable(false);
      } else {
        setUsernameAvailable(true);
      }
    }, 500);
  };

  const handlePhotoUpload = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newPreviews = [...photoPreviews];
        newPreviews[index] = reader.result;
        setPhotoPreviews(newPreviews);
        
        const newPhotos = [...formData.profilePhotos];
        newPhotos[index] = file;
        setFormData({
          ...formData,
          profilePhotos: newPhotos,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = (index) => {
    // Check if camera is available
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(function(stream) {
          // Create video element to capture
          const video = document.createElement('video');
          video.srcObject = stream;
          video.play();
          
          // Create canvas to capture image
          const canvas = document.createElement('canvas');
          canvas.width = 640;
          canvas.height = 480;
          const context = canvas.getContext('2d');
          
          // Capture image after 3 seconds
          setTimeout(() => {
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = canvas.toDataURL('image/jpeg');
            
            // Update state with captured image
            const newPreviews = [...photoPreviews];
            newPreviews[index] = imageData;
            setPhotoPreviews(newPreviews);

            const newPhotos = [...formData.profilePhotos];
            // Convert data URL to blob
            canvas.toBlob((blob) => {
              newPhotos[index] = blob;
              setFormData({
                ...formData,
                profilePhotos: newPhotos,
              });
            }, 'image/jpeg');
            
            // Stop camera stream
            stream.getTracks().forEach(track => track.stop());
          }, 3000);
          
          // Show countdown modal
          alert('Camera will capture your photo in 3 seconds. Make sure you are in frame!');
        })
        .catch(function(err) {
          console.log("Camera access denied:", err);
          alert('Camera access denied. Please allow camera access or use file upload instead.');
        });
    } else {
      alert('Camera not supported in this browser. Please use file upload instead.');
    }
  };

  const removePhoto = (index) => {
    const newPreviews = [...photoPreviews];
    newPreviews[index] = null;
    setPhotoPreviews(newPreviews);
    
    const newPhotos = [...formData.profilePhotos];
    newPhotos[index] = null;
    setFormData({
      ...formData,
      profilePhotos: newPhotos,
    });
  };

  // Check if all required fields are filled for step 1
  const isStep1Valid = () => {
    const uploadedPhotos = formData.profilePhotos.filter(photo => photo !== null && photo !== undefined);
    return (
      formData.firstName &&
      formData.username &&
      formData.email &&
      formData.password &&
      formData.birthMonth &&
      formData.birthDay &&
      formData.birthYear &&
      formData.gender &&
      formData.interestedIn &&
      formData.lookingFor &&
      formData.agreeToTerms &&
      phoneNumber &&
      uploadedPhotos.length >= 2 &&
      !usernameError &&
      usernameAvailable === true
    );
  };

  // Check if all required fields are filled for step 2
  const isStep2Valid = () => {
    return (
      formData.height &&
      formData.ethnicity &&
      formData.children &&
      formData.familyPlans &&
      formData.homeTown &&
      formData.work &&
      formData.religiousBeliefs &&
      formData.politicalBeliefs &&
      formData.drinking &&
      formData.drugs
    );
  };

  const handleContinue = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else {
      // Check if all step 2 fields are filled before proceeding
      if (!isStep2Valid()) {
        alert('Please fill in all required fields in the "Tell us more about yourself" section.');
        return;
      }
      // Final submission - navigate to face capture instead of home
      console.log(formData); // later connect backend
      navigate("/face-capture");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate that at least 2 photos are uploaded
    const uploadedPhotos = formData.profilePhotos.filter(photo => photo !== null && photo !== undefined);
    if (uploadedPhotos.length < 2) {
      alert('Please upload at least 2 profile photos to continue.');
      return;
    }

    console.log(formData); // later connect backend

    // 👉 redirect to face capture instead of home
    navigate("/face-capture");
  };

  // Generate arrays for date options
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const years = Array.from({ length: 120 }, (_, i) => new Date().getFullYear() - i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 flex flex-col">
      {/* Top Logo */}
      <div className="text-center py-8">
        <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <span className="text-white text-3xl font-bold">D</span>
        </div>
        <h1 className="text-4xl font-bold mb-2 text-gray-900">DATING_APP</h1>
        <p className="text-gray-600">Find love, friendship, and meaningful connections</p>
      </div>

      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="max-w-4xl mx-auto">
          
          {/* Step 1 - Basic Information */}
          {currentStep === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); handleContinue(); }} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-200">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Left Side - Personal Details */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Details</h3>
                  
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First name *"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                      required
                    />
                    
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last name (optional)"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    />
                  </div>

                  {/* Username Field */}
                  <div>
                    <input
                      type="text"
                      name="username"
                      placeholder="Username * (min 5 chars, mix letters & numbers)"
                      value={formData.username}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-gray-50 border transition-all duration-300 text-gray-900 focus:outline-none focus:bg-white ${
                        usernameError 
                          ? 'border-red-500 focus:border-red-500' 
                          : usernameAvailable === true 
                            ? 'border-green-500 focus:border-green-500' 
                            : 'border-gray-300 focus:border-pink-500'
                      }`}
                      required
                    />
                    {usernameError && (
                      <p className="text-red-500 text-sm mt-1">{usernameError}</p>
                    )}
                    {usernameAvailable === true && !usernameError && (
                      <p className="text-green-500 text-sm mt-1">✓ Username is available</p>
                    )}
                    {usernameAvailable === false && (
                      <p className="text-red-500 text-sm mt-1">Username is taken</p>
                    )}
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email *"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                      required
                    />

                    <input
                      type="password"
                      name="password"
                      placeholder="Password *"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                      required
                    />

                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="Phone Number *"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                      required
                    />
                  </div>

                  
                  {/* Date of Birth */}
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Date of birth *</label>
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        name="birthMonth"
                        value={formData.birthMonth}
                        onChange={handleChange}
                        className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-sm text-gray-900"
                        required
                      >
                        <option value="">Month</option>
                        {months.map((month, index) => (
                          <option key={month} value={index + 1}>{month}</option>
                        ))}
                      </select>
                      
                      <select
                        name="birthDay"
                        value={formData.birthDay}
                        onChange={handleChange}
                        className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-sm text-gray-900"
                        required
                      >
                        <option value="">Day</option>
                        {days.map(day => (
                          <option key={day} value={day}>{day}</option>
                        ))}
                      </select>
                      
                      <select
                        name="birthYear"
                        value={formData.birthYear}
                        onChange={handleChange}
                        className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-sm text-gray-900"
                        required
                      >
                        <option value="">Year</option>
                        {years.map(year => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Gender Selection */}
                  <div>
                    <label className="text-sm text-gray-600 mb-3 block">Gender *</label>
                    <div className="space-y-3">
                      <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900">
                        <input
                          type="radio"
                          name="gender"
                          value="woman"
                          checked={formData.gender === "woman"}
                          onChange={handleChange}
                          className="mr-3 text-pink-500 focus:ring-pink-500"
                          required
                        />
                        Woman
                      </label>
                      
                      <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900">
                        <input
                          type="radio"
                          name="gender"
                          value="man"
                          checked={formData.gender === "man"}
                          onChange={handleChange}
                          className="mr-3 text-pink-500 focus:ring-pink-500"
                          required
                        />
                        Man
                      </label>
                    </div>
                    
                    <label className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-pink-500 transition-colors duration-200 mt-3">
                      <input
                        type="checkbox"
                        name="showGender"
                        checked={formData.showGender}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      Show my gender on my profile
                    </label>
                  </div>

                  {/* Interested In */}
                  <div>
                    <label className="text-sm text-gray-600 mb-3 block">Interested in *</label>
                    <div className="space-y-3">
                      <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900">
                        <input
                          type="radio"
                          name="interestedIn"
                          value="men"
                          checked={formData.interestedIn === "men"}
                          onChange={handleChange}
                          className="mr-3 text-pink-500 focus:ring-pink-500"
                          required
                        />
                        Men
                      </label>
                      
                      <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900">
                        <input
                          type="radio"
                          name="interestedIn"
                          value="women"
                          checked={formData.interestedIn === "women"}
                          onChange={handleChange}
                          className="mr-3 text-pink-500 focus:ring-pink-500"
                          required
                        />
                        Women
                      </label>
                      
                      <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900">
                        <input
                          type="radio"
                          name="interestedIn"
                          value="everyone"
                          checked={formData.interestedIn === "everyone"}
                          onChange={handleChange}
                          className="mr-3 text-pink-500 focus:ring-pink-500"
                          required
                        />
                        Everyone
                      </label>
                    </div>
                  </div>

                  {/* Looking For */}
                  <div>
                    <label className="text-base text-gray-600 mb-4 block font-medium">Looking for *</label>

                    {/* More Options Button */}
                    <button
                      type="button"
                      onClick={() => setShowMoreLookingFor(!showMoreLookingFor)}
                      className="flex items-center text-pink-500 hover:text-pink-600 transition-colors duration-200 text-base font-medium mb-4"
                    >
                      <span className="mr-2 text-xl">
                        {showMoreLookingFor ? '−' : '+'}
                      </span>
                      {showMoreLookingFor ? 'Show less' : 'Show options'}
                    </button>

                    {/* Expanded Options - Side by Side */}
                    {showMoreLookingFor && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-pink-200 animate-fadeIn">
                        <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900 p-3 rounded-lg hover:bg-pink-50">
                          <input
                            type="radio"
                            name="lookingFor"
                            value="long_term"
                            checked={formData.lookingFor === "long_term"}
                            onChange={handleChange}
                            className="mr-3 text-pink-500 focus:ring-pink-500"
                            required
                          />
                          <span className="text-base">Long-term relationship</span>
                        </label>
                        
                        <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900 p-3 rounded-lg hover:bg-pink-50">
                          <input
                            type="radio"
                            name="lookingFor"
                            value="short_term"
                            checked={formData.lookingFor === "short_term"}
                            onChange={handleChange}
                            className="mr-3 text-pink-500 focus:ring-pink-500"
                            required
                          />
                          <span className="text-base">Short-term relationship</span>
                        </label>
                        
                        <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900 p-3 rounded-lg hover:bg-pink-50">
                          <input
                            type="radio"
                            name="lookingFor"
                            value="friendship"
                            checked={formData.lookingFor === "friendship"}
                            onChange={handleChange}
                            className="mr-3 text-pink-500 focus:ring-pink-500"
                            required
                          />
                          <span className="text-base">Friendship</span>
                        </label>
                        
                        <label className="flex items-center cursor-pointer hover:text-pink-500 transition-colors duration-200 text-gray-900 p-3 rounded-lg hover:bg-pink-50">
                          <input
                            type="radio"
                            name="lookingFor"
                            value="marriage"
                            checked={formData.lookingFor === "marriage"}
                            onChange={handleChange}
                            className="mr-3 text-pink-500 focus:ring-pink-500"
                            required
                          />
                          <span className="text-base">Dating</span>
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side - Profile Photos */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Profile Photos</h3>
                  <p className="text-pink-500 font-semibold mb-2">* Required</p>
                  <p className="text-gray-600 text-sm mb-6">Add at least 2 photos to get started</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    {[0, 1].map((index) => (
                      <div key={index} className="relative">
                        {photoPreviews[index] ? (
                          <div className="relative group">
                            <img
                              src={photoPreviews[index]}
                              alt={`Profile photo ${index + 1}`}
                              className="w-full h-48 object-cover rounded-lg border-2 border-pink-500/50"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                              <button
                                type="button"
                                onClick={() => removePhoto(index)}
                                className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors duration-200"
                              >
                                ×
                              </button>
                            </div>
                            <div className="absolute top-2 left-2 bg-pink-500 text-white text-xs px-2 py-1 rounded">
                              {index === 1 ? 'Live Photo' : `Photo ${index + 1}`}
                            </div>
                          </div>
                        ) : (
                          <div className="relative">
                            {/* File Upload Input */}
                            <input
                              type="file"
                              id={`photo-${index}`}
                              accept="image/*"
                              onChange={(e) => handlePhotoUpload(e, index)}
                              className="hidden"
                            />
                            
                            {/* Camera Button for second photo */}
                            {index === 1 ? (
                              <button
                                type="button"
                                onClick={() => handleCameraCapture(index)}
                                className="w-full h-48 border-2 border-dashed border-green-500/50 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all duration-300 group flex flex-col items-center justify-center"
                              >
                                <svg className="w-12 h-12 text-green-500 mb-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="text-green-500 text-sm font-medium">Take Live Photo</span>
                                <span className="text-gray-500 text-xs mt-1">Click to capture</span>
                              </button>
                            ) : (
                              <label
                                htmlFor={`photo-${index}`}
                                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-pink-500/50 rounded-lg cursor-pointer hover:border-pink-500 hover:bg-pink-50 transition-all duration-300 group"
                              >
                                <svg className="w-12 h-12 text-pink-500 mb-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                <span className="text-pink-500 text-sm font-medium">Add Photo {index + 1}</span>
                                <span className="text-gray-500 text-xs mt-1">Click to upload</span>
                              </label>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="text-sm font-semibold mb-3  text-gray-900">Photo Guidelines:</h4>
                    <ul className="text-xs text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <span className="text-pink-500 mr-2">•</span>
                        Clear, recent photos of yourself
                      </li>
                      <li className="flex items-start">
                        <span className="text-pink-500 mr-2">•</span>
                        No group photos or children
                      </li>
                      <li className="flex items-start">
                        <span className="text-pink-500 mr-2">•</span>
                        No explicit content
                      </li>
                      <li className="flex items-start">
                        <span className="text-pink-500 mr-2">•</span>
                        Live photos ensure authenticity
                      </li>
                      <li className="flex items-start">
                        <span className="text-pink-500 mr-2">•</span>
                        Photos will be verified
                      </li>
                    </ul>
                  </div>

                  {/* Photo Progress Indicator */}
                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Photo Progress</span>
                      <span>{formData.profilePhotos.filter(photo => photo !== null && photo !== undefined).length}/2</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-pink-500 to-red-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(formData.profilePhotos.filter(photo => photo !== null && photo !== undefined).length / 2) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="mt-8 mb-6">
                <label className="flex items-start text-sm text-gray-600 cursor-pointer hover:text-pink-500 transition-colors duration-200">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="mr-2 mt-1"
                    required
                  />
                  <span className="leading-relaxed text-gray-900">
                    By clicking Create Account, you agree to our Terms, Data Policy and Cookies Policy. 
                    You may receive SMS Notifications from us and can opt out any time.
                  </span>
                </label>
              </div>

              {/* Continue Button - Only shows when step 1 is valid */}
              {isStep1Valid() && (
                <div className="text-center animate-fadeIn">
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="px-12 py-4 rounded-full bg-gradient-to-r from-pink-500 to-red-500 font-semibold text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-pink-500/25"
                  >
                    Continue
                  </button>
                </div>
              )}

              {/* Login Link */}
              <div className="text-center text-sm text-gray-600 mt-6">
                Already have an account? 
                <button 
                  type="button"
                  onClick={() => navigate("/login")}
                  className="text-pink-500 hover:text-pink-600 ml-1 transition-colors duration-200"
                >
                  Log in
                </button>
              </div>

            </form>
          )}

          {/* Step 2 - Additional Information */}
          {currentStep === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); handleContinue(); }} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-200">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Tell us more about yourself</h3>
              <p className="text-center text-pink-500 font-medium mb-6">All fields are required</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Height */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">How tall are you? *</label>
                  <select
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select height</option>
                    <option value="4'10&quot;">4'10"</option>
                    <option value="4'11&quot;">4'11"</option>
                    <option value="5'0&quot;">5'0"</option>
                    <option value="5'1&quot;">5'1"</option>
                    <option value="5'2&quot;">5'2"</option>
                    <option value="5'3&quot;">5'3"</option>
                    <option value="5'4&quot;">5'4"</option>
                    <option value="5'5&quot;">5'5"</option>
                    <option value="5'6&quot;">5'6"</option>
                    <option value="5'7&quot;">5'7"</option>
                    <option value="5'8&quot;">5'8"</option>
                    <option value="5'9&quot;">5'9"</option>
                    <option value="5'10&quot;">5'10"</option>
                    <option value="5'11&quot;">5'11"</option>
                    <option value="6'0&quot;">6'0"</option>
                    <option value="6'1&quot;">6'1"</option>
                    <option value="6'2&quot;">6'2"</option>
                    <option value="6'3&quot;">6'3"</option>
                    <option value="6'4&quot;">6'4"</option>
                    <option value="6'5&quot;">6'5"</option>
                    <option value="6'6&quot;">6'6"</option>
                    <option value="6'7&quot;">6'7"</option>
                    <option value="6'8&quot;">6'8"</option>
                    <option value="6'9&quot;">6'9"</option>
                    <option value="6'10&quot;">6'10"</option>
                    <option value="6'11&quot;">6'11"</option>
                    <option value="7'0&quot;">7'0"</option>
                  </select>
                </div>

                {/* Ethnicity */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">How do you describe your ethnicity? *</label>
                  <select
                    name="ethnicity"
                    value={formData.ethnicity}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select ethnicity</option>
                    <option value="white">White / Caucasian</option>
                    <option value="black">Black / African</option>
                    <option value="hispanic">Hispanic / Latino</option>
                    <option value="asian">Asian</option>
                    <option value="middle_eastern">Middle Eastern</option>
                    <option value="native_american">Native American</option>
                    <option value="pacific_islander">Pacific Islander</option>
                    <option value="mixed">Mixed / Multiple</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Children */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Do you have children? *</label>
                  <select
                    name="children"
                    value={formData.children}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="no">No, I don't have children</option>
                    <option value="yes_living_with">Yes, and they live with me</option>
                    <option value="yes_not_living_with">Yes, but they don't live with me</option>
                    <option value="yes_sometimes">Yes, they stay with me sometimes</option>
                  </select>
                </div>

                {/* Family Plans */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">What are your family plans? *</label>
                  <select
                    name="familyPlans"
                    value={formData.familyPlans}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="want_soon">Want children soon</option>
                    <option value="want_someday">Want children someday</option>
                    <option value="not_sure">Not sure about children</option>
                    <option value="dont_want">Don't want children</option>
                    <option value="already_have">Already have enough children</option>
                  </select>
                </div>

                {/* Home Town */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">What's your home town? *</label>
                  <input
                    type="text"
                    name="homeTown"
                    placeholder="Enter your home town"
                    value={formData.homeTown}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  />
                </div>

                {/* Work */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Where do you work? *</label>
                  <input
                    type="text"
                    name="work"
                    placeholder="Enter your workplace or industry"
                    value={formData.work}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  />
                </div>

                {/* Religious Beliefs */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">What are your religious beliefs? *</label>
                  <select
                    name="religiousBeliefs"
                    value={formData.religiousBeliefs}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="very_religious">Very religious</option>
                    <option value="religious">Religious</option>
                    <option value="somewhat_religious">Somewhat religious</option>
                    <option value="spiritual">Spiritual but not religious</option>
                    <option value="agnostic">Agnostic</option>
                    <option value="atheist">Atheist</option>
                    <option value="not_important">Not important to me</option>
                  </select>
                </div>

                {/* Political Beliefs */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Do you Smoke? *</label>
                  <select
                    name="politicalBeliefs"
                    value={formData.politicalBeliefs}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                {/* Drinking */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Do you drink? *</label>
                  <select
                    name="drinking"
                    value={formData.drinking}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="never">Never</option>
                    <option value="rarely">Rarely</option>
                    <option value="socially">Socially</option>
                    <option value="often">Often</option>
                    <option value="very_often">Very often</option>
                  </select>
                </div>

                {/* Drugs */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Do you use drugs? *</label>
                  <select
                    name="drugs"
                    value={formData.drugs}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:outline-none focus:border-pink-500 focus:bg-white transition-all duration-300 text-gray-900"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="never">Never</option>
                    <option value="past">Used in the past</option>
                    <option value="occasionally">Occasionally</option>
                    <option value="regularly">Regularly</option>
                    <option value="prefer_not_say">Prefer not to say</option>
                  </select>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-8">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-6 py-3 rounded-full border-2 border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-all duration-300"
                >
                  Back
                </button>

                {/* Create Account Button - Always visible */}
                <button
                  type="button"
                  onClick={handleContinue}
                  className="px-12 py-4 rounded-full bg-gradient-to-r from-pink-500 to-red-500 font-semibold text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-pink-500/25"
                >
                  Create Account
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}

export default Register;