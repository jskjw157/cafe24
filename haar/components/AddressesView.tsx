import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Address } from '../types';

// Mock address data
const initialAddresses: Address[] = [
  {
    id: 'addr1',
    firstName: 'JIWON',
    lastName: 'JEONG',
    addressLine1: '123 Fashion Street',
    addressLine2: 'Apt 302',
    city: 'Seoul',
    state: 'Seoul',
    postalCode: '12345',
    country: 'Korea, Republic of',
    phone: '821012345678',
    isDefault: true
  },
  {
    id: 'addr2',
    firstName: 'JIWON',
    lastName: 'JEONG',
    addressLine1: '456 Style Avenue',
    city: 'Busan',
    state: 'Busan',
    postalCode: '67890',
    country: 'Korea, Republic of',
    phone: '821098765432',
    isDefault: false
  }
];

const AddressesView: React.FC = () => {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState<Omit<Address, 'id'>>({
    firstName: '',
    lastName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'Korea, Republic of',
    phone: '',
    isDefault: false
  });

  const handleAddNew = () => {
    setFormData({
      firstName: '',
      lastName: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'Korea, Republic of',
      phone: '',
      isDefault: false
    });
    setEditingAddress(null);
    setIsFormOpen(true);
  };

  const handleEdit = (address: Address) => {
    setFormData({
      firstName: address.firstName,
      lastName: address.lastName,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2 || '',
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      country: address.country,
      phone: address.phone,
      isDefault: address.isDefault
    });
    setEditingAddress(address);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      setAddresses(addresses.filter((addr) => addr.id !== id));
    }
  };

  const handleSetDefault = (id: string) => {
    setAddresses(
      addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id
      }))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingAddress) {
      // Update existing address
      setAddresses(
        addresses.map((addr) =>
          addr.id === editingAddress.id
            ? {
                ...formData,
                id: editingAddress.id,
                isDefault: formData.isDefault
                  ? formData.isDefault
                  : addr.isDefault && formData.isDefault
                  ? false
                  : addr.isDefault
              }
            : formData.isDefault
            ? { ...addr, isDefault: false }
            : addr
        )
      );
    } else {
      // Add new address
      const newAddress: Address = {
        ...formData,
        id: `addr${Date.now()}`
      };
      setAddresses(
        formData.isDefault
          ? [...addresses.map((addr) => ({ ...addr, isDefault: false })), newAddress]
          : [...addresses, newAddress]
      );
    }

    setIsFormOpen(false);
    setEditingAddress(null);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingAddress(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-[11px] font-medium tracking-wide uppercase">Saved Addresses</h3>
        <button
          onClick={handleAddNew}
          className="text-[10px] font-bold tracking-wide uppercase border border-black px-4 py-2 bg-black text-white hover:bg-zinc-800 transition-all duration-200"
        >
          Add New Address
        </button>
      </div>

      {/* Address Form */}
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
                {editingAddress ? 'Edit Address' : 'New Address'}
              </h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      FIRST NAME*
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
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
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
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
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                    ADDRESS LINE 2
                  </label>
                  <input
                    type="text"
                    value={formData.addressLine2}
                    onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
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
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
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
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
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
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none bg-white"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      COUNTRY*
                    </label>
                    <select
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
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
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="821012345678"
                    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={formData.isDefault}
                    onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <label
                    htmlFor="isDefault"
                    className="text-[10px] font-bold tracking-wide uppercase cursor-pointer"
                  >
                    Set as default address
                  </label>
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
                    {editingAddress ? 'Update' : 'Save'} Address
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Address Cards Grid */}
      {addresses.length === 0 ? (
        <div className="text-center py-12 opacity-60">
          <p className="text-[11px] tracking-wide uppercase">No saved addresses</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <motion.div
              key={address.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="border border-gray-200 p-6 relative"
            >
              {/* Default Badge */}
              {address.isDefault && (
                <div className="absolute top-4 right-4">
                  <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-1 bg-black text-white">
                    Default
                  </span>
                </div>
              )}

              {/* Address Info */}
              <div className="text-[11px] leading-relaxed mb-6">
                <p className="font-bold mb-2">
                  {address.firstName} {address.lastName}
                </p>
                <p className="opacity-80">{address.addressLine1}</p>
                {address.addressLine2 && <p className="opacity-80">{address.addressLine2}</p>}
                <p className="opacity-80">
                  {address.city}, {address.state} {address.postalCode}
                </p>
                <p className="opacity-80">{address.country}</p>
                <p className="opacity-80 mt-2">{address.phone}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                {!address.isDefault && (
                  <button
                    onClick={() => handleSetDefault(address.id)}
                    className="text-[10px] font-bold tracking-wide uppercase border border-gray-300 px-4 py-2 hover:border-black transition-all duration-200"
                  >
                    Set as Default
                  </button>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(address)}
                    className="flex-1 text-[10px] font-bold tracking-wide uppercase border border-black px-4 py-2 hover:bg-gray-50 transition-all duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(address.id)}
                    className="flex-1 text-[10px] font-bold tracking-wide uppercase border border-red-600 text-red-600 px-4 py-2 hover:bg-red-50 transition-all duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AddressesView;
