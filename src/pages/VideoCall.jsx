import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function VideoCall() {
  const { id } = useParams();
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const selfVideoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [cameraOn, setCameraOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [isCalling, setIsCalling] = useState(true);
  const [time, setTime] = useState(0);

  // Mock user data
  const mockUsers = {
    1: { 
      name: "Sarah Chen", 
      age: 25,
      image: "https://randomuser.me/api/portraits/women/1.jpg",
      online: true,
      verified: true
    },
    2: { 
      name: "Alex Thompson", 
      age: 28,
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      online: true,
      verified: false
    },
    3: { 
      name: "Emma Wilson", 
      age: 26,
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      online: false,
      verified: true
    },
    4: { 
      name: "Michael Park", 
      age: 29,
      image: "https://randomuser.me/api/portraits/men/4.jpg",
      online: false,
      verified: true
    },
    5: { 
      name: "Jessica Lee", 
      age: 24,
      image: "https://randomuser.me/api/portraits/women/5.jpg",
      online: true,
      verified: false
    },
    6: { 
      name: "David Martinez", 
      age: 31,
      image: "https://randomuser.me/api/portraits/men/6.jpg",
      online: false,
      verified: true
    }
  };

  const currentUser = mockUsers[id] || mockUsers[1];

  useEffect(() => {
    const startVideo = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        setStream(mediaStream);
        
        // Set main video stream
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        
        // Set self video stream (same stream but mirrored)
        if (selfVideoRef.current) {
          selfVideoRef.current.srcObject = mediaStream;
        }
        
        // Simulate call connection after 3 seconds
        setTimeout(() => {
          setIsCalling(false);
        }, 3000);
      } catch (err) {
        console.error("Camera/Mic access denied:", err);
        setIsCalling(false);
      }
    };

    startVideo();

    // Timer
    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  // Format time
  const formatTime = () => {
    const mins = Math.floor(time / 60);
    const secs = time % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Mute toggle
  const toggleMute = () => {
    stream?.getAudioTracks().forEach((track) => {
      track.enabled = isMuted;
    });
    setIsMuted(!isMuted);
  };

  // Camera toggle
  const toggleCamera = () => {
    stream?.getVideoTracks().forEach((track) => {
      track.enabled = !cameraOn;
    });
    setCameraOn(!cameraOn);
  };

  // Speaker toggle
  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
  };

  // End Call
  const endCall = () => {
    stream?.getTracks().forEach((track) => track.stop());
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        
        {/* Video Container */}
        <div className="flex-1 relative flex items-center justify-center">
          {/* Main Video */}
          <div className="relative w-full h-full">
            {/* Remote User Video (Placeholder for demo) */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900/50 to-pink-900/50">
              <div className="text-center">
                {/* User Avatar */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 rounded-full ${
                    isCalling ? 'bg-green-500/30 animate-ping' : 'bg-transparent'
                  }`}></div>
                  <img
                    src={currentUser.image}
                    className="w-40 h-40 rounded-full border-4 border-white/20 shadow-2xl"
                    alt={currentUser.name}
                  />
                  {currentUser.verified && (
                    <div className="absolute bottom-2 right-2 w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                
                {/* User Name */}
                <h1 className="text-3xl font-bold mb-2">{currentUser.name}</h1>
                <p className="text-lg text-gray-300">
                  {isCalling ? "Calling..." : "Connected"}
                </p>
              </div>
            </div>
            
            {/* Call Status Overlay */}
            <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/70 to-transparent">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span>{formatTime()}</span>
                </div>
              </div>
            </div>

            {/* Self Video */}
            {cameraOn && (
              <div className="absolute bottom-32 right-6 w-32 h-40 bg-gray-800 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl transition-all duration-300 hover:scale-105">
                <video
                  ref={selfVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  style={{ transform: 'scaleX(-1)' }}
                />
                {/* Self Video Label */}
                <div className="absolute bottom-2 left-2 bg-black/50 px-2 py-1 rounded-full text-xs text-white">
                  You
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Call Animation Effects */}
        {isCalling && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="flex justify-center gap-3">
              <div className="w-4 h-4 bg-green-400 rounded-full animate-bounce shadow-lg shadow-green-400/50" style={{ animationDelay: '0ms' }}></div>
              <div className="w-4 h-4 bg-green-400 rounded-full animate-bounce shadow-lg shadow-green-400/50" style={{ animationDelay: '150ms' }}></div>
              <div className="w-4 h-4 bg-green-400 rounded-full animate-bounce shadow-lg shadow-green-400/50" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}

        {/* Call Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
          <div className="flex items-center justify-center gap-8">
            
            {/* Mute Button */}
            <button
              onClick={toggleMute}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg ${
                isMuted 
                  ? 'bg-red-500 hover:bg-red-600 shadow-red-500/50' 
                  : 'bg-gray-700 hover:bg-gray-600 shadow-gray-700/50'
              }`}
            >
              {isMuted ? (
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              )}
            </button>

            {/* Camera Button */}
            <button
              onClick={toggleCamera}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg ${
                cameraOn 
                  ? 'bg-gray-700 hover:bg-gray-600 shadow-gray-700/50' 
                  : 'bg-red-500 hover:bg-red-600 shadow-red-500/50'
              }`}
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>

            {/* Speaker Button */}
            <button
              onClick={toggleSpeaker}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg ${
                isSpeakerOn 
                  ? 'bg-blue-500 hover:bg-blue-600 shadow-blue-500/50' 
                  : 'bg-gray-700 hover:bg-gray-600 shadow-gray-700/50'
              }`}
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>

            {/* End Call Button */}
            <button
              onClick={endCall}
              className="w-20 h-20 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-red-500/50"
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z" />
              </svg>
            </button>
          </div>

          {/* Button Labels */}
          <div className="flex items-center justify-center gap-10 mt-6 text-xs text-gray-400 font-medium">
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
            <span>{cameraOn ? 'Camera Off' : 'Camera On'}</span>
            <span>{isSpeakerOn ? 'Speaker On' : 'Speaker Off'}</span>
            <span>End Call</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoCall;