import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Order, OrderStatus } from '../types';

// Mock order data
const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2026010401',
    date: '2026-01-04',
    status: 'processing',
    items: [
      {
        product: {
          id: 1,
          name: 'CROSS CHARM RING',
          price: '¥45,000',
          priceValue: 45000,
          images: ['/placeholder-ring.jpg'],
          sizes: [6, 7, 8, 9]
        },
        size: 7,
        quantity: 1,
        price: 45000
      }
    ],
    subtotal: 45000,
    shipping: 5000,
    tax: 0,
    total: 50000,
    shippingAddress: {
      id: 'addr1',
      firstName: 'JIWON',
      lastName: 'JEONG',
      addressLine1: '123 Fashion Street',
      city: 'Seoul',
      state: 'Seoul',
      postalCode: '12345',
      country: 'Korea, Republic of',
      phone: '821012345678',
      isDefault: true
    },
    paymentMethod: 'Credit Card',
    trackingNumber: 'TR-1234567890'
  },
  {
    id: '2',
    orderNumber: 'ORD-2026010202',
    date: '2026-01-02',
    status: 'shipped',
    items: [
      {
        product: {
          id: 2,
          name: 'SILVER CHAIN NECKLACE',
          price: '¥65,000',
          priceValue: 65000,
          images: ['/placeholder-necklace.jpg']
        },
        size: 0,
        quantity: 1,
        price: 65000
      }
    ],
    subtotal: 65000,
    shipping: 5000,
    tax: 0,
    total: 70000,
    shippingAddress: {
      id: 'addr1',
      firstName: 'JIWON',
      lastName: 'JEONG',
      addressLine1: '123 Fashion Street',
      city: 'Seoul',
      state: 'Seoul',
      postalCode: '12345',
      country: 'Korea, Republic of',
      phone: '821012345678',
      isDefault: true
    },
    paymentMethod: 'PayPal',
    trackingNumber: 'TR-0987654321'
  },
  {
    id: '3',
    orderNumber: 'ORD-2025122803',
    date: '2025-12-28',
    status: 'delivered',
    items: [
      {
        product: {
          id: 3,
          name: 'GOTHIC BRACELET',
          price: '¥35,000',
          priceValue: 35000,
          images: ['/placeholder-bracelet.jpg']
        },
        size: 0,
        quantity: 2,
        price: 70000
      }
    ],
    subtotal: 70000,
    shipping: 5000,
    tax: 0,
    total: 75000,
    shippingAddress: {
      id: 'addr1',
      firstName: 'JIWON',
      lastName: 'JEONG',
      addressLine1: '123 Fashion Street',
      city: 'Seoul',
      state: 'Seoul',
      postalCode: '12345',
      country: 'Korea, Republic of',
      phone: '821012345678',
      isDefault: true
    },
    paymentMethod: 'Credit Card'
  }
];

