import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Heart, ShieldCheck, Truck, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Props Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-gray-800 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-red-600/10 text-red-500 flex items-center justify-center flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Fast Delivery</h4>
              <p className="text-xs text-gray-400">Hot & fresh in 30–45 mins</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-600/10 text-orange-500 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Secure Payment</h4>
              <p className="text-xs text-gray-400">EasyPaisa, JazzCash & Cards</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-yellow-600/10 text-yellow-500 flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">100% Fresh Quality</h4>
              <p className="text-xs text-gray-400">Premium ingredients only</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-500 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">24/7 Ordering</h4>
              <p className="text-xs text-gray-400">Satisfy cravings anytime</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-xl">
                🍔
              </div>
              <span className="text-2xl font-black text-white">
                Bite<span className="text-red-500">Zone</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              "Your Cravings. Our Zone." <br />
              Delivering hot, delicious burgers, pizzas, crispy chicken & refreshing drinks straight to your door.
            </p>
            <div className="flex gap-3 pt-2">
              <span className="px-3 py-1 bg-emerald-900/40 border border-emerald-700/50 text-emerald-400 text-xs font-bold rounded-lg">
                💚 EasyPaisa Accepted
              </span>
              <span className="px-3 py-1 bg-red-900/40 border border-red-700/50 text-red-400 text-xs font-bold rounded-lg">
                💚 JazzCash Accepted
              </span>
            </div>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Explore Menu</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/fast-foods" className="hover:text-red-400 transition-colors">🍔 Gourmet Burgers</Link></li>
              <li><Link to="/fast-foods" className="hover:text-red-400 transition-colors">🍕 Pan Pizzas</Link></li>
              <li><Link to="/fast-foods" className="hover:text-red-400 transition-colors">🍗 Crispy Fried Chicken</Link></li>
              <li><Link to="/fast-foods" className="hover:text-red-400 transition-colors">🍟 Loaded Fries</Link></li>
              <li><Link to="/drinks" className="hover:text-red-400 transition-colors">🥤 Chilled Soft Drinks</Link></li>
              <li><Link to="/drinks" className="hover:text-red-400 transition-colors">🧋 Creamy Milkshakes</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-red-400 transition-colors">Home Page</Link></li>
              <li><Link to="/welcome" className="hover:text-red-400 transition-colors">Dashboard</Link></li>
              <li><Link to="/my-orders" className="hover:text-red-400 transition-colors">Track My Orders</Link></li>
              <li><Link to="/profile" className="hover:text-red-400 transition-colors">My Profile</Link></li>
              <li><Link to="/register" className="hover:text-red-400 transition-colors">Create Account</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Contact BiteZone</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-red-500" />
                <span>+92 (021) 111-BITE-ZONE</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-red-500" />
                <span>support@bitezone.pk</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-red-500 mt-1" />
                <span>BiteZone Headquarters, Main Boulevard, Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 BiteZone. All rights reserved. "Your Cravings. Our Zone."</p>
          <div className="flex gap-6">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
