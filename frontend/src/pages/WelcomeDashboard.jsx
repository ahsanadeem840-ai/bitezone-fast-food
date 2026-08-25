import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Utensils, Coffee, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const WelcomeDashboard = () => {
  const { user } = useAuth();
  const userName = user?.name ? user.name.split(' ')[0] : 'Craver';

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      
      {/* Warm Welcome Greeting */}
      <div className="text-center space-y-3 max-w-2xl animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 text-red-700 text-xs font-black uppercase tracking-wider mb-2">
          <Flame className="w-4 h-4 text-red-600 animate-pulse" />
          <span>Login Successful</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tight">
          Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">{userName}! 👋</span>
        </h1>
        
        <p className="text-xl sm:text-2xl font-bold text-gray-600">
          Ready to satisfy your cravings?
        </p>
        
        <p className="text-sm text-gray-500 max-w-lg mx-auto">
          Choose a section below to explore our hot, freshly prepared menu items delivered straight to your door.
        </p>
      </div>

      {/* Two Large Visually Attractive Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        
        {/* Option 1: FAST FOODS */}
        <Link
          to="/fast-foods"
          className="group relative bg-gradient-to-br from-red-600 to-red-700 rounded-3xl p-8 sm:p-10 text-white overflow-hidden shadow-2xl shadow-red-600/30 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[340px] border-2 border-red-500/30"
        >
          {/* Background Decorative Blur & Image */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 opacity-20 group-hover:opacity-30 transition-opacity">
            <span className="text-[180px]">🍔</span>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner">
              🍔
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-yellow-300">
                Burgers, Pizzas & Wings
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
                FAST FOODS
              </h2>
            </div>
            <p className="text-sm text-red-100 max-w-xs leading-relaxed">
              Juicy Zinger burgers, cheesy pan pizzas, crispy fried chicken, loaded fries, hot dogs & tacos!
            </p>
          </div>

          <div className="relative z-10 pt-6 flex items-center justify-between border-t border-white/20">
            <span className="text-sm font-black text-yellow-300 group-hover:translate-x-1 transition-transform">
              Explore Fast Foods Catalog
            </span>
            <div className="w-10 h-10 rounded-full bg-white text-red-600 flex items-center justify-center group-hover:bg-yellow-300 group-hover:text-gray-900 transition-colors shadow-md">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </Link>

        {/* Option 2: DRINKS */}
        <Link
          to="/drinks"
          className="group relative bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl p-8 sm:p-10 text-white overflow-hidden shadow-2xl shadow-orange-500/30 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[340px] border-2 border-orange-400/30"
        >
          {/* Background Decorative Blur & Image */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 opacity-20 group-hover:opacity-30 transition-opacity">
            <span className="text-[180px]">🥤</span>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner">
              🥤
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-yellow-200">
                Sodas, Shakes & Coffee
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
                DRINKS
              </h2>
            </div>
            <p className="text-sm text-orange-100 max-w-xs leading-relaxed">
              Ice-cold Coca Cola, Pepsi, rich chocolate milkshakes, fresh mango shakes, hot coffee & karak chai!
            </p>
          </div>

          <div className="relative z-10 pt-6 flex items-center justify-between border-t border-white/20">
            <span className="text-sm font-black text-yellow-200 group-hover:translate-x-1 transition-transform">
              Explore Drinks Catalog
            </span>
            <div className="w-10 h-10 rounded-full bg-white text-orange-600 flex items-center justify-center group-hover:bg-yellow-300 group-hover:text-gray-900 transition-colors shadow-md">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </Link>

      </div>

    </div>
  );
};

export default WelcomeDashboard;
