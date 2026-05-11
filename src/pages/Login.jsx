import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Email login logic
    if (formData.email && formData.password) {
      alert("Login Successful ✅");
      navigate("/home");
    } else {
      alert("Please fill all fields ❌");
    }
  };

  const handleGoogleLogin = () => {
    // Google OAuth implementation
    const googleAuthUrl = "https://accounts.google.com/oauth/authorize";
    const clientId = "YOUR_GOOGLE_CLIENT_ID"; // Replace with your actual Google Client ID
    
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: window.location.origin + "/auth/google/callback",
      response_type: "code",
      scope: "openid email profile",
      access_type: "offline",
      prompt: "consent"
    });
    
    const fullUrl = `${googleAuthUrl}?${params.toString()}`;
    
    // For demo purposes, show alert and simulate redirect
    alert("Redirecting to Google for authentication...\n\nIn production, this would redirect to:\n" + fullUrl);
    
    // Uncomment this line for actual Google OAuth redirect:
    // window.location.href = fullUrl;
    
    // For demo, simulate successful Google login
    setTimeout(() => {
      alert("Google Login Successful \n\nUser profile would be retrieved from Google API");
      navigate("/home");
    }, 2000);
  };

  const handleForgotPassword = () => {
    setShowForgotPassword(true);
    setEmailSubmitted(false);
    setForgotEmail("");
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    
    if (!forgotEmail) {
      alert("Please enter your email address");
      return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(forgotEmail)) {
      alert("Please enter a valid email address");
      return;
    }
    
    // Simulate sending password reset email
    setEmailSubmitted(true);
    console.log("Password reset email sent to:", forgotEmail);
    
    // In a real app, this would call your backend API
    // fetch('/api/forgot-password', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email: forgotEmail })
    // });
  };

  const switchLoginMethod = (method) => {
    setLoginMethod(method);
    // Reset states when switching methods
    setShowOtpInput(false);
    setOtpVerified(false);
    setOtpCode("");
    setPhoneNumber("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">

      {/* Card */}
      <div className="bg-white text-black p-8 rounded-2xl shadow-xl w-full max-w-md">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6">
          Log in
        </h2>

        {/* Login Method Selector */}
        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            className="flex-1 py-2 rounded-md bg-white text-black shadow-sm font-medium"
          >
            Email
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-3 border rounded-lg"
            onChange={handleChange}
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg pr-12"
              onChange={handleChange}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700 transition-colors"
            >
              {showPassword ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              )}
            </button>
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-pink-500 text-sm hover:text-pink-600 transition-colors"
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-full text-white bg-gradient-to-r from-pink-500 to-red-500 hover:scale-105 transition font-medium"
          >
            Log in
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 text-center text-gray-500">
          OR
        </div>

        {/* Google Button */}
        <button 
          onClick={handleGoogleLogin}
          className="w-full border py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors duration-200"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        {/* Register Link */}
        <p className="text-center mt-6 text-sm">
          Don’t have an account?{" "}
          <span
            className="text-pink-500 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Create account
          </span>
        </p>

      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white text-black rounded-2xl shadow-xl w-full max-w-md p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Reset Password</h2>
              <button
                onClick={() => setShowForgotPassword(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {!emailSubmitted ? (
              <>
                <p className="text-gray-600 mb-6">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
                
                <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full text-white bg-gradient-to-r from-pink-500 to-red-500 hover:scale-105 transition"
                  >
                    Send Reset Link
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                
                <h3 className="text-xl font-semibold mb-2">Email Sent!</h3>
                <p className="text-gray-600 mb-4">
                  We've sent a password reset link to:
                </p>
                <div className="bg-gray-100 rounded-lg p-3 mb-6">
                  <p className="font-medium text-pink-500">{forgotEmail}</p>
                </div>
                <p className="text-sm text-gray-500 mb-6">
                  Check your email and follow the instructions to reset your password.
                </p>
                
                <div className="space-y-3">
                  <button
                    onClick={() => setShowForgotPassword(false)}
                    className="w-full py-3 rounded-full text-white bg-gradient-to-r from-pink-500 to-red-500 hover:scale-105 transition"
                  >
                    Back to Login
                  </button>
                  <button
                    onClick={() => {
                      setEmailSubmitted(false);
                      setForgotEmail("");
                    }}
                    className="w-full py-3 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                  >
                    Send to Different Email
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;