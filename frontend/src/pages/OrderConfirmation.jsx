import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle, Clock, MapPin, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';

const OrderConfirmation = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/my-orders" replace />;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      
      {/* Celebration Header */}
      <div className="bg-gradient-to-br from-red-600 to-orange-500 rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-2xl relative overflow-hidden">
        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle className="w-12 h-12 text-yellow-300 animate-bounce" />
        </div>
        
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          🎉 Order Confirmed!
        </h1>
        
        <p className="text-lg font-extrabold text-yellow-300">
          Thank you for ordering from BiteZone!
        </p>

        <p className="text-xs text-red-100 max-w-md mx-auto">
          Your order has been received by our kitchen. Our chef is preparing your meal fresh!
        </p>

        <div className="pt-2">
          <span className="inline-block bg-white text-gray-900 font-black text-sm px-5 py-2.5 rounded-full shadow-md">
            Order Number: <span className="text-red-600">{order.orderNumber}</span>
          </span>
        </div>
      </div>

      {/* Delivery ETA Card */}
      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-6 flex items-center gap-4 text-emerald-900 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
          <Clock className="w-6 h-6 animate-spin" />
        </div>
        <div>
          <h3 className="font-extrabold text-base">Estimated Delivery Time</h3>
          <p className="text-2xl font-black text-emerald-700">{order.estimatedDeliveryTime || '30–45 minutes'}</p>
        </div>
      </div>

      {/* Order Details Receipt */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg space-y-6">
        <h2 className="text-xl font-black text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-red-600" />
          <span>Receipt Breakdown</span>
        </h2>

        {/* Customer & Delivery Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-600 border-b border-gray-100 pb-4">
          <div className="space-y-1">
            <p className="font-bold text-gray-400 uppercase">Customer Name</p>
            <p className="text-sm font-extrabold text-gray-900">{order.deliveryDetails?.name}</p>
            <p className="text-gray-500">{order.deliveryDetails?.phone}</p>
          </div>

          <div className="space-y-1">
            <p className="font-bold text-gray-400 uppercase">Delivery Address</p>
            <p className="text-sm font-extrabold text-gray-900">{order.deliveryDetails?.address}</p>
            <p className="text-gray-500">{order.deliveryDetails?.city}</p>
          </div>

          <div className="space-y-1 pt-2">
            <p className="font-bold text-gray-400 uppercase">Payment Method</p>
            <p className="text-sm font-extrabold text-emerald-600">💚 {order.paymentMethod}</p>
          </div>

          <div className="space-y-1 pt-2">
            <p className="font-bold text-gray-400 uppercase">Order Status</p>
            <span className="inline-block px-3 py-1 bg-red-100 text-red-700 font-extrabold text-xs rounded-full">
              {order.status || 'Order Confirmed'}
            </span>
          </div>
        </div>

        {/* Ordered Items Table */}
        <div className="space-y-3">
          <h3 className="font-bold text-xs uppercase tracking-wider text-gray-400">Ordered Items</h3>
          <div className="space-y-2">
            {order.items?.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-2 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 rounded-xl object-cover bg-gray-100"
                  />
                  <div>
                    <p className="font-extrabold text-gray-900">{item.name}</p>
                    <p className="text-gray-400">Rs. {item.price} × {item.quantity}</p>
                  </div>
                </div>
                <span className="font-extrabold text-gray-900">
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Total Summary */}
        <div className="space-y-2 pt-2 text-xs">
          <div className="flex justify-between text-gray-600 font-bold">
            <span>Subtotal</span>
            <span>Rs. {order.subtotal?.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-gray-600 font-bold">
            <span>Delivery Fee</span>
            <span>Rs. {order.deliveryFee?.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-200">
            <span>Total Amount Paid</span>
            <span className="text-red-600 text-xl">Rs. {order.total?.toLocaleString()}</span>
          </div>
        </div>

      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Link
          to="/my-orders"
          className="flex-1 py-4 bg-gray-900 hover:bg-black text-white font-extrabold rounded-2xl text-center shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <span>Track Order History</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
        <Link
          to="/fast-foods"
          className="flex-1 py-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-extrabold rounded-2xl text-center transition-all"
        >
          Order More Food
        </Link>
      </div>

    </div>
  );
};

export default OrderConfirmation;
