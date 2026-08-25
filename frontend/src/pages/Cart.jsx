import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal, deliveryFee, grandTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto text-4xl shadow-inner">
          🛒
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-gray-900">Your Cart is Empty</h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Looks like you haven't added any food or drinks yet. Satisfy your cravings now!
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/fast-foods"
            className="w-full sm:w-auto px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-2xl shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
          >
            <span>Browse Fast Foods 🍔</span>
          </Link>
          <Link
            to="/drinks"
            className="w-full sm:w-auto px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-extrabold rounded-2xl shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Drinks 🥤</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-red-600" />
            <span>Your Shopping Cart</span>
          </h1>
          <p className="text-xs font-semibold text-gray-500 mt-1">
            Review your food selection before proceeding to checkout.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-red-600 transition-colors self-start sm:self-auto"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Entire Cart</span>
        </button>
      </div>

      {/* Main Cart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Item List (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-3xl p-4 sm:p-6 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6 hover:shadow-md transition-shadow"
            >
              {/* Product Thumbnail */}
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover flex-shrink-0 bg-gray-100"
              />

              {/* Product Details */}
              <div className="flex-1 space-y-1 text-center sm:text-left w-full">
                <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">
                  {item.subcategory}
                </span>
                <h3 className="font-extrabold text-lg text-gray-900 line-clamp-1">{item.name}</h3>
                <p className="text-xs font-bold text-gray-500">
                  Unit Price: <span className="text-gray-900">Rs. {item.price.toLocaleString()}</span>
                </p>
              </div>

              {/* Quantity Controls & Item Total */}
              <div className="flex sm:flex-col items-center justify-between sm:items-end w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                <div className="flex items-center bg-gray-100 rounded-xl p-1 border border-gray-200">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-gray-700 hover:bg-gray-200 font-bold transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-black text-gray-900">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-gray-700 hover:bg-gray-200 font-bold transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Item Total</p>
                  <p className="text-base font-black text-red-600">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}

          <div className="pt-2">
            <Link
              to="/fast-foods"
              className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping Food & Drinks</span>
            </Link>
          </div>
        </div>

        {/* Live Order Summary Sidebar (1 Col) */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl space-y-6 sticky top-24">
            
            <h2 className="text-xl font-black text-gray-900 border-b border-gray-100 pb-4">
              Live Order Summary
            </h2>

            {/* Price Calculations */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between font-bold text-gray-600">
                <span>Subtotal</span>
                <span className="text-gray-900">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-600">
                <span>Delivery Fee</span>
                <span className="text-gray-900">Rs. {deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-emerald-600">
                <span>Discount</span>
                <span>Rs. 0</span>
              </div>

              <div className="pt-4 border-t border-gray-200 flex justify-between items-baseline">
                <span className="text-base font-black text-gray-900">Grand Total</span>
                <span className="text-2xl font-black text-red-600">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-black text-base rounded-2xl shadow-xl shadow-red-500/30 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Value Trust Tag */}
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl text-xs text-gray-500 font-medium">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>Safe & Secure Checkout via EasyPaisa, JazzCash, or Cards.</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Cart;