const OrderHistoryView: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<OrderStatus | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filters: Array<{ value: OrderStatus | 'all'; label: string }> = [
    { value: 'all', label: 'All' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const filteredOrders = selectedFilter === 'all'
    ? mockOrders
    : mockOrders.filter(order => order.status === selectedFilter);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'shipped':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleOrderClick = (order: Order) => {
    setSelectedOrder(order);
  };

  const closeModal = () => {
    setSelectedOrder(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <h3 className="text-[11px] font-medium tracking-wide uppercase mb-8">Order History</h3>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setSelectedFilter(filter.value)}
            className={`text-[10px] font-bold tracking-wide uppercase border px-4 py-2 transition-all duration-200 ${
              selectedFilter === filter.value
                ? 'border-black bg-black text-white'
                : 'border-black bg-white text-black hover:bg-gray-50'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12 opacity-60">
          <p className="text-[11px] tracking-wide uppercase">No orders found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOrders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="border border-gray-200 p-6 cursor-pointer hover:border-black transition-colors"
              onClick={() => handleOrderClick(order)}
            >
              {/* Order Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase mb-1">
                    {order.orderNumber}
                  </p>
                  <p className="text-[10px] opacity-60">{order.date}</p>
                </div>
                <span
                  className={`text-[9px] font-bold tracking-wider uppercase px-2 py-1 border ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>

              {/* Order Item (First Item) */}
              <div className="flex gap-4 mb-4">
                <div className="w-20 h-20 bg-gray-100 flex-shrink-0 flex items-center justify-center">
                  <div className="text-[8px] text-center opacity-40 px-2">
                    IMAGE<br />PLACEHOLDER
                  </div>
                </div>
                <div className="flex-grow">
                  <h4 className="text-[10px] font-bold tracking-wide uppercase mb-1">
                    {order.items[0].product.name}
                  </h4>
                  {order.items[0].size > 0 && (
                    <p className="text-[10px] opacity-60 mb-1">Size: {order.items[0].size}</p>
                  )}
                  <p className="text-[10px] opacity-60">Qty: {order.items[0].quantity}</p>
                  {order.items.length > 1 && (
                    <p className="text-[9px] opacity-50 mt-2">
                      +{order.items.length - 1} more item{order.items.length > 2 ? 's' : ''}
                    </p>
                  )}
                </div>
              </div>

              {/* Order Total */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between">
                  <span className="text-[10px] font-bold tracking-wide uppercase opacity-70">
                    Total
                  </span>
                  <span className="text-[11px] font-bold">¥{order.total.toLocaleString()}</span>
                </div>
              </div>

              {/* Tracking Number */}
              {order.trackingNumber && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-[9px] opacity-50">Tracking: {order.trackingNumber}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-[20px] font-bold opacity-60 hover:opacity-100"
            >
              ×
            </button>

            {/* Order Details */}
            <h3 className="text-[12px] font-bold tracking-widest uppercase mb-6">
              Order Details
            </h3>

            <div className="space-y-6">
              {/* Order Info */}
              <div className="pb-6 border-b border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[9px] font-bold tracking-widest uppercase opacity-60 mb-1">
                      Order Number
                    </p>
                    <p className="text-[11px] font-bold">{selectedOrder.orderNumber}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold tracking-widest uppercase opacity-60 mb-1">
                      Date
                    </p>
                    <p className="text-[11px]">{selectedOrder.date}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold tracking-widest uppercase opacity-60 mb-1">
                      Status
                    </p>
                    <span
                      className={`inline-block text-[9px] font-bold tracking-wider uppercase px-2 py-1 border ${getStatusColor(
                        selectedOrder.status
                      )}`}
                    >
                      {selectedOrder.status}
                    </span>
                  </div>
                  {selectedOrder.trackingNumber && (
                    <div>
                      <p className="text-[9px] font-bold tracking-widest uppercase opacity-60 mb-1">
                        Tracking Number
                      </p>
                      <p className="text-[11px]">{selectedOrder.trackingNumber}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Items */}
              <div>
                <h4 className="text-[10px] font-bold tracking-widest uppercase mb-4">Items</h4>
                <div className="space-y-4">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b border-gray-100">
                      <div className="w-16 h-16 bg-gray-100 flex-shrink-0 flex items-center justify-center">
                        <div className="text-[7px] text-center opacity-40">IMG</div>
                      </div>
                      <div className="flex-grow">
                        <h5 className="text-[10px] font-bold tracking-wide uppercase mb-1">
                          {item.product.name}
                        </h5>
                        {item.size > 0 && (
                          <p className="text-[10px] opacity-60">Size: {item.size}</p>
                        )}
                        <p className="text-[10px] opacity-60">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold">¥{item.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <h4 className="text-[10px] font-bold tracking-widest uppercase mb-3">
                  Shipping Address
                </h4>
                <div className="text-[11px] leading-relaxed opacity-80">
                  <p>
                    {selectedOrder.shippingAddress.firstName}{' '}
                    {selectedOrder.shippingAddress.lastName}
                  </p>
                  <p>{selectedOrder.shippingAddress.addressLine1}</p>
                  {selectedOrder.shippingAddress.addressLine2 && (
                    <p>{selectedOrder.shippingAddress.addressLine2}</p>
                  )}
                  <p>
                    {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}{' '}
                    {selectedOrder.shippingAddress.postalCode}
                  </p>
                  <p>{selectedOrder.shippingAddress.country}</p>
                  <p>{selectedOrder.shippingAddress.phone}</p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="pt-4 border-t border-gray-200">
                <div className="space-y-2 text-[11px]">
                  <div className="flex justify-between">
                    <span className="opacity-70">Subtotal</span>
                    <span>¥{selectedOrder.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Shipping</span>
                    <span>¥{selectedOrder.shipping.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Tax</span>
                    <span>¥{selectedOrder.tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200 font-bold">
                    <span className="uppercase tracking-wide">Total</span>
                    <span className="text-[13px]">¥{selectedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-4 border-t border-gray-100">
                <p className="text-[10px] font-bold tracking-widest uppercase opacity-60 mb-1">
                  Payment Method
                </p>
                <p className="text-[11px]">{selectedOrder.paymentMethod}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default OrderHistoryView;
