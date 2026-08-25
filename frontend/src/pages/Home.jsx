import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Utensils, Coffee, Star, Zap, ShieldCheck, Flame, ChevronRight, UserPlus, ShoppingCart, CreditCard, Smile } from 'lucide-react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [popularFastFoods, setPopularFastFoods] = useState([]);
  const [popularDrinks, setPopularDrinks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const res = await axios.get('/api/products');
        const foods = res.data.filter((p) => p.category === 'fast-food').slice(0, 4);
        const drinks = res.data.filter((p) => p.category === 'drinks').slice(0, 4);
        setPopularFastFoods(foods);
        setPopularDrinks(drinks);
      } catch (error) {
        console.error('Error loading products for homepage:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPopular();
  }, []);

  return (
    <div className="space-y-20 pb-16 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-red-700 via-red-600 to-orange-600 text-white rounded-b-[40px] lg:rounded-b-[60px] pt-12 pb-24 px-4 sm:px-6 lg:px-8 shadow-2xl shadow-red-700/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-yellow-300 text-xs sm:text-sm font-extrabold tracking-wide uppercase shadow-sm">
              <Flame className="w-4 h-4 text-yellow-300 animate-bounce" />
              <span>Fast & Fresh Food Delivery</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1]">
              Your Cravings. <br />
              <span className="text-yellow-300 drop-shadow-md">Our Zone.</span>
            </h1>

            <p className="text-lg sm:text-xl text-red-100 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Hot, fresh and delicious food delivered straight to your doorstep in 30–45 minutes. Satisfy your taste buds today!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                to="/fast-foods"
                className="w-full sm:w-auto px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black rounded-2xl shadow-xl shadow-yellow-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2 text-base"
              >
                <span>Order Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/drinks"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold rounded-2xl backdrop-blur-md hover:scale-105 transition-all flex items-center justify-center gap-2 text-base"
              >
                <Coffee className="w-5 h-5 text-yellow-300" />
                <span>Explore Drinks</span>
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/15 text-center lg:text-left">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">30 Min</p>
                <p className="text-xs text-red-200 font-medium">Average Delivery</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">4.9 ★</p>
                <p className="text-xs text-red-200 font-medium">Customer Rating</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">100%</p>
                <p className="text-xs text-red-200 font-medium">Fresh Quality</p>
              </div>
            </div>
          </div>

          {/* Hero Image / Banner */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80"
                alt="BiteZone Signature Burger"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="bg-red-600 text-white text-xs font-black uppercase px-3 py-1 rounded-lg w-max mb-2">
                  🔥 Best Seller
                </span>
                <p className="text-white font-black text-2xl">Zinger Burger Extra Crispy</p>
                <p className="text-yellow-300 font-bold text-lg">Rs. 650</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. TODAY'S SPECIAL DEALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
            <div className="space-y-4">
              <span className="bg-white text-red-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                Limited Time Offer
              </span>
              <h2 className="text-3xl sm:text-4xl font-black">BiteZone Craving Combo 🎉</h2>
              <p className="text-orange-100 font-medium">
                Get 2 Classic Burgers + 1 Large Loaded Fries + 2 Chilled Soft Drinks for only <strong className="text-yellow-300 text-xl">Rs. 1,450</strong> (Save Rs. 350)!
              </p>
              <Link
                to="/fast-foods"
                className="inline-flex items-center gap-2 bg-white text-red-600 font-black px-6 py-3 rounded-2xl hover:bg-yellow-300 hover:text-gray-900 transition-all shadow-md"
              >
                <span>Grab Combo Deal</span>
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f6?auto=format&fit=crop&w=800&q=80"
                alt="Craving Combo"
                className="w-full max-w-sm rounded-2xl shadow-2xl border-2 border-white/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR FAST FOODS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-red-600 font-extrabold text-sm uppercase tracking-wider">
              <Utensils className="w-4 h-4" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-1">
              Popular Fast Foods 🍔
            </h2>
          </div>
          <Link
            to="/fast-foods"
            className="flex items-center gap-1 font-bold text-red-600 hover:text-red-700 transition-colors"
          >
            <span>View All Fast Foods</span>
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 bg-gray-200 rounded-3xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularFastFoods.map((product) => (
              <ProductCard key={product._id || product.name} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 4. POPULAR DRINKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-orange-600 font-extrabold text-sm uppercase tracking-wider">
              <Coffee className="w-4 h-4" />
              <span>Chilled & Refreshing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-1">
              Popular Drinks 🥤
            </h2>
          </div>
          <Link
            to="/drinks"
            className="flex items-center gap-1 font-bold text-orange-600 hover:text-orange-700 transition-colors"
          >
            <span>View All Drinks</span>
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 bg-gray-200 rounded-3xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDrinks.map((product) => (
              <ProductCard key={product._id || product.name} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 5. HOW IT WORKS (4 STEPS) */}
      <section className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-red-500 font-extrabold text-xs uppercase tracking-widest">
              Simple & Fast
            </span>
            <h2 className="text-3xl sm:text-4xl font-black">How BiteZone Works</h2>
            <p className="text-gray-400 text-sm">
              Ordering your favorite food and drinks is quick and seamless in just 4 simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-gray-800/80 p-6 rounded-3xl border border-gray-700 space-y-4 text-center">
              <div className="w-14 h-14 rounded-2xl bg-red-600/20 text-red-500 font-black text-2xl flex items-center justify-center mx-auto">
                1
              </div>
              <UserPlus className="w-8 h-8 text-red-400 mx-auto" />
              <h3 className="font-extrabold text-lg">Create Account</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Sign up in under 30 seconds with your phone number and delivery address.
              </p>
            </div>

            <div className="bg-gray-800/80 p-6 rounded-3xl border border-gray-700 space-y-4 text-center">
              <div className="w-14 h-14 rounded-2xl bg-orange-600/20 text-orange-500 font-black text-2xl flex items-center justify-center mx-auto">
                2
              </div>
              <ShoppingCart className="w-8 h-8 text-orange-400 mx-auto" />
              <h3 className="font-extrabold text-lg">Choose Your Food</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Explore gourmet fast foods, crispy chicken, pizzas, and refreshing drinks.
              </p>
            </div>

            <div className="bg-gray-800/80 p-6 rounded-3xl border border-gray-700 space-y-4 text-center">
              <div className="w-14 h-14 rounded-2xl bg-yellow-600/20 text-yellow-500 font-black text-2xl flex items-center justify-center mx-auto">
                3
              </div>
              <CreditCard className="w-8 h-8 text-yellow-400 mx-auto" />
              <h3 className="font-extrabold text-lg">Checkout & Pay</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Select your payment method: EasyPaisa, JazzCash, or Credit/Debit Card.
              </p>
            </div>

            <div className="bg-gray-800/80 p-6 rounded-3xl border border-gray-700 space-y-4 text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 text-emerald-500 font-black text-2xl flex items-center justify-center mx-auto">
                4
              </div>
              <Smile className="w-8 h-8 text-emerald-400 mx-auto" />
              <h3 className="font-extrabold text-lg">Enjoy Your Meal</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Relax while our delivery rider arrives with hot, delicious food in 30–45 mins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE BITEZONE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Why Choose BiteZone?</h2>
          <p className="text-gray-500 text-sm mt-2">
            We are dedicated to delivering top tier quality, hygiene, and unbeatable flavor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto text-2xl font-bold">
              🔥
            </div>
            <h3 className="font-extrabold text-xl text-gray-900">Always Hot & Fresh</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Every meal is prepared fresh upon order placement with insulated thermal delivery packaging.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mx-auto text-2xl font-bold">
              ⚡
            </div>
            <h3 className="font-extrabold text-xl text-gray-900">Lightning Delivery</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Our dedicated fleet ensures your food reaches you piping hot in under 45 minutes guaranteed.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-bold">
              💚
            </div>
            <h3 className="font-extrabold text-xl text-gray-900">Local Payment Support</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Pay conveniently with EasyPaisa, JazzCash, or standard Credit & Debit bank cards.
            </p>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex justify-center gap-1 text-yellow-400 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-6 h-6 fill-yellow-400" />
            ))}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">What Food Lovers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <p className="text-xs text-gray-600 italic leading-relaxed">
              "The Zinger Burger was super crispy and hot! Delivery arrived in just 25 minutes. BiteZone is now my go-to fast food app."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 font-bold text-red-600 flex items-center justify-center">
                AH
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">Ahsan Khan</p>
                <p className="text-[10px] text-gray-400">Verified Customer • Karachi</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <p className="text-xs text-gray-600 italic leading-relaxed">
              "EasyPaisa payment worked flawlessly and the loaded fries were dripping with cheese. 10/10 recommend BiteZone!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 font-bold text-orange-600 flex items-center justify-center">
                MA
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">Maria Ahmed</p>
                <p className="text-[10px] text-gray-400">Verified Customer • Lahore</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <p className="text-xs text-gray-600 italic leading-relaxed">
              "Best Mango Milkshake in town! Loved the clean UI and live order status updates."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-100 font-bold text-yellow-600 flex items-center justify-center">
                UZ
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">Usman Zafar</p>
                <p className="text-[10px] text-gray-400">Verified Customer • Islamabad</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 via-red-700 to-orange-600 rounded-3xl p-10 sm:p-16 text-center text-white space-y-6 shadow-2xl">
          <h2 className="text-3xl sm:text-5xl font-black">Ready to Satisfy Your Cravings?</h2>
          <p className="text-red-100 max-w-xl mx-auto text-base">
            Join thousands of happy food lovers. Order delicious fast foods and cold drinks now!
          </p>
          <div className="pt-2">
            <Link
              to="/fast-foods"
              className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-lg px-8 py-4 rounded-2xl shadow-xl shadow-yellow-500/20 hover:scale-105 transition-all"
            >
              <span>Browse BiteZone Menu</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
