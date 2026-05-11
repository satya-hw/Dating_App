import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedMethod, setSelectedMethod] = useState("credit");
  
  // Get plan information from navigation state
  const planData = location.state || {};
  const { plan, planName, price, yearlyPrice, discount } = planData;
  
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    name: "",
    upiId: "",
    amount: price?.replace('₹', '') || "299",
    selectedPlan: planName || "Basic",
    billingCycle: "monthly"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBillingCycleChange = (cycle) => {
    const newAmount = cycle === 'yearly' 
      ? yearlyPrice?.replace('₹', '') || "3588"
      : price?.replace('₹', '') || "299";
    
    setFormData(prev => ({
      ...prev,
      billingCycle: cycle,
      amount: newAmount
    }));
  };

  // Calculate payment breakdown for yearly plans
  const getPaymentBreakdown = () => {
    if (formData.billingCycle !== 'yearly') return null;
    
    const monthlyAmount = parseInt(price?.replace('₹', '') || "299");
    const yearlyAmount = parseInt(yearlyPrice?.replace('₹', '') || "3588");
    
    // For Standard plan, use custom monthly amount (1398 instead of 699)
    // For Premium plan, use discount amount (3597 instead of 1199)
    let actualMonthlyAmount;
    if (planName === 'Standard') {
      actualMonthlyAmount = 1398;
    } else if (planName === 'Premium') {
      actualMonthlyAmount = 3597;
    } else {
      actualMonthlyAmount = monthlyAmount;
    }
    
    const remainingAmount = yearlyAmount - actualMonthlyAmount;
    
    return {
      monthlyAmount: actualMonthlyAmount,
      yearlyAmount,
      remainingAmount,
      savings: discount
    };
  };

  const handlePayment = () => {
    // Store subscription in localStorage
    localStorage.setItem("subscription", plan || "basic");
    localStorage.setItem("subscriptionPlan", planName || "Basic");
    localStorage.setItem("subscriptionAmount", formData.amount);
    localStorage.setItem("billingCycle", formData.billingCycle);
    
    alert(`Payment Successful! You are now ${planName || "Basic"} member!`);
    navigate("/home");
  };

  const handleUpiPayment = (app) => {
    const upiApps = {
      phonepe: "https://www.phonepe.com/",
      gpay: "https://pay.google.com/",
      paytm: "https://paytm.com/",
      bhim: "https://bhimupi.org.in/"
    };
    
    if (app === "phonepe") {
      // Redirect to PhonePe website
      window.open(upiApps.phonepe, "_blank");
      // Show success message after redirect
      setTimeout(() => {
        alert("Redirecting to PhonePe for payment...");
      }, 500);
    } else if (app === "gpay") {
      window.open(upiApps.gpay, "_blank");
      setTimeout(() => {
        alert("Redirecting to Google Pay for payment...");
      }, 500);
    } else if (app === "paytm") {
      window.open(upiApps.paytm, "_blank");
      setTimeout(() => {
        alert("Redirecting to Paytm for payment...");
      }, 500);
    } else if (app === "bhim") {
      window.open(upiApps.bhim, "_blank");
      setTimeout(() => {
        alert("Redirecting to BHIM for payment...");
      }, 500);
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
            onClick={() => navigate("/subscription")}
            className="group flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-300 mb-8 p-3 rounded-xl hover:bg-white/10 transform hover:-translate-x-2"
          >
            <svg className="w-5 h-5 transform group-hover:-translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-lg font-medium group-hover:scale-105 transition-transform duration-300">Back to Plans</span>
          </button>

          {/* Title Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4 group/title">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg group-hover/title:scale-110 group-hover/title:rotate-12 transition-all duration-300 group-hover/title:shadow-xl group-hover/title:shadow-green-500/50">
                <svg className="w-6 h-6 text-white group-hover/title:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent group-hover/title:from-green-300 group-hover/title:to-emerald-300 transition-all duration-300 transform group-hover/title:-translate-y-1">
                Secure Payment
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed group/title:hover:text-gray-200 transition-colors duration-300">
              Complete your {planName || "Basic"} subscription
            </p>
          </div>

          {/* Selected Plan Display */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-6 border border-pink-500/30">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{planName || "Basic"} Plan</h3>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-300">Selected Plan:</span>
                    <span className="text-lg font-semibold text-pink-300">{planName || "Basic"}</span>
                  </div>
                </div>
                <div className="text-4xl">🎯</div>
              </div>
              
              {/* Billing Cycle Selection */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => handleBillingCycleChange('monthly')}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all duration-300 ${
                    formData.billingCycle === 'monthly'
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 border-transparent text-white'
                      : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  <div className="text-lg font-semibold mb-1">Monthly</div>
                  <div className="text-2xl font-bold">{price || "₹299"}</div>
                  <div className="text-sm opacity-75">per month</div>
                </button>
                
                {yearlyPrice && (
                  <button
                    onClick={() => handleBillingCycleChange('yearly')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all duration-300 ${
                      formData.billingCycle === 'yearly'
                        ? 'bg-gradient-to-r from-green-500 to-green-600 border-transparent text-white'
                        : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    <div className="text-lg font-semibold mb-1">Yearly</div>
                    <div className="text-2xl font-bold">{yearlyPrice || "₹3588"}</div>
                    <div className="text-sm opacity-75">per year</div>
                    {discount && (
                      <div className="mt-2 inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full text-xs font-medium">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                        </svg>
                        <span>{discount} OFF</span>
                      </div>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { id: "credit", name: "Credit Card", icon: "💳", color: "from-blue-500 to-blue-600" },
                { id: "debit", name: "Debit Card", icon: "💳", color: "from-purple-500 to-purple-600" },
                { id: "upi", name: "UPI", icon: "📱", color: "from-orange-500 to-orange-600" }
              ].map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                    selectedMethod === method.id
                      ? `bg-gradient-to-r ${method.color} border-transparent shadow-lg`
                      : "bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/30"
                  }`}
                >
                  <div className="text-3xl mb-2">{method.icon}</div>
                  <div className="font-semibold">{method.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Payment Forms */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              
              {/* Credit/Debit Card Form */}
              {(selectedMethod === "credit" || selectedMethod === "debit") && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-300 mb-2">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:bg-white/15 transition-all duration-300"
                          maxLength="19"
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl">
                          {formData.cardNumber.startsWith("4") ? "💳" : 
                           formData.cardNumber.startsWith("5") ? "💳" : 
                           formData.cardNumber.startsWith("3") ? "💳" : "💳"}
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        name="expiry"
                        value={formData.expiry}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:bg-white/15 transition-all duration-300"
                        maxLength="5"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:bg-white/15 transition-all duration-300"
                        maxLength="3"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:bg-white/15 transition-all duration-300"
                    />
                  </div>
                </div>
              )}

              {/* UPI Form */}
              {selectedMethod === "upi" && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">UPI ID</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        placeholder="yourname@upi"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:bg-white/15 transition-all duration-300 pr-12"
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl">📱</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: "GPay", key: "gpay", icon: "G" },
                      { name: "PhonePe", key: "phonepe", icon: "P" },
                      { name: "Paytm", key: "paytm", icon: "P" },
                      { name: "BHIM", key: "bhim", icon: "B" }
                    ].map((app) => (
                      <button
                        key={app.key}
                        onClick={() => handleUpiPayment(app.key)}
                        className="p-3 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 hover:border-white/30 transition-all duration-300 transform hover:scale-105 cursor-pointer"
                      >
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-orange-500 rounded-lg flex items-center justify-center text-sm font-bold text-white">
                            {app.icon}
                          </div>
                          <div className="text-sm font-medium">{app.name}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Amount Display */}
              <div className="mt-8 p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl border border-green-400/30">
                {/* Payment Breakdown for Yearly Plans */}
                {formData.billingCycle === 'yearly' && getPaymentBreakdown() && (
                  <div className="mb-6 p-4 bg-white/10 rounded-xl border border-white/20">
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M15 7h6m0 10v-3m-3 3h.01M9 17h.01" />
                      </svg>
                      Payment Breakdown
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Yearly Amount:</span>
                        <span className="text-xl font-bold text-green-300">₹{getPaymentBreakdown().yearlyAmount}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Discount Amount:</span>
                        <span className="text-xl font-bold text-blue-300">₹{getPaymentBreakdown().monthlyAmount}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Calculation:</span>
                        <span className="text-lg font-medium text-white">
                          ₹{getPaymentBreakdown().yearlyAmount} - ₹{getPaymentBreakdown().monthlyAmount}
                        </span>
                      </div>
                      <div className="h-px bg-white/20 my-2"></div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300 font-semibold">Final Amount to Pay:</span>
                        <span className="text-2xl font-bold text-yellow-300">₹{getPaymentBreakdown().remainingAmount}</span>
                      </div>
                      <div className="mt-3 inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-medium">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                        </svg>
                        <span>You Save {getPaymentBreakdown().savings}!</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Standard Amount Display */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">{planName || "Basic"} Membership</div>
                    <div className="text-3xl font-bold">
                      ₹{formData.billingCycle === 'yearly' ? getPaymentBreakdown()?.remainingAmount || formData.amount : formData.amount}
                    </div>
                    <div className="text-sm text-gray-400">
                      {formData.billingCycle === 'yearly' ? 'per year' : 'per month'}
                      {formData.billingCycle === 'yearly' && discount && (
                        <span className="ml-2 text-green-300 font-medium">
                          (Save One Month ₹{getPaymentBreakdown()?.monthlyAmount || "299"}!)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-4xl">💎</div>
                </div>
              </div>

              {/* Pay Button */}
              <button
                onClick={handlePayment}
                className="w-full mt-6 py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-green-500/50 cursor-pointer"
              >
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  Pay ₹{formData.billingCycle === 'yearly' ? getPaymentBreakdown()?.remainingAmount || formData.amount : formData.amount}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;