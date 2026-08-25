import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ShoppingBag, CheckCircle, Truck, Package, Utensils } from 'lucide-react';
import axios from 'axios';

const statusBadges = {
  'Order Confirmed': { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200', icon: CheckCircle },
  Preparing: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200', icon: Utensils },
  'Out for Delivery': { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200', icon: Truck },
  Delivered: { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-200', icon: Package },
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get('/api/orders/my-orders');
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching order history:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-48 bg-gray-200 rounded-3xl animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="border-b border-gray-200 pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <Clock className="w-8 h-8 text-red-600" />
            <span>My Orders History</span>
          </h1>
          <p className="text-xs font-semibold text-gray-500 mt-1">
            Track previous orders, view receipts, and monitor live delivery status.
          </p>
        </div>
        <Link
          to="/fast-foods"
          className="hidden sm:inline-flex px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
        >
          New Order 🍔
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-4">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-gray-800">No orders placed yet</h3>
            <p className="text-xs text-gray-500">You haven't placed any food orders with BiteZone yet.</p>
          </div>
          <Link
            to="/fast-foods"
            className="inline-block px-6 py-3 bg-red-600 text-white font-black text-xs rounded-xl shadow-md"
          >
            Explore Menu Now
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const statusConfig = statusBadges[order.status] || statusBadges['Order Confirmed'];
            const StatusIcon = statusConfig.icon;

            return (
              <div
                key={order._id || order.orderNumber}
                className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow space-y-6"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-black text-gray-900">{order.orderNumber}</span>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span>{order.status || 'Order Confirmed'}</span>
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-400">
                      Placed on: {new Date(order.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Grand Total</p>
                    <p className="text-xl font-black text-red-600">Rs. {order.total?.toLocaleString()}</p>
                  </div>
                </div>

                {/* Items Row */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Ordered Items</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-gray-50 p-2.5 rounded-2xl border border-gray-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-cover bg-white"
                        />
                        <div className="flex-1">
                          <p className="font-extrabold text-xs text-gray-900 line-clamp-1">{item.name}</p>
                          <p className="text-[11px] text-gray-500 font-semibold">
                            Quantity: <strong className="text-gray-900">{item.quantity}</strong> × Rs. {item.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery & Payment Info Footer */}
                <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-semibold text-gray-500 gap-2">
                  <div>
                    Delivery to: <strong className="text-gray-900">{order.deliveryDetails?.address}</strong>
                  </div>
                  <div>
                    Paid via: <strong className="text-emerald-600">💚 {order.paymentMethod}</strong>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default MyOrders;
