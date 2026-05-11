import { useNavigate } from "react-router-dom";

function Subscription() {
  const navigate = useNavigate();

  const plans = [
    {
      id: 'normal',
      name: 'Normal',
      price: '₹0',
      period: '/month',
      description: 'Perfect for getting started',
      color: 'from-gray-600 to-gray-700',
      borderColor: 'border-gray-600/30',
      hoverColor: 'hover:border-gray-600/50',
      buttonColor: 'bg-gray-700 hover:bg-gray-600',
      features: [
        { icon: "❤️", text: "10 Likes per Day", available: true },
        { icon: "👥", text: "Basic Profile", available: true },
        { icon: "🎯", text: "Standard Matching", available: true },
        { icon: "📢", text: "With Ads", available: true },
        { icon: "📊", text: "Basic Stats", available: true },
        { icon: "💬", text: "3 Messages per Day", available: true },
        { icon: "👁️", text: "Limited Profile Views", available: true },
      ],
      buttonText: 'Current Plan',
      isCurrent: true
    },
    {
      id: 'basic',
      name: 'Basic',
      price: '₹299',
      period: '/month',
      yearlyPrice: '₹3588',
      yearlyPeriod: '/year',
      discount: 'One Month ₹299',
      description: 'Great for regular users',
      color: 'from-blue-600 to-blue-700',
      borderColor: 'border-blue-600/30',
      hoverColor: 'hover:border-blue-600/50',
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
      features: [
        { icon: "💬", text: "Chat Only", available: true },
        { icon: "❌", text: "No Audio Call", available: false },
        { icon: "❌", text: "No Video Call", available: false },
        { icon: "❤️", text: "50 Likes per Day", available: true },
        { icon: "👥", text: "Enhanced Profile", available: true },
        { icon: "🎯", text: "Better Matching", available: true },
        { icon: "📢", text: "Fewer Ads", available: true },
        { icon: "📊", text: "Detailed Stats", available: true },
        { icon: "👁️", text: "See Who Viewed", available: true },
        { icon: "🚀", text: "1 Profile Boost/month", available: true },
      ],
      buttonText: 'Upgrade to Basic',
      isCurrent: false
    },
    {
      id: 'standard',
      name: 'Standard',
      price: '₹699',
      period: '/month',
      yearlyPrice: '₹8388',
      yearlyPeriod: '/year',
      discount: 'Two Months ₹1398',
      description: 'Most popular choice',
      color: 'from-purple-600 to-purple-700',
      borderColor: 'border-purple-600/30',
      hoverColor: 'hover:border-purple-600/50',
      buttonColor: 'bg-purple-600 hover:bg-purple-700',
      features: [
        { icon: "💬", text: "Chat Available", available: true },
        { icon: "📞", text: "Audio Call Available", available: true },
        { icon: "❌", text: "No Video Call", available: false },
        { icon: "❤️", text: "Unlimited Likes", available: true },
        { icon: "👥", text: "Premium Profile", available: true },
        { icon: "🎯", text: "Priority Matching", available: true },
        { icon: "📢", text: "Minimal Ads", available: true },
        { icon: "📊", text: "Advanced Analytics", available: true },
        { icon: "👁️", text: "See Who Viewed", available: true },
        { icon: "🚀", text: "3 Profile Boosts/month", available: true },
        { icon: "✨", text: "Profile Badges", available: true },
      ],
      buttonText: 'Choose Standard',
      isCurrent: false,
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '₹1199',
      period: '/month',
      yearlyPrice: '₹14388',
      yearlyPeriod: '/year',
      discount: 'Three Months ₹3597',
      description: 'Ultimate dating experience',
      color: 'from-pink-600 to-red-600',
      borderColor: 'border-pink-600/30',
      hoverColor: 'hover:border-pink-600/50',
      buttonColor: 'bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700',
      features: [
        { icon: "💬", text: "Chat Available", available: true },
        { icon: "📞", text: "Audio Call Available", available: true },
        { icon: "�", text: "Video Call Available", available: true },
        { icon: "❤️", text: "Unlimited Likes", available: true },
        { icon: "�", text: "VIP Profile", available: true },
        { icon: "🎯", text: "Elite Matching", available: true },
        { icon: "📢", text: "No Ads", available: true },
        { icon: "�", text: "Premium Analytics", available: true },
        { icon: "👁️", text: "See Who Liked You", available: true },
        { icon: "🚀", text: "5 Profile Boosts/month", available: true },
        { icon: "✨", text: "Exclusive Badges", available: true },
        { icon: "🎯", text: "Top Profile Placement", available: true },
        { icon: "👑", text: "Priority Support", available: true },
        { icon: "🌟", text: "Invisible Mode", available: true },
      ],
      buttonText: 'Go Premium',
      isCurrent: false,
      bestValue: true
    }
  ];

  const handleUpgrade = (plan) => {
    if (plan === 'normal') {
      alert("You're already on Normal plan! Upgrade to unlock more features.");
    } else {
      // Navigate to payment page with plan information
      navigate("/payment", { 
        state: { 
          plan: plan,
          planName: plans.find(p => p.id === plan)?.name,
          price: plans.find(p => p.id === plan)?.price,
          yearlyPrice: plans.find(p => p.id === plan)?.yearlyPrice,
          discount: plans.find(p => p.id === plan)?.discount
        } 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      {/* Header */}
      <div className="relative z-10">
        <div className="container mx-auto px-6 py-8">
          <button
            onClick={() => navigate("/home")}
            className="group flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-300 mb-8 p-3 rounded-xl hover:bg-white/10 transform hover:-translate-x-2"
          >
            <svg className="w-5 h-5 transform group-hover:-translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-lg font-medium group-hover:scale-105 transition-transform duration-300">Back to Home</span>
          </button>

          {/* Title Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4 group/title">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover/title:scale-110 group-hover/title:rotate-12 transition-all duration-300 group-hover/title:shadow-xl group-hover/title:shadow-pink-500/50">
                <svg className="w-6 h-6 text-white group-hover/title:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent group-hover/title:from-pink-300 group-hover/title:to-red-300 transition-all duration-300 transform group-hover/title:-translate-y-1">
                Choose Your Plan
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed group/title:hover:text-gray-200 transition-colors duration-300">
              Select the perfect subscription tier for your dating journey
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 max-w-7xl mx-auto mb-16">
            {plans.map((plan) => (
              <div key={plan.id} className={`group relative bg-gradient-to-b ${plan.color} rounded-3xl p-6 shadow-2xl transform transition-all duration-500 border ${plan.borderColor} ${plan.hoverColor} hover:scale-105 hover:shadow-2xl cursor-pointer ${plan.popular ? 'scale-105' : ''} ${plan.bestValue ? 'scale-105' : ''}`}>
                
                {/* Popular/Best Value Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 group-hover:-translate-y-1 transition-transform duration-300">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-4 py-2 rounded-full text-sm font-bold shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      🔥 MOST POPULAR
                    </div>
                  </div>
                )}
                
                {plan.bestValue && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 group-hover:-translate-y-1 transition-transform duration-300">
                    <div className="bg-gradient-to-r from-green-400 to-emerald-400 text-black px-4 py-2 rounded-full text-sm font-bold shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      💎 BEST VALUE
                    </div>
                  </div>
                )}

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                
                <div className="relative z-10 text-center mb-6">
                  <h2 className={`text-2xl font-bold text-white mb-2 group-hover:text-yellow-100 transition-colors duration-300 transform group-hover:-translate-y-1 ${plan.isCurrent ? 'flex items-center justify-center gap-2' : ''}`}>
                    {plan.name}
                    {plan.isCurrent && <span className="text-xs bg-white/20 px-2 py-1 rounded-full">Current</span>}
                  </h2>
                  
                  {/* Pricing Display */}
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="text-3xl font-bold group-hover:scale-110 transition-transform duration-300">{plan.price}</span>
                    <span className="text-gray-200 group-hover:text-gray-100 transition-colors duration-300">{plan.period}</span>
                  </div>
                  
                  {/* Yearly Pricing with Discount */}
                  {plan.yearlyPrice && (
                    <div className="mb-2">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="text-xl font-semibold text-green-400 group-hover:text-green-300 transition-colors duration-300">{plan.yearlyPrice}</span>
                        <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">{plan.yearlyPeriod}</span>
                      </div>
                      <div className="inline-flex items-center gap-1 bg-green-500/20 text-green-300 px-2 py-1 rounded-full text-xs font-medium mt-1 group-hover:bg-green-500/30 transition-colors duration-300">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                        </svg>
                        <span>{plan.discount} OFF</span>
                      </div>
                    </div>
                  )}
                  
                  <p className="text-sm text-gray-200 group-hover:text-gray-100 transition-colors duration-300">{plan.description}</p>
                </div>

                <div className="relative z-10 space-y-3 mb-6 max-h-80 overflow-y-auto">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 group/item hover:translate-x-2 transition-all duration-300">
                      <span className="text-lg group-hover/item:scale-125 transition-transform duration-300">{feature.icon}</span>
                      <span className="text-gray-100 group-hover/item:text-white transition-colors duration-300 text-sm">{feature.text}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={plan.isCurrent}
                  className={`relative z-10 w-full py-3 px-4 ${plan.buttonColor} text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg overflow-hidden group/btn ${plan.isCurrent ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-xl cursor-pointer'}`}
                >
                  <span className="relative z-10">{plan.buttonText}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                </button>
              </div>
            ))}
          </div>

          {/* Features Comparison */}
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 cursor-pointer">
              <h3 className="text-2xl font-bold text-center mb-8 group hover:text-pink-300 transition-colors duration-300">Why Upgrade Your Experience?</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: "⚡",
                    title: "More Matches",
                    description: "Higher tier users get significantly more matches and connections"
                  },
                  {
                    icon: "👁️",
                    title: "See Who's Interested",
                    description: "Know who likes you before matching with premium features"
                  },
                  {
                    icon: "🚀",
                    title: "Profile Boosts",
                    description: "Get more visibility with profile boosts and priority placement"
                  }
                ].map((benefit, index) => (
                  <div key={index} className="text-center group/benefit p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer">
                    <div className="w-16 h-16 bg-gradient-to-r from-pink-500/20 to-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover/benefit:scale-110 group-hover/benefit:rotate-6 transition-all duration-300 group-hover/benefit:from-pink-500/30 group-hover/benefit:to-red-500/30">
                      <span className="text-2xl group-hover/benefit:scale-125 transition-transform duration-300">{benefit.icon}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2 group-hover/benefit:text-pink-200 transition-colors duration-300">{benefit.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed group-hover/benefit:text-gray-300 transition-colors duration-300">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Subscription;