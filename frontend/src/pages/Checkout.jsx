import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, MapPin, CreditCard, Phone, CheckCircle, ArrowLeft, ShoppingBag } from 'lucide-react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cartItems, subtotal, deliveryFee, grandTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Delivery Details state (pre-filled with user profile data)
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: 'Karachi',
    postalCode: '75500',
    instructions: '',
  });

  const [addressConfirmed, setAddressConfirmed] = useState(true);

  // Payment Method selection
  const [paymentMethod, setPaymentMethod] = useState('EasyPaisa');
  const [paymentDetails, setPaymentDetails] = useState({
    accountPhone: user?.phone || '',
    cardHolder: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleDeliveryChange = (e) => {
    setDeliveryDetails({ ...deliveryDetails, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (cartItems.length === 0) {
      setErrorMsg('Your shopping cart is empty.');
      return;
    }

    if (!deliveryDetails.name || !deliveryDetails.phone || !deliveryDetails.address) {
      setErrorMsg('Please complete all required delivery details.');
      return;
    }

    if (!addressConfirmed) {
      setErrorMsg('Please confirm your delivery address before placing the order.');
      return;
    }

    // Payment validation
    if (paymentMethod === 'EasyPaisa' || paymentMethod === 'JazzCash') {
      if (!paymentDetails.accountPhone || paymentDetails.accountPhone.length < 10) {
        setErrorMsg(`Please enter a valid ${paymentMethod} mobile number.`);
        return;
      }
    } else if (paymentMethod === 'Credit / Debit Card') {
      if (!paymentDetails.cardNumber || !paymentDetails.cardHolder || !paymentDetails.expiryDate || !paymentDetails.cvv) {
        setErrorMsg('Please enter all card details correctly.');
        return;
      }
    }

    setLoading(true);

    try {
      // Prepare masked payment details for security
      const sanitizedPaymentDetails = {
        accountPhone: paymentDetails.accountPhone,
        cardHolder: paymentDetails.cardHolder,
        cardNumberMasked: paymentDetails.cardNumber
          ? `****-****-****-${paymentDetails.cardNumber.slice(-4)}`
          : undefined,
      };

      const payload = {
        items: cartItems.map((item) => ({
          product: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        deliveryDetails,
        paymentMethod,
        paymentDetails: sanitizedPaymentDetails,
      };

      const response = await axios.post('/api/orders', payload);
      const placedOrder = response.data.order;

      clearCart();
      navigate('/order-confirmation', { state: { order: placedOrder } });
    } catch (error) {
      console.error('Order Placement Error:', error);
      setErrorMsg(error.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-black text-gray-900">Your cart is empty!</h2>
        <p className="text-xs text-gray-500">Add items to your cart before proceeding to checkout.</p>
        <Link to="/fast-foods" className="inline-block px-6 py-3 bg-red-600 text-white font-bold rounded-xl">
          Return to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Checkout & Bill Summary</h1>
          <p className="text-xs font-semibold text-gray-500 mt-1">
            Confirm your items, delivery location, and payment option to complete your order.
          </p>
        </div>
        <Link to="/cart" className="flex items-center gap-2 text-xs font-bold text-red-600 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </Link>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs font-bold animate-shake">
          {errorMsg}
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Delivery Address & Payment Method (2 Cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* SECTION 1: DELIVERY ADDRESS */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-md space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-extrabold text-lg text-gray-900">1. Delivery Address</h2>
                  <p className="text-[11px] text-gray-500">Confirm where BiteZone rider should deliver your food</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={deliveryDetails.name}
                  onChange={handleDeliveryChange}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Phone Number *
                </label>
                <input
                  type="text"
                  name="phone"
                  value={deliveryDetails.phone}
                  onChange={handleDeliveryChange}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Street Address *
                </label>
                <input
                  type="text"
                  name="address"
                  value={deliveryDetails.address}
                  onChange={handleDeliveryChange}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={deliveryDetails.city}
                  onChange={handleDeliveryChange}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Postal Code
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={deliveryDetails.postalCode}
                  onChange={handleDeliveryChange}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Delivery Instructions (Optional)
                </label>
                <input
                  type="text"
                  name="instructions"
                  value={deliveryDetails.instructions}
                  onChange={handleDeliveryChange}
                  placeholder="e.g. Ring the bell twice, leave with gate security"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>

            {/* Address Confirmation Checkbox */}
            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="confirmAddress"
                checked={addressConfirmed}
                onChange={(e) => setAddressConfirmed(e.target.checked)}
                className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
              />
              <label htmlFor="confirmAddress" className="text-xs font-bold text-gray-800 cursor-pointer">
                I confirm that this delivery address and phone number are correct.
              </label>
            </div>
          </div>

          {/* SECTION 2: PAYMENT METHOD */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-md space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-lg text-gray-900">2. Select Payment Method</h2>
                <p className="text-[11px] text-gray-500">Choose your preferred checkout payment channel</p>
              </div>
            </div>

            {/* Payment Method Selector Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Option: EasyPaisa */}
              <button
                type="button"
                onClick={() => setPaymentMethod('EasyPaisa')}
                className={`p-4 rounded-2xl border-2 text-left transition-all space-y-2 ${
                  paymentMethod === 'EasyPaisa'
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-emerald-600 text-sm">💚 EasyPaisa</span>
                  {paymentMethod === 'EasyPaisa' && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-gray-500 font-medium">Instant mobile wallet checkout</p>
              </button>

              {/* Option: JazzCash */}
              <button
                type="button"
                onClick={() => setPaymentMethod('JazzCash')}
                className={`p-4 rounded-2xl border-2 text-left transition-all space-y-2 ${
                  paymentMethod === 'JazzCash'
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-red-600 text-sm">💚 JazzCash</span>
                  {paymentMethod === 'JazzCash' && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-gray-500 font-medium">Fast JazzCash account payment</p>
              </button>

              {/* Option: Credit/Debit Card */}
              <button
                type="button"
                onClick={() => setPaymentMethod('Credit / Debit Card')}
                className={`p-4 rounded-2xl border-2 text-left transition-all space-y-2 ${
                  paymentMethod === 'Credit / Debit Card'
                    ? 'border-red-500 bg-red-50/50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-gray-900 text-sm">💳 Bank Card</span>
                  {paymentMethod === 'Credit / Debit Card' && <CheckCircle className="w-4 h-4 text-red-600" />}
                </div>
                <p className="text-[10px] text-gray-500 font-medium">Visa / Mastercard / PayPak</p>
              </button>

            </div>

            {/* Conditional Payment Inputs */}
            {(paymentMethod === 'EasyPaisa' || paymentMethod === 'JazzCash') && (
              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-3">
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider">
                  {paymentMethod} Account Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-3 text-emerald-600" />
                  <input
                    type="text"
                    name="accountPhone"
                    value={paymentDetails.accountPhone}
                    onChange={handlePaymentChange}
                    placeholder="e.g. 03001234567"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-emerald-300 rounded-xl text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
                <p className="text-[10px] text-emerald-700 font-medium">
                  An instant payment approval prompt will be sent to your {paymentMethod} app.
                </p>
              </div>
            )}

            {paymentMethod === 'Credit / Debit Card' && (
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Cardholder Name *
                  </label>
                  <input
                    type="text"
                    name="cardHolder"
                    value={paymentDetails.cardHolder}
                    onChange={handlePaymentChange}
                    placeholder="e.g. AHSAN KHAN"
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 uppercase"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Card Number *
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={paymentDetails.cardNumber}
                    onChange={handlePaymentChange}
                    placeholder="4532 •••• •••• 8912"
                    maxLength="16"
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 tracking-widest"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Expiry Date (MM/YY) *
                    </label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={paymentDetails.expiryDate}
                      onChange={handlePaymentChange}
                      placeholder="12/28"
                      maxLength="5"
                      className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      CVV *
                    </label>
                    <input
                      type="password"
                      name="cvv"
                      value={paymentDetails.cvv}
                      onChange={handlePaymentChange}
                      placeholder="123"
                      maxLength="4"
                      className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900"
                      required
                    />
                  </div>
                </div>
                
                <p className="text-[10px] text-gray-500 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Your card info is encrypted and never stored on our database.
                </p>
              </div>
            )}

          </div>

        </div>

        {/* Right Column: Order Item Summary Breakdown (1 Col) */}
        <div className="lg:col-span-1 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl space-y-6 sticky top-24">
            
            <h2 className="text-xl font-black text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-red-600" />
              <span>Order Summary</span>
            </h2>

            {/* Selected Item List */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item._id} className="flex items-center justify-between text-xs py-1 border-b border-gray-50">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{item.name}</span>
                    <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-black text-[10px]">
                      × {item.quantity}
                    </span>
                  </div>
                  <span className="font-extrabold text-gray-900">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Bill Totals */}
            <div className="space-y-3 text-xs pt-2 border-t border-gray-200">
              <div className="flex justify-between font-bold text-gray-600">
                <span>Subtotal</span>
                <span className="text-gray-900">Rs. {subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between font-bold text-gray-600">
                <span>Delivery Fee</span>
                <span className="text-gray-900">Rs. {deliveryFee.toLocaleString()}</span>
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
                <span className="text-sm font-black text-gray-900">TOTAL</span>
                <span className="text-2xl font-black text-red-600">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Selected Payment Display */}
            <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200 text-xs font-bold text-gray-700 flex justify-between">
              <span>Selected Method:</span>
              <span className="text-red-600 font-extrabold">{paymentMethod}</span>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-black text-base rounded-2xl shadow-xl shadow-red-500/30 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? 'Processing Order...' : 'Place Order Now 🎉'}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;
