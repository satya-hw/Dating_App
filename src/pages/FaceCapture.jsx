import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as faceapi from "face-api.js";

function FaceCapture() {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingCountdown, setRecordingCountdown] = useState(0);
  const [guidanceText, setGuidanceText] = useState("Setting up secure environment...");
  const [cameraError, setCameraError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  
  // Movement Tracking State
  const [currentStep, setCurrentStep] = useState("center"); // center, left, right, up, down, recording
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [downStepStartTime, setDownStepStartTime] = useState(null); // Track when down step started

  const navigate = useNavigate();

  // Load models on mount
  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = "/models";
        // Load models in parallel with timeout
        const modelPromises = [
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL)
        ];
        
        // Add timeout to prevent hanging
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Model loading timeout')), 5000)
        );
        
        await Promise.race([Promise.all(modelPromises), timeoutPromise]);
        startCamera();
      } catch (error) {
        console.error('Model loading failed:', error);
        setCameraError("Biometric system initialization failed.");
        setIsLoading(false);
      }
    };
    loadModels();

    return () => {
      stopCamera();
    };
  }, []);

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const startCamera = async () => {
    setIsLoading(true);
    setCameraError("");
    
    try {
      // Optimized camera settings for faster startup
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 640 },  // Reduced from 1280 for faster startup
          height: { ideal: 480 }, // Reduced from 720 for faster startup
          facingMode: "user",
          frameRate: { ideal: 30 } // Added frame rate constraint
        }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play();
          // Reduced wait time for stream stabilization
          setTimeout(() => {
            setIsCameraReady(true);
            setIsLoading(false);
            setGuidanceText("Position your face in the center");
          }, 500); // Reduced from 1000ms
        };
      }
    } catch (error) {
      console.error('Camera start failed:', error);
      setCameraError("Camera access required for verification.");
      setIsLoading(false);
    }
  };

  // Managed Detection Loop
  useEffect(() => {
    let detectionInterval;
    let frameSkip = 0;
    
    if (isCameraReady && !isRecording && currentStep !== "complete") {
      // Faster interval for head down step to prevent hanging
      const intervalTime = currentStep === "down" ? 100 : 150;
      
      detectionInterval = setInterval(async () => {
        if (!videoRef.current || videoRef.current.paused || videoRef.current.ended) return;

        // Skip frames to improve performance, but skip less for head down
        frameSkip++;
        const skipThreshold = currentStep === "down" ? 1 : 2; // Process every frame for head down
        if (frameSkip % skipThreshold !== 0) return;

        try {
          const detections = await faceapi.detectSingleFace(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions({ 
              inputSize: 224, // Reduced from 320 for faster processing
              scoreThreshold: 0.5 // Slightly higher threshold for faster detection
            })
          ).withFaceLandmarks();

          if (detections) {
            processLandmarks(detections.landmarks);
          } else {
            setGuidanceText("Face not detected. Please realign.");
          }
        } catch (error) {
          console.error('Detection error:', error);
          // Continue without breaking the loop
        }
      }, intervalTime);
    }

    return () => {
      if (detectionInterval) clearInterval(detectionInterval);
    };
  }, [isCameraReady, isRecording, currentStep]);

  const stepRef = useRef("center");
  useEffect(() => { stepRef.current = currentStep; }, [currentStep]);

  const processLandmarks = (landmarks) => {
    const step = stepRef.current;
    if (step === "recording" || step === "complete") return;

    // Cache positions to avoid repeated calculations
    const positions = landmarks.positions;
    const noseTip = positions[30];
    const leftEdge = positions[0];
    const rightEdge = positions[16];
    const topEdge = positions[27];
    const bottomEdge = positions[8];

    // Optimized calculations with early returns
    const faceWidth = rightEdge.x - leftEdge.x;
    const faceHeight = bottomEdge.y - topEdge.y;
    
    // Prevent division by zero
    if (faceWidth <= 0 || faceHeight <= 0) return;

    const yaw = (noseTip.x - leftEdge.x) / faceWidth;
    const pitch = (noseTip.y - topEdge.y) / faceHeight;

    // Optimized step processing with early returns
    if (step === "center") {
      if (yaw > 0.35 && yaw < 0.65 && pitch > 0.35 && pitch < 0.65) {
        setGuidanceText("Now, slowly turn your head LEFT");
        setCurrentStep("left");
        setVerificationProgress(20);
      } else {
        setGuidanceText("Keep your head centered");
      }
    } else if (step === "left") {
      if (yaw > 0.70) {
        setGuidanceText("Great! Now slowly turn your head RIGHT");
        setCurrentStep("right");
        setVerificationProgress(40);
      } else if (yaw < 0.58) {
        setGuidanceText("Turn more to the LEFT");
      }
    } else if (step === "right") {
      if (yaw < 0.30) {
        setGuidanceText("Nice! Now slowly tilt your head UP");
        setCurrentStep("up");
        setVerificationProgress(60);
      } else if (yaw > 0.42) {
        setGuidanceText("Turn more to the RIGHT");
      }
    } else if (step === "up") {
      if (pitch < 0.38) {
        setGuidanceText("Almost there! Now tilt your head DOWN");
        setCurrentStep("down");
        setVerificationProgress(80);
        setDownStepStartTime(Date.now()); // Start timing the down step
      } else if (pitch > 0.42) {
        setGuidanceText("Tilt your head UPWARDS");
      }
    } else if (step === "down") {
      // Debug logging for troubleshooting
      console.log(`Head down detection - Pitch: ${pitch.toFixed(3)}, Target: > 0.55`);
      
      // Check for fallback completion (after 8 seconds in down position)
      const timeInDownStep = downStepStartTime ? Date.now() - downStepStartTime : 0;
      const shouldCompleteByTime = timeInDownStep > 8000; // 8 seconds fallback
      const isReasonableDownPosition = pitch > 0.45; // Reasonable down position
      
      if (pitch > 0.55 || (shouldCompleteByTime && isReasonableDownPosition)) { // Further reduced from 0.60 to 0.55
        console.log('Head down completed - triggering recording');
        setVerificationProgress(100);
        setGuidanceText("Biometrics Verified. Recording...");
        setCurrentStep("recording");
        setDownStepStartTime(null); // Reset timer
        startRecording();
      } else if (pitch < 0.40) { // Adjusted from 0.45 to 0.40
        setGuidanceText("Tilt your head DOWNWARDS");
      } else {
        const timeRemaining = shouldCompleteByTime ? 0 : Math.max(0, 8 - Math.floor(timeInDownStep / 1000));
        setGuidanceText(`Almost there! Keep tilting down (${(pitch * 100).toFixed(0)}%)${timeRemaining > 0 ? ` - ${timeRemaining}s` : ' - Completing...'}`);
      }
    }
  };

  const startRecording = () => {
    if (!videoRef.current || !videoRef.current.srcObject) return;
    
    setIsRecording(true);
    const stream = videoRef.current.srcObject;
    
    try {
      // Optimized recording options
      const options = { 
        mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9') 
          ? "video/webm;codecs=vp9" 
          : "video/webm;codecs=vp8"
      };
      
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      const chunks = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        try {
          const blob = new Blob(chunks, { type: options.mimeType });
          const url = URL.createObjectURL(blob);
          setVideoPreview(url);
          
          // Optimized file reading
          const reader = new FileReader();
          reader.readAsDataURL(blob);
          reader.onloadend = () => {
            localStorage.setItem("faceVerificationVideo", reader.result);
          };
        } catch (error) {
          console.error('Blob creation failed:', error);
          setCameraError("Video processing failed.");
        }
      };

      mediaRecorder.start();
      
      // Optimized countdown
      let timeLeft = 5; // Reduced from 6 seconds
      setRecordingCountdown(timeLeft);
      const timer = setInterval(() => {
        timeLeft -= 1;
        setRecordingCountdown(timeLeft);
        if (timeLeft <= 0) {
          clearInterval(timer);
          if (mediaRecorder.state !== "inactive") {
            mediaRecorder.stop();
            setIsRecording(false);
            setCurrentStep("complete");
            setGuidanceText("Verification Successful");
          }
        }
      }, 1000);

    } catch (error) {
      console.error('Recording failed:', error);
      setCameraError("Security recording failed.");
      setIsRecording(false);
    }
  };

  const retake = () => {
    setVideoPreview(null);
    setCurrentStep("center");
    setVerificationProgress(0);
    setDownStepStartTime(null); // Reset timer
    setGuidanceText("Position your face in the center");
    startCamera();
  };

  const handleContinue = () => {
    navigate("/home");
  };

  const generateDashedRing = () => {
    const ticks = [];
    const radius = 145;
    const centerX = 160;
    const centerY = 160;
    const totalTicks = 80;
    const activeTicks = Math.floor((verificationProgress / 100) * totalTicks);

    for (let i = 0; i < totalTicks; i++) {
      const angle = (i / totalTicks) * Math.PI * 2 - Math.PI / 2;
      const innerX = centerX + Math.cos(angle) * (radius - 12);
      const innerY = centerY + Math.sin(angle) * (radius - 12);
      const outerX = centerX + Math.cos(angle) * radius;
      const outerY = centerY + Math.sin(angle) * radius;

      const isComplete = i < activeTicks;
      ticks.push(
        <line
          key={i}
          x1={innerX}
          y1={innerY}
          x2={outerX}
          y2={outerY}
          stroke={isComplete ? "#10b981" : "#222"}
          strokeWidth="3"
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
          style={{
            filter: isComplete ? "drop-shadow(0 0 4px #10b981)" : "none"
          }}
        />
      );
    }
    return ticks;
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-10 w-full max-w-md shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-white/90">Identity Check</h1>
          <p className="text-white/40 text-sm mt-1">Biometric Face Authentication</p>
        </div>

        <div className="relative w-full aspect-square flex items-center justify-center mb-10">
          <div className="relative w-72 h-72 rounded-full overflow-hidden bg-black ring-1 ring-white/10 shadow-inner">
            {!videoPreview ? (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover transition-opacity duration-700 ${isCameraReady ? 'opacity-100' : 'opacity-0'}`}
                  style={{ transform: "scaleX(-1)" }}
                />
                
                {isLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80">
                    <div className="w-12 h-12 border-[3px] border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                    <span className="text-xs text-white/40 mt-4 tracking-widest uppercase">Initializing</span>
                  </div>
                )}
                
                {isRecording && (
                  <div className="absolute top-6 right-6 flex items-center gap-2 bg-red-500/20 backdrop-blur-md border border-red-500/50 px-4 py-1.5 rounded-full">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-bold text-red-500 tracking-tighter uppercase">Recording {recordingCountdown}s</span>
                  </div>
                )}

                {!isLoading && !isRecording && currentStep !== "complete" && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="w-full h-[2px] bg-emerald-500/30 absolute top-0 animate-[scan_3s_linear_infinite] shadow-[0_0_15px_#10b981]"></div>
                  </div>
                )}
              </>
            ) : (
              <video
                src={videoPreview}
                autoPlay
                loop
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {!videoPreview && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 320 320">
              {generateDashedRing()}
            </svg>
          )}
        </div>

        <div className="text-center mb-12 min-h-[50px] flex flex-col justify-center">
          <p className={`text-lg font-semibold tracking-tight transition-all duration-300 ${isRecording ? 'text-red-400' : verificationProgress === 100 ? 'text-emerald-400' : 'text-white/80'}`}>
            {cameraError || guidanceText}
          </p>
          {!cameraError && !videoPreview && !isRecording && (
            <div className="w-32 h-1 bg-white/5 mx-auto mt-4 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${verificationProgress}%` }}
              ></div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {!videoPreview ? (
            <button
              onClick={() => navigate("/")}
              className="w-full py-4 text-white/40 text-sm font-medium hover:text-white/80 transition-colors uppercase tracking-widest"
            >
              Cancel Verification
            </button>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <button
                onClick={handleContinue}
                className="w-full py-5 bg-white text-black rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-zinc-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-[0.98]"
              >
                Complete Authentication
              </button>
              <button
                onClick={retake}
                className="w-full py-4 text-emerald-400 text-xs font-bold uppercase tracking-widest hover:bg-white/5 rounded-2xl transition-all"
              >
                Restart Process
              </button>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </div>
  );
}

export default FaceCapture;