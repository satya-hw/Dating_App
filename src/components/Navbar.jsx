import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="absolute top-0 left-0 w-full z-50 px-6 md:px-10 py-5 flex justify-between items-center text-white">

      {/* Logo */}
      <div className="flex items-center group cursor-pointer" onClick={() => navigate("/")}>
        <div className="relative">
          {/* Logo Circle with Enhanced Effects */}
          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 via-red-500 to-pink-600 rounded-full flex items-center justify-center mr-3 shadow-lg shadow-pink-500/30 group-hover:shadow-pink-500/50 transition-all duration-300 group-hover:scale-110 animate-pulse-slow">
            {/* Heart Icon Inside Logo */}
            <svg className="w-6 h-6 text-white animate-heartbeat" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
          
          {/* Glow Effect */}
          <div className="absolute inset-0 w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-full blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
        </div>
        
        {/* App Name with Enhanced Typography */}
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide bg-gradient-to-r from-pink-400 via-red-400 to-pink-400 bg-clip-text text-transparent group-hover:from-pink-300 group-hover:via-red-300 group-hover:to-pink-300 transition-all duration-300">
            3rill for 2's
          </h1>
          <span className="text-xs text-pink-300 font-medium tracking-widest opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            FIND YOUR DATING
          </span>
        </div>
      </div>

      {/* Menu - Hidden on mobile */}
      <div className="hidden lg:flex space-x-8 text-lg font-medium">
        <span className="hover:text-pink-400 cursor-pointer transition-colors">Products</span>
        <span className="hover:text-pink-400 cursor-pointer transition-colors">Learn</span>
        <span className="hover:text-pink-400 cursor-pointer transition-colors">Safety</span>
        <span className="hover:text-pink-400 cursor-pointer transition-colors">Support</span>
        <span className="hover:text-pink-400 cursor-pointer transition-colors">Download</span>
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-4">
        {/* Language Selector */}
        <div className="relative">
          <button 
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="flex items-center space-x-1 hover:text-pink-400 transition-colors"
          >
            <span>🌐</span>
            <span className="hidden md:inline">Language</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {isLanguageOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg py-2">
              <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">English</div>
            </div>
          )}
        </div>

        <button 
          onClick={() => navigate("/login")}
          className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors"
        >
          Log in
        </button>

        {/* Mobile Menu Button */}
        <button className="lg:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

    </div>
  );
}

export default Navbar;