import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckoutStep, ShippingInfo, PaymentInfo } from '../types';
import { useCart } from '../context/CartContext';

interface CheckoutViewProps {
  onComplete?: (orderId: string) => void;
  onCancel?: () => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ onComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>(CheckoutStep.SHIPPING);
  const { items, total, clearCart } = useCart();

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    email: '',
    firstName: '',
    lastName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'Korea, Republic of',
    phone: ''
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    method: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });

  const [acceptTerms, setAcceptTerms] = useState(false);

  const shipping = 5000; // Fixed shipping: ¥5,000
  const tax = 0; // No tax for demo
  const grandTotal = total + shipping + tax;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(CheckoutStep.PAYMENT);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(CheckoutStep.REVIEW);
  };

  const handlePlaceOrder = () => {
    if (!acceptTerms) {
      alert('Please accept the terms and conditions.');
      return;
    }

    // Generate order ID
    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;

    // Clear cart
    clearCart();

    // Move to confirmation
    setCurrentStep(CheckoutStep.CONFIRMATION);

    // Call completion callback
    if (onComplete) {
      onComplete(orderId);
    }
  };

  const stepLabels = {
    [CheckoutStep.SHIPPING]: 'Shipping Information',
    [CheckoutStep.PAYMENT]: 'Payment Method',
    [CheckoutStep.REVIEW]: 'Order Review',
    [CheckoutStep.CONFIRMATION]: 'Order Confirmed'
  };

  const stepNumbers = {
    [CheckoutStep.SHIPPING]: 1,
    [CheckoutStep.PAYMENT]: 2,
    [CheckoutStep.REVIEW]: 3,
    [CheckoutStep.CONFIRMATION]: 4
  };

  return (
    <div className="w-full max-w-[1280px] px-6 md:px-10 mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col items-center mb-12 md:mb-16 mt-4">
        <h2 className="text-[11px] font-medium tracking-[0.4em] uppercase mb-6 opacity-80">
          CHECKOUT
        </h2>
        <div className="text-[10px] font-bold tracking-wide uppercase opacity-60">
          Step {stepNumbers[currentStep]} of 4: {stepLabels[currentStep]}
        </div>
      </div>

      <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Main Content (Left 60%) */}
        <div className="flex-grow lg:w-3/5">
          {currentStep === CheckoutStep.SHIPPING && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-[11px] font-medium tracking-wide uppercase mb-8">
                Shipping Information
              </h3>
              <form onSubmit={handleShippingSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    EMAIL*
                  </label>
                  <input
                    type="email"
                    required
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      FIRST NAME*
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.firstName}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                      className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      LAST NAME*
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.lastName}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                      className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    ADDRESS LINE 1*
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.addressLine1}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, addressLine1: e.target.value })}
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    ADDRESS LINE 2
                  </label>
                  <input
                    type="text"
                    value={shippingInfo.addressLine2}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, addressLine2: e.target.value })}
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      CITY*
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                      className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      STATE*
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.state}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                      className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      POSTCODE*
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.postalCode}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                      className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      COUNTRY*
                    </label>
                    <select
                      required
                      value={shippingInfo.country}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })}
                      className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white appearance-none"
                    >
                      <option>Korea, Republic of</option>
                      <option>Japan</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    PHONE*
                  </label>
                  <input
                    type="tel"
                    required
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    placeholder="09012345678"
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white"
                  />
                  <p className="text-[10px] opacity-50 mt-1">
                    Example: 09012345678 (No hyphens. Single-byte)
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-4 mt-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all duration-300"
                >
                  CONTINUE TO PAYMENT
                </button>
              </form>
            </motion.div>
          )}

          {currentStep === CheckoutStep.PAYMENT && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-[11px] font-medium tracking-wide uppercase mb-8">
                Payment Method
              </h3>
              <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80 mb-2">
                    SELECT PAYMENT METHOD
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentInfo.method === 'card'}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: 'card' })}
                      className="w-4 h-4"
                    />
                    <span className="text-[11px] font-semibold tracking-wide uppercase">
                      Credit Card
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={paymentInfo.method === 'paypal'}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: 'paypal' })}
                      className="w-4 h-4"
                    />
                    <span className="text-[11px] font-semibold tracking-wide uppercase">
                      PayPal
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={paymentInfo.method === 'bank'}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: 'bank' })}
                      className="w-4 h-4"
                    />
                    <span className="text-[11px] font-semibold tracking-wide uppercase">
                      Bank Transfer
                    </span>
                  </label>
                </div>

                {paymentInfo.method === 'card' && (
                  <div className="flex flex-col gap-6 mt-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                        CARD NUMBER*
                      </label>
                      <input
                        type="text"
                        required
                        value={paymentInfo.cardNumber}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                          EXPIRY DATE*
                        </label>
                        <input
                          type="text"
                          required
                          value={paymentInfo.expiryDate}
                          onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                          CVV*
                        </label>
                        <input
                          type="text"
                          required
                          value={paymentInfo.cvv}
                          onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                          placeholder="123"
                          maxLength={3}
                          className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                        CARDHOLDER NAME*
                      </label>
                      <input
                        type="text"
                        required
                        value={paymentInfo.cardholderName}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardholderName: e.target.value })}
                        className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                      />
                    </div>
                  </div>
                )}

                {paymentInfo.method === 'paypal' && (
                  <div className="bg-gray-50 p-6 border border-gray-200 mt-4">
                    <p className="text-[11px] leading-relaxed opacity-80">
                      You will be redirected to PayPal to complete your payment securely.
                    </p>
                  </div>
                )}

                {paymentInfo.method === 'bank' && (
                  <div className="bg-gray-50 p-6 border border-gray-200 mt-4">
                    <p className="text-[11px] leading-relaxed opacity-80 mb-4">
                      Please transfer the total amount to:
                    </p>
                    <div className="text-[10px] font-mono space-y-1">
                      <p>Bank: HAAR Bank</p>
                      <p>Account: 1234-5678-9012</p>
                      <p>Swift: HAARJPXX</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-4 mt-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(CheckoutStep.SHIPPING)}
                    className="w-full border border-black py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-all duration-300"
                  >
                    BACK
                  </button>
                  <button
                    type="submit"
                    className="w-full bg-black text-white py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all duration-300"
                  >
                    CONTINUE TO REVIEW
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {currentStep === CheckoutStep.REVIEW && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-[11px] font-medium tracking-wide uppercase mb-8">
                Review Your Order
              </h3>

              {/* Shipping Address */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    SHIPPING ADDRESS
                  </h4>
                  <button
                    onClick={() => setCurrentStep(CheckoutStep.SHIPPING)}
                    className="text-[10px] font-bold underline uppercase opacity-60 hover:opacity-100"
                  >
                    EDIT
                  </button>
                </div>
                <div className="text-[11px] leading-relaxed opacity-80">
                  <p>{shippingInfo.firstName} {shippingInfo.lastName}</p>
                  <p>{shippingInfo.addressLine1}</p>
                  {shippingInfo.addressLine2 && <p>{shippingInfo.addressLine2}</p>}
                  <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.postalCode}</p>
                  <p>{shippingInfo.country}</p>
                  <p>{shippingInfo.phone}</p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    PAYMENT METHOD
                  </h4>
                  <button
                    onClick={() => setCurrentStep(CheckoutStep.PAYMENT)}
                    className="text-[10px] font-bold underline uppercase opacity-60 hover:opacity-100"
                  >
                    EDIT
                  </button>
                </div>
                <div className="text-[11px] leading-relaxed opacity-80">
                  {paymentInfo.method === 'card' && paymentInfo.cardNumber && (
                    <p>Credit Card ending in {paymentInfo.cardNumber.slice(-4)}</p>
                  )}
                  {paymentInfo.method === 'paypal' && <p>PayPal</p>}
                  {paymentInfo.method === 'bank' && <p>Bank Transfer</p>}
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3 mb-8 mt-8 pt-8 border-t border-gray-200">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-1"
                  id="terms"
                />
                <label htmlFor="terms" className="text-[11px] font-bold uppercase tracking-wide leading-tight cursor-pointer">
                  I accept the <button className="underline">terms and conditions</button> and <button className="underline">privacy policy</button>
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(CheckoutStep.PAYMENT)}
                  className="w-full border border-black py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-all duration-300"
                >
                  BACK
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={!acceptTerms}
                  className={`w-full py-4 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
                    acceptTerms
                      ? 'bg-black text-white hover:bg-zinc-800'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  PLACE ORDER
                </button>
              </div>
            </motion.div>
          )}

          {currentStep === CheckoutStep.CONFIRMATION && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-12"
            >
              <div className="mb-8">
                <div className="w-20 h-20 mx-auto mb-6 border-4 border-black rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[14px] font-bold tracking-wider uppercase mb-3">
                  Order Confirmed
                </h3>
                <p className="text-[11px] opacity-70 mb-6">
                  Thank you for your purchase!
                </p>
                <div className="text-[10px] font-mono opacity-50 mb-2">ORDER NUMBER</div>
                <div className="text-[13px] font-bold tracking-widest">
                  ORD-{Date.now().toString(36).toUpperCase()}
                </div>
              </div>

              <div className="text-[11px] leading-relaxed opacity-80 mb-8 max-w-md mx-auto">
                <p>
                  A confirmation email has been sent to <span className="font-bold">{shippingInfo.email}</span>.
                </p>
                <p className="mt-4">
                  Estimated delivery: 5-7 business days
                </p>
              </div>

              <div className="flex gap-4 max-w-md mx-auto">
                <button
                  onClick={onCancel}
                  className="w-full bg-black text-white py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all duration-300"
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Order Summary Sidebar (Right 40%) */}
        {currentStep !== CheckoutStep.CONFIRMATION && (
          <div className="lg:w-2/5">
            <div className="lg:sticky lg:top-32">
              <h3 className="text-[11px] font-medium tracking-wide uppercase mb-6">
                Order Summary
              </h3>

              <div className="border border-gray-200 p-6">
                {/* Items */}
                <div className="flex flex-col gap-4 mb-6 pb-6 border-b border-gray-200">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 bg-gray-100 flex-shrink-0">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover grayscale"
                        />
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-[10px] font-bold tracking-wide uppercase mb-1">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] opacity-60">
                          Size: {item.size} / Qty: {item.quantity}
                        </p>
                        <p className="text-[10px] font-bold mt-1">
                          {item.product.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 text-[11px]">
                  <div className="flex justify-between">
                    <span className="opacity-70">Subtotal</span>
                    <span className="font-bold">¥{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Shipping</span>
                    <span className="font-bold">¥{shipping.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-200">
                    <span className="font-bold uppercase tracking-wide">Total</span>
                    <span className="font-bold text-[13px]">¥{grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex justify-center gap-3 opacity-40">
                    <span className="text-[9px] font-bold">VISA</span>
                    <span className="text-[9px] font-bold">MASTERCARD</span>
                    <span className="text-[9px] font-bold">AMEX</span>
                    <span className="text-[9px] font-bold">PAYPAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutView;
