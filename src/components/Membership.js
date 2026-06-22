import React from "react";

const pricingPlans = [
  {
    name: 'Basic',
    description: 'Essential gym access to get you started on your fitness journey.',
    price: 1999,
    features: ['Gym Access', 'Locker Access'],
    recommended: false,
  },
  {
    name: 'Standard',
    description: 'Everything you need for a complete fitness experience.',
    price: 2999,
    features: ['Everything in Basic', 'Boxing', 'Sauna', 'Steam Bath'],
    recommended: true,
  },
  {
    name: 'Premium',
    description: 'Ultimate fitness package with personalized attention.',
    price: 3999,
    features: ['Everything in Standard', 'Personal Trainer', 'Nutrition Plan', 'Priority Booking'],
    recommended: false,
  },
];

const Membership = () => {
  return (
    <section id="membership" className="py-20" style={{ backgroundColor: '#050505' }}>
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center text-4xl md:text-5xl font-bold mb-12">
          Membership <span className="text-yellow-500">Plans</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-[#1A1A1A] rounded-2xl p-8 flex flex-col transition-all duration-300 hover:transform hover:-translate-y-2 ${
                plan.recommended ? 'border-2 border-yellow-500 shadow-lg shadow-yellow-500/20' : 'border border-gray-800'
              }`}
            >
              {/* Animated Border for Recommended Plan */}
              {plan.recommended && (
                <div className="absolute -inset-0.5 rounded-2xl overflow-hidden -z-10">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 animate-spin-slow"></div>
                </div>
              )}
              
              {/* Card Content */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Header */}
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {plan.name}
                    </h3>
                    {plan.recommended && (
                      <span className="bg-yellow-500 text-black text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                        <span>🔥</span> Best Value
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-base">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-white text-4xl sm:text-5xl font-bold">
                    ₹{plan.price}
                  </span>
                  <span className="text-gray-400 text-base">
                    /month
                  </span>
                </div>

                <hr className="border-gray-700 mb-6" />

                {/* Features */}
                <ul className="flex flex-col gap-4 flex-1 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-base text-gray-300"
                    >
                      <span className="text-yellow-500 text-xl">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button 
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    plan.recommended 
                      ? 'bg-yellow-500 hover:bg-yellow-600 text-black' 
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;