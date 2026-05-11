import { useState } from "react";
import { useNavigate } from "react-router-dom";

// localStorage helper functions
const getLikes = () => JSON.parse(localStorage.getItem("likes")) || {};
const saveLikes = (data) => localStorage.setItem("likes", JSON.stringify(data));

function Home() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const currentUserId = 0; // logged in user (dummy)

  const users = [
    {
      id: 1,
      name: "Sophia",
      age: 26,
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      bio: "Adventure seeker, coffee enthusiast, and dog lover! Looking for someone to explore the world with. ",
      interests: ["Travel", "Photography", "Cooking", "Yoga", "Hiking"],
      location: "3 km away",
      job: "Marketing Manager",
      education: "MBA",
      height: "5'7\"",
      zodiac: "♌ Leo",
      verified: true,
      premium: false
    },
    {
      id: 2,
      name: "Alex",
      age: 29,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: "Tech entrepreneur by day, musician by night. Seeking meaningful connections and great conversations!",
      interests: ["Technology", "Music", "Startups", "Reading", "Gaming"],
      location: "5 km away",
      job: "Software Engineer",
      education: "Computer Science",
      height: "6'1\"",
      zodiac: "♈ Aquarius",
      verified: true,
      premium: true
    },
    {
      id: 3,
      name: "Emma",
      age: 24,
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      bio: "Artist, dreamer, and eternal optimist. Let's create beautiful memories together! ",
      interests: ["Art", "Dancing", "Movies", "Wine", "Fashion"],
      location: "8 km away",
      job: "Graphic Designer",
      education: "Fine Arts",
      height: "5'5\"",
      zodiac: "♓ Pisces",
      verified: false,
      premium: false
    },
    {
      id: 4,
      name: "Marcus",
      age: 31,
      image: "https://randomuser.me/api/portraits/men/47.jpg",
      bio: "Fitness coach and nutrition expert. Health, wellness, and good vibes only! ",
      interests: ["Fitness", "Healthy Living", "Meditation", "Travel", "Cooking"],
      location: "12 km away",
      job: "Personal Trainer",
      education: "Sports Science",
      height: "6'3\"",
      zodiac: "♏ Scorpio",
      verified: true,
      premium: true
    }
  ];

  const handleLike = (targetUser) => {
    const likes = getLikes();

    // Initialize if not exists
    if (!likes[currentUserId]) {
      likes[currentUserId] = [];
    }

    // Add like
    likes[currentUserId].push(targetUser.id);

    saveLikes(likes);

    alert(`You liked ${targetUser.name}`);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleDislike = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const handleSuperLike = () => {
    alert("Super Liked! " + users[currentIndex].name);
    setCurrentIndex((prev) => prev + 1);
  };

  const currentUser = users[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-black text-white">
      
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-xl font-bold">3rill for 2's</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            <button>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="flex pt-20">
        {/* Left Sidebar - Profile Structure */}
        <div className="w-80 bg-gradient-to-b from-black/60 to-black/80 backdrop-blur-xl h-screen fixed left-0 top-20 border-r border-gray-700/50 shadow-2xl">
          
          {/* User Profile Section */}
          <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-pink-500/20">
                  <img 
                    src="https://randomuser.me/api/portraits/men/1.jpg" 
                    alt="User Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-3 border-gray-900 flex items-center justify-center shadow-lg">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                {users[0].verified && (
                  <div className="absolute -top-1 -right-1 w-7 h-7 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 003.976 0 3.066 3.066 0 001.745-.723 3.066 3.066 0 003.976 0L5.345 7.767A6.97 6.97 0 003.455 12.93v6.572l1.811.904a1 1 0 00.894-.893l.893-.892A6.97 6.97 0 0012.93 13.545l-1.811-.904v-6.572a6.97 6.97 0 00-1.89-4.773 3.066 3.066 0 00-3.976 0L3.452 4.349a3.066 3.066 0 00-.723 1.745 3.066 3.066 0 001.745.723l1.047-.524a1 1 0 00.55-.956l1.047.524a1 1 0 00.956.55 1 1 0 00-.524-.956L5.345 10.93A6.97 6.97 0 003.455 12.93v6.572l1.811.904a1 1 0 00.894-.893l.893-.892A6.97 6.97 0 0012.93 13.545l-1.811-.904v-6.572a6.97 6.97 0 00-1.89-4.773 3.066 3.066 0 00-3.976 0L3.452 4.349a3.066 3.066 0 00-.723 1.745 3.066 3.066 0 001.745.723l1.047-.524a1 1 0 00.55-.956l1.047.524a1 1 0 00.956.55 1 1 0 00-.524-.956L5.345 10.93A6.97 6.97 0 003.455 12.93v6.572l1.811.904a1 1 0 00.894-.893l.893-.892A6.97 6.97 0 0012.93 13.545l-1.811-.904v-6.572a6.97 6.97 0 00-1.89-4.773 3.066 3.066 0 00-3.976 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-semibold text-white">John Doe</h3>
                  <span className="text-xl opacity-70">♌</span>
                </div>
                <p className="text-sm text-gray-400 mb-1">28 years old • 6'2"</p>
                <p className="text-sm text-gray-400 mb-2">Software Engineer</p>
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray-400">San Francisco, CA</span>
                </div>
                <div className="flex gap-2">
                  <span className="bg-gradient-to-r from-pink-500/20 to-pink-600/20 px-3 py-1 rounded-full text-xs text-pink-300 border border-pink-500/30">MBA</span>
                  <span className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 px-3 py-1 rounded-full text-xs text-blue-300 border border-blue-500/30">Premium</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Stats */}
          <div className="p-6 border-b border-gray-700/50">
            <div className="space-y-4">
              {/* Main Stats */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-gradient-to-br from-pink-500/10 to-pink-600/10 rounded-xl p-3 border border-pink-500/20">
                  <div className="text-2xl font-bold text-pink-400">284</div>
                  <div className="text-xs text-gray-400 mt-1">Profile Views</div>
                </div>
                <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-xl p-3 border border-purple-500/20">
                  <div className="text-2xl font-bold text-purple-400">156</div>
                  <div className="text-xs text-gray-400 mt-1">Connections</div>
                </div>
                <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl p-3 border border-blue-500/20">
                  <div className="text-2xl font-bold text-blue-400">89</div>
                  <div className="text-xs text-gray-400 mt-1">Likes</div>
                </div>
              </div>
              
              {/* Secondary Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 rounded-xl p-3 border border-yellow-500/20">
                  <div className="text-lg font-bold text-yellow-400">42</div>
                  <div className="text-xs text-gray-400 mt-1">Super Likes</div>
                </div>
                <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-xl p-3 border border-green-500/20">
                  <div className="text-lg font-bold text-green-400">23</div>
                  <div className="text-xs text-gray-400 mt-1">Messages</div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="p-4 space-y-1">
            
            <button 
              onClick={() => navigate("/chats")}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-all duration-200 group relative"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-pink-500/20 to-pink-600/20 flex items-center justify-center group-hover:from-pink-500/30 group-hover:to-pink-600/30 transition-all duration-200">
                <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-gray-300 group-hover:text-white transition-colors duration-200">Messages</span>
              <span className="ml-auto bg-red-500 text-xs px-2 py-1 rounded-full animate-pulse">3</span>
            </button>
            
            <button 
              onClick={() => navigate("/profile")}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500/20 to-purple-600/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-purple-600/30 transition-all duration-200">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-gray-300 group-hover:text-white transition-colors duration-200">Profile</span>
            </button>
            
            <button 
              onClick={() => navigate("/settings")}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-gray-500/20 to-gray-600/20 flex items-center justify-center group-hover:from-gray-500/30 group-hover:to-gray-600/30 transition-all duration-200">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 002.573 1.065c-.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-1.543.94-3.31-.826-2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                </svg>
              </div>
              <span className="text-gray-300 group-hover:text-white transition-colors duration-200">Settings</span>
            </button>
            
            <div className="pt-2">
              <button 
                onClick={() => navigate("/subscription")}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span className="text-white font-semibold">Upgrade to Premium</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 ml-80">
          <div className="flex flex-col items-center justify-center min-h-screen pt-20 pb-24 px-4">
            
            {currentUser ? (
              <div className="relative w-full max-w-md">
                {/* Enhanced Card Stack Effect */}
                <div className="absolute inset-0 w-full h-96 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-blue-500/10 rounded-3xl transform rotate-1 animate-pulse"></div>
                <div className="absolute inset-0 w-full h-96 bg-gradient-to-bl from-purple-500/10 via-pink-500/10 to-blue-500/10 rounded-3xl transform -rotate-1 animate-pulse"></div>
                
                {/* Main Card */}
                <div className="relative bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-700/30">
                  
                  {/* Profile Image */}
                  <div className="relative h-96">
                    <img
                      src={currentUser.image}
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Enhanced Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent"></div>
                    
                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {currentUser.verified && (
                        <div className="bg-blue-500 px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 003.976 0l1.811.904a1 1 0 00.894-.893l.893-.892A6.97 6.97 0 0012.93 13.545l-1.811-.904V-6.572a6.97 6.97 0 00-1.89-4.773 3.066 3.066 0 00-3.976 0L3.452 4.349a3.066 3.066 0 00-.723 1.745 3.066 3.066 0 001.745.723l1.047-.524a1 1 0 00.55-.956l1.047.524a1 1 0 00.956.55 1 1 0 00-.524-.956L5.345 10.93A6.97 6.97 0 003.455 12.93v6.572l1.811.904a1 1 0 00.894-.893l.893-.892A6.97 6.97 0 0012.93 13.545l-1.811-.904V-6.572a6.97 6.97 0 00-1.89-4.773 3.066 3.066 0 00-3.976 0L3.452 4.349a3.066 3.066 0 00-.723 1.745 3.066 3.066 0 001.745.723l1.047-.524a1 1 0 00.55-.956l1.047.524a1 1 0 00.956.55 1 1 0 00-.524-.956L5.345 10.93A6.97 6.97 0 003.455 12.93v6.572l1.811.904a1 1 0 00.894-.893l.893-.892A6.97 6.97 0 0012.93 13.545l-1.811-.904V-6.572a6.97 6.97 0 00-1.89-4.773 3.066 3.066 0 00-3.976 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm font-medium text-white">Verified</span>
                        </div>
                      )}
                      {currentUser.premium && (
                        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="text-sm font-medium text-white">Premium</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Location Badge */}
                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                      <svg className="w-4 h-4 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-white font-medium">{currentUser.location}</span>
                    </div>
                    
                    {/* Enhanced User Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                      <div className="flex items-end justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h2 className="text-3xl font-bold text-white">{currentUser.name}</h2>
                            <span className="text-2xl text-white/80">{currentUser.zodiac}</span>
                          </div>
                          <p className="text-xl text-gray-300 mb-1">{currentUser.age} • {currentUser.height}</p>
                          <p className="text-sm text-gray-400 mb-3">{currentUser.job}</p>
                        </div>
                        <div className="flex gap-2">
                          {currentUser.interests.slice(0, 2).map((interest, index) => (
                            <span key={index} className="bg-pink-500/30 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-white border border-pink-500/30">
                              {interest}
                            </span>
                          ))}
                          {/* Enhanced LIKE Button */}
                          <button 
                            onClick={() => handleLike(currentUser)}
                            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full text-sm transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                          >
                            ❤️ Like
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Enhanced Bio Section */}
                  <div className="p-6 bg-black/30 backdrop-blur-sm">
                    <p className="text-gray-200 leading-relaxed mb-4 text-sm">{currentUser.bio}</p>
                    
                    {/* Enhanced Additional Info Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg border border-gray-700/30">
                        <p className="text-xs text-gray-400 mb-1">Education</p>
                        <p className="text-sm font-medium text-white">{currentUser.education}</p>
                      </div>
                      <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg border border-gray-700/30">
                        <p className="text-xs text-gray-400 mb-1">Relationship Status</p>
                        <p className="text-sm font-medium text-white">Single</p>
                      </div>
                    </div>
                    
                    {/* Enhanced Interest Tags */}
                    <div className="flex flex-wrap gap-2">
                      {currentUser.interests.map((interest, index) => (
                        <span key={index} className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-200 border border-gray-600/30">
                          #{interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">No more profiles!</h2>
                <p className="text-gray-400">Check back later for more connections</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Bottom Action Bar */}
      {currentUser && (
        <div className="fixed bottom-0 left-80 right-0 bg-black/30 backdrop-blur-lg border-t border-gray-700/50">
          <div className="flex justify-center items-center gap-4 p-6">
            
            {/* Rewind Button */}
            <button className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all duration-200 hover:scale-105">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
              </svg>
            </button>

            {/* Dislike Button */}
            <button 
              onClick={handleDislike}
              className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-200 hover:scale-110 shadow-lg shadow-red-500/30"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Super Like Button */}
            <button 
              onClick={handleSuperLike}
              className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-200 hover:scale-110 shadow-lg shadow-blue-500/30"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>

            {/* Like Button */}
            <button 
              onClick={() => handleLike(users[currentIndex])}
              className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-all duration-200 hover:scale-110 shadow-lg shadow-green-500/30"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </button>

            {/* Boost Button */}
            <button className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center hover:bg-purple-600 transition-all duration-200 hover:scale-105">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;