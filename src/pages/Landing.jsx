import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { useState } from "react";




function Landing() {
  const navigate = useNavigate();
  const [showAgeModal, setShowAgeModal] = useState(false);

  const handleCreateAccount = () => {
    setShowAgeModal(true);
  };

  const handleAgeConfirmation = (isOver18) => {
    setShowAgeModal(false);
    if (isOver18) {
      navigate("/register");
    }
  };

  return (
    <>
      {/* Landing Section */}
      <div className="relative h-screen w-full overflow-hidden animate-highlight bg-black">
        {/* Navbar */}
        <Navbar />
     

      {/* Background Image Grid - Phone Style */}
      <div className="absolute inset-0">
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 h-full transform -rotate-6 scale-125 origin-top-left p-8">
          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight"
            style={{
              backgroundImage: "url('data:image/jpeg;base64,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')",
            }}
          ></div>

          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight"
            style={{
              backgroundImage: "url('https://tse1.mm.bing.net/th/id/OIP.x11Z_4B8Z4GjvTYG3VQwrwHaE7?pid=Api&rs=1&c=1&qlt=95&w=177&h=117')",
            }}
          ></div>

          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight hidden md:block"
            style={{
              backgroundImage: "url('https://tse1.mm.bing.net/th/id/OIP.uLwQ0BaHRYRYbCGBZneq6AHaFc?pid=Api&rs=1&c=1&qlt=95&w=152&h=112')",
            }}
          ></div>
          
          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight hidden md:block"
            style={{
              backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6QC9E_3j7TlBr-o4_qR5zaZAqg5KXDnVISg&s')",
            }}
          ></div>

          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight hidden lg:block"
            style={{
              backgroundImage: "url('https://tse1.mm.bing.net/th/id/OIP.7-4qGgnH4nzMSW-tJFAJ4AHaEl?pid=Api&rs=1&c=1&qlt=95&w=154&h=95')",
            }}
          ></div>

          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight hidden lg:block"
            style={{
              backgroundImage: "url('https://www.shutterstock.com/image-photo/couple-lakeshore-men-woman-watching-sunrise-1580184997?trackingId=d2d45f6d-cf42-4fe8-b705-80d415b9295a&listId=searchResults')",
            }}
          ></div>

          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight hidden lg:block"
            style={{
              backgroundImage: "url('data:image/jpeg;base64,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')",
            }}
          ></div>
          
          <div
            className="bg-cover bg-center border-4 border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-highlight hidden lg:block"
            style={{
              backgroundImage: "url('https://tse1.mm.bing.net/th/id/OIP.IKQ-9f8mN04y0LHA65RfZwHaE7?pid=Api&rs=1&c=1&qlt=95&w=177&h=117  ')",
              animation: "fadeInOut 8s infinite ease-in-out 5s",
            }}
          ></div>

          <div
            className="bg-cover bg-center hidden md:block animate-pulse"
            style={{
              backgroundImage: "url('https://tse1.mm.bing.net/th/id/OIP.uZgHYzPthYjHkqH0utQAVwHaE8?pid=Api&rs=1&c=1&qlt=95&w=156&h=104')",
            }}
          ></div>

          <div
            className="bg-cover bg-center hidden md:block animate-pulse"
            style={{
              backgroundImage: "url('https://tse1.mm.bing.net/th/id/OIP.7-4qGgnH4nzMSW-tJFAJ4AHaEl?pid=Api&rs=1&c=1&qlt=95&w=173&h=107')",
            }}
          ></div>

          <div
            className="bg-cover bg-center hidden md:block animate-pulse"
            style={{
              backgroundImage: "url('https://tse1.mm.bing.net/th/id/OIP.UeDocoYxUgDOKQib1wcgoQHaE8?pid=Api&rs=1&c=1&qlt=95&w=174&h=116')",
              animation: "fadeInOut 8s infinite ease-in-out 5s",
            }}
          ></div>
        </div>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">

        <div className="mb-4 animate-float">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center animate-heartbeat shadow-lg shadow-pink-500/50">
            <span className="text-white text-2xl font-bold">3 & 2's</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 animate-float">
          Start something epic.
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-md animate-float" style={{animationDelay: "0.5s"}}>
          Match. Chat. Date. Meet new people and find your special someone.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-float" style={{animationDelay: "1s"}}>
          <button
            onClick={handleCreateAccount}
            className="px-10 py-4 rounded-full text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-red-500 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-pink-500/25 animate-heartbeat"
          >
            Create account
          </button>
          
          <button onClick={() => navigate("/login")}
          className="px-10 py-4 rounded-full text-lg font-semibold text-white border-2 border-white hover:bg-white hover:text-black transition-all duration-300">
            Log in
          </button>
        </div>

        <div className="mt-12 flex flex-col items-center animate-float" style={{animationDelay: "1.5s"}}>
          <p className="text-sm text-gray-400 mb-2">By continuing, you agree to our</p>
          <div className="flex gap-4 text-sm text-gray-400">
            <span className="hover:text-white cursor-pointer transition">Terms</span>
            <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
          </div>
        </div>

      </div>
    </div>

      {/* Age Verification Modal */}
      {showAgeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl transform transition-all duration-300 scale-100">
            {/* Modal Header */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Age Verification</h2>
              <p className="text-gray-600">Are you 18 years or older?</p>
            </div>

            {/* Modal Content */}
            <div className="text-center mb-6">
              <p className="text-gray-700 mb-4">
                This platform contains adult content and is only available for users who are 18 years of age or older.
              </p>
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-pink-800">
                  <strong>Please be honest:</strong> False information may result in account termination.
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleAgeConfirmation(false)}
                className="flex-1 px-6 py-3 rounded-full border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition-all duration-300"
              >
                No, I'm under 18
              </button>
              <button
                onClick={() => handleAgeConfirmation(true)}
                className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-pink-500/25"
              >
                Yes, I'm 18+
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                By confirming, you certify that you are of legal age and agree to our 
                <span className="text-pink-500 hover:text-pink-600 cursor-pointer mx-1">Terms of Service</span>
                and 
                <span className="text-pink-500 hover:text-pink-600 cursor-pointer mx-1">Privacy Policy</span>
              </p>
            </div>
          </div>
        </div>
      )}

    {/* Footer Section */}
    <Footer />
  </>
  );
}

export default Landing;
