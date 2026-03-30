import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PaymentCard } from '../types';

// Mock payment card data
const initialCards: PaymentCard[] = [
  {
    id: 'card1',
    cardType: 'visa',
    last4: '4242',
    expiryMonth: '12',
    expiryYear: '25',
    cardholderName: 'JIWON JEONG',
    isDefault: true
  },
  {
    id: 'card2',
    cardType: 'mastercard',
    last4: '8888',
    expiryMonth: '08',
    expiryYear: '26',
    cardholderName: 'JIWON JEONG',
    isDefault: false
  }
];

const PaymentCardsView: React.FC = () => {
  const [cards, setCards] = useState<PaymentCard[]>(initialCards);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });

  const detectCardType = (number: string): PaymentCard['cardType'] => {
    const cleaned = number.replace(/\s/g, '');
    if (cleaned.startsWith('4')) return 'visa';
    if (cleaned.startsWith('5')) return 'mastercard';
    if (cleaned.startsWith('3')) return 'amex';
    return 'discover';
  };

  const getCardTypeName = (type: PaymentCard['cardType']) => {
    switch (type) {
      case 'visa':
        return 'VISA';
      case 'mastercard':
        return 'MASTERCARD';
      case 'amex':
        return 'AMEX';
      case 'discover':
        return 'DISCOVER';
    }
  };

  const handleAddNew = () => {
    setFormData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: ''
    });
    setIsFormOpen(true);
  };

  const handleRemove = (id: string) => {
    if (confirm('Are you sure you want to remove this payment method?')) {
      setCards(cards.filter((card) => card.id !== id));
    }
  };

  const handleSetDefault = (id: string) => {
    setCards(
      cards.map((card) => ({
        ...card,
        isDefault: card.id === id
      }))
    );
  };

  const handleCardNumberChange = (value: string) => {
    // Format card number with spaces
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    setFormData({ ...formData, cardNumber: formatted });
  };

  const handleExpiryChange = (value: string) => {
    // Format expiry date as MM/YY
    const cleaned = value.replace(/\D/g, '');
    let formatted = cleaned;
    if (cleaned.length >= 2) {
      formatted = cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    setFormData({ ...formData, expiryDate: formatted });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cardType = detectCardType(formData.cardNumber);
    const last4 = formData.cardNumber.replace(/\s/g, '').slice(-4);
    const [expiryMonth, expiryYear] = formData.expiryDate.split('/');

    const newCard: PaymentCard = {
      id: `card${Date.now()}`,
      cardType,
      last4,
      expiryMonth,
      expiryYear,
      cardholderName: formData.cardholderName,
      isDefault: cards.length === 0 // First card is default
    };

    setCards([...cards, newCard]);
    setIsFormOpen(false);
    setFormData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: ''
    });
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setFormData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: ''
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-[11px] font-medium tracking-wide uppercase">Payment Methods</h3>
        <button
          onClick={handleAddNew}
          className="text-[10px] font-bold tracking-wide uppercase border border-black px-4 py-2 bg-black text-white hover:bg-zinc-800 transition-all duration-200"
        >
          Add Payment Method
        </button>
      </div>

      {/* Card Form */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 overflow-hidden"
          >
            <div className="border border-black p-6 bg-gray-50">
              <h4 className="text-[11px] font-bold tracking-wide uppercase mb-6">
                New Payment Method
              </h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    CARD NUMBER*
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cardNumber}
                    onChange={(e) => handleCardNumberChange(e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white"
                  />
                  {formData.cardNumber && (
                    <p className="text-[9px] opacity-60 mt-1">
                      Detected: {getCardTypeName(detectCardType(formData.cardNumber))}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      EXPIRY DATE*
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.expiryDate}
                      onChange={(e) => handleExpiryChange(e.target.value)}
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
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                      placeholder="123"
                      maxLength={4}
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
                    value={formData.cardholderName}
                    onChange={(e) =>
                      setFormData({ ...formData, cardholderName: e.target.value.toUpperCase() })
                    }
                    placeholder="FULL NAME"
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white uppercase"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="w-full border border-black py-3 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all duration-200"
                  >
                    Add Card
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cards List */}
      {cards.length === 0 ? (
        <div className="text-center py-12 opacity-60">
          <p className="text-[11px] tracking-wide uppercase">No saved payment methods</p>
        </div>
      ) : (
        <div className="space-y-4">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="border border-gray-200 p-6 relative"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Card Info */}
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[11px] font-bold tracking-widest uppercase">
                      {getCardTypeName(card.cardType)}
                    </span>
                    {card.isDefault && (
                      <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-1 bg-black text-white">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-mono mb-2">•••• •••• •••• {card.last4}</p>
                  <p className="text-[10px] opacity-60">
                    Expires {card.expiryMonth}/{card.expiryYear}
                  </p>
                  <p className="text-[10px] opacity-60 mt-1">{card.cardholderName}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 md:w-48">
                  {!card.isDefault && (
                    <button
                      onClick={() => handleSetDefault(card.id)}
                      className="text-[10px] font-bold tracking-wide uppercase border border-gray-300 px-4 py-2 hover:border-black transition-all duration-200"
                    >
                      Set as Default
                    </button>
                  )}
                  <button
                    onClick={() => handleRemove(card.id)}
                    className="text-[10px] font-bold tracking-wide uppercase border border-red-600 text-red-600 px-4 py-2 hover:bg-red-50 transition-all duration-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Security Note */}
      <div className="mt-8 p-6 bg-gray-50 border border-gray-200">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 mt-0.5 flex-shrink-0 opacity-60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <div>
            <h4 className="text-[10px] font-bold tracking-wide uppercase mb-2">
              Security & Privacy
            </h4>
            <p className="text-[10px] leading-relaxed opacity-70">
              All payment information is encrypted and stored securely. We never share your payment
              details with third parties. Your CVV is never stored.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PaymentCardsView;
