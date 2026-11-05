import React, { useState } from 'react';
import { useAccount } from '../context/AccountContext';
import { useNavigation } from '../context/NavigationContext';
import { CustomerAddress } from '../data/types';
import { BackToHome } from '../components/common/BackToHome';
import { 
  User, 
  Package, 
  MapPin, 
  LogOut, 
  Plus, 
  Trash2, 
  ChevronRight, 
  Check, 
  Clock, 
  Truck 
} from 'lucide-react';

export const AccountPage: React.FC = () => {
  const { user, addresses, orders, login, logout, saveAddress, deleteAddress } = useAccount();
  const { navigate } = useNavigation();

  // Tab State
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders');

  // Address Form State
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newFullName, setNewFullName] = useState(user.fullName || '');
  const [newPhone, setNewPhone] = useState(user.phone || '');
  const [newLine1, setNewLine1] = useState('');
  const [newLine2, setNewLine2] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('Delhi');
  const [newPincode, setNewPincode] = useState('');

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginName, setLoginName] = useState('');
  const [loginPhone, setLoginPhone] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    login(loginEmail, loginName || 'Valued Customer', loginPhone);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName || !newLine1 || !newCity || !newPincode) return;

    saveAddress({
      fullName: newFullName,
      phone: newPhone,
      addressLine1: newLine1,
      addressLine2: newLine2,
      city: newCity,
      state: newState,
      pincode: newPincode,
    });

    setIsAddingAddress(false);
    setNewLine1('');
    setNewLine2('');
    setNewCity('');
    setNewPincode('');
  };

  if (!user.isLoggedIn) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-12 max-w-md space-y-6">
        <div className="flex justify-start">
          <BackToHome variant="subtle" />
        </div>
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27]">
            Kantiveda Ayurved
          </span>
          <h1 className="text-2xl font-serif font-bold text-[#1F1F1F]">
            Customer Sign In
          </h1>
          <p className="text-xs text-[#5C6E5A]">
            Access your saved addresses, track recent orders, and manage your account.
          </p>
        </div>

        <form onSubmit={handleLogin} className="p-6 rounded-2xl bg-white border border-[#E2EBDC] shadow-sm space-y-4 text-xs">
          <div>
            <label className="block text-[#1F1F1F] font-semibold mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="customer@example.com"
              className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg focus:outline-none focus:border-[#293B27] bg-[#FAFDF7]"
            />
          </div>

          <div>
            <label className="block text-[#1F1F1F] font-semibold mb-1">Full Name (Optional)</label>
            <input
              type="text"
              value={loginName}
              onChange={(e) => setLoginName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg focus:outline-none focus:border-[#293B27] bg-[#FAFDF7]"
            />
          </div>

          <div>
            <label className="block text-[#1F1F1F] font-semibold mb-1">Mobile Phone (Optional)</label>
            <input
              type="tel"
              value={loginPhone}
              onChange={(e) => setLoginPhone(e.target.value)}
              placeholder="+91 Mobile number"
              className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg focus:outline-none focus:border-[#293B27] bg-[#FAFDF7]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#293B27] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#374E34] transition-colors"
          >
            Access My Account
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <span className="text-[#1F1F1F] font-semibold">My Account</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Account Hero Bar */}
      <div className="bg-white border border-[#E2EBDC] rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-14 h-14 rounded-full bg-[#F2F9EC] text-[#293B27] flex items-center justify-center font-serif text-xl font-bold border border-[#E2EBDC]">
            {user.fullName ? user.fullName[0].toUpperCase() : 'K'}
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-[#1F1F1F]">
              Namaste, {user.fullName}
            </h1>
            <p className="text-xs text-[#5C6E5A]">{user.email} · {user.phone}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 rounded-lg border border-[#E2EBDC] text-xs text-red-600 hover:bg-red-50 transition-colors flex items-center gap-1.5"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#293B27] text-white shadow-xs'
                : 'text-[#1F1F1F] hover:bg-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              <span>Orders & Invoices</span>
            </div>
            <span className="text-[11px] opacity-75">{orders.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'addresses'
                ? 'bg-[#293B27] text-white shadow-xs'
                : 'text-[#1F1F1F] hover:bg-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Saved Addresses</span>
            </div>
            <span className="text-[11px] opacity-75">{addresses.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'profile'
                ? 'bg-[#293B27] text-white shadow-xs'
                : 'text-[#1F1F1F] hover:bg-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Profile Settings</span>
            </div>
          </button>
        </aside>

        {/* Content Pane */}
        <div className="lg:col-span-9 space-y-6">
          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                Order History & Status
              </h3>

              {orders.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white border border-[#E2EBDC] text-center space-y-3">
                  <Package className="w-10 h-10 text-[#C2D4BA] mx-auto" />
                  <p className="text-xs text-[#5C6E5A]">You have not placed any orders yet.</p>
                  <button
                    onClick={() => navigate('/shop')}
                    className="px-4 py-2 rounded-lg bg-[#293B27] text-white text-xs font-semibold"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 rounded-2xl bg-white border border-[#E2EBDC] shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E2EBDC] pb-3 gap-2 text-xs">
                      <div>
                        <span className="font-semibold text-[#1F1F1F]">Order {order.orderNumber}</span>
                        <span className="text-[#5C6E5A] block sm:inline sm:ml-2">
                          Placed on {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#87E64C]/20 text-[#293B27] font-semibold text-[11px] flex items-center gap-1">
                          <Truck className="w-3 h-3 text-[#293B27]" />
                          <span>{order.status}</span>
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[#5C6E5A]">
                          <span>
                            {item.product.name} × <strong>{item.quantity}</strong>
                          </span>
                          <span className="text-[#1F1F1F] font-semibold tabular-nums">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E2EBDC] flex items-center justify-between text-xs">
                      <span className="text-[#5C6E5A]">
                        Paid via <strong className="uppercase">{order.paymentMethod}</strong>
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#1F1F1F] tabular-nums">
                          Total: ₹{order.total}
                        </span>
                        <button
                          onClick={() => navigate(`/order-confirmation/${order.orderNumber}`)}
                          className="text-[#293B27] font-semibold hover:underline"
                        >
                          View Receipt →
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                  Saved Delivery Addresses
                </h3>
                <button
                  onClick={() => setIsAddingAddress(!isAddingAddress)}
                  className="px-3 py-1.5 rounded-lg bg-[#293B27] text-white text-xs font-semibold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {/* Add Address Form Modal / Box */}
              {isAddingAddress && (
                <form
                  onSubmit={handleSaveAddress}
                  className="p-5 rounded-2xl bg-white border border-[#293B27] shadow-sm space-y-3 text-xs"
                >
                  <h4 className="font-bold text-[#1F1F1F]">Add Delivery Address</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newFullName}
                        onChange={(e) => setNewFullName(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Phone</label>
                      <input
                        type="tel"
                        required
                        value={newPhone}
                        onChange={(e) => setNewPhone(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Address Line 1</label>
                      <input
                        type="text"
                        required
                        value={newLine1}
                        onChange={(e) => setNewLine1(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Address Line 2</label>
                      <input
                        type="text"
                        value={newLine2}
                        onChange={(e) => setNewLine2(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Pincode</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={newPincode}
                        onChange={(e) => setNewPincode(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#293B27] text-white rounded-lg font-semibold"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddingAddress(false)}
                      className="px-4 py-2 border border-[#E2EBDC] rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 rounded-xl bg-white border border-[#E2EBDC] space-y-1.5 text-xs relative"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="font-semibold text-[#1F1F1F]">{addr.fullName}</strong>
                      {addresses.length > 1 && (
                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="text-[#5C6E5A] hover:text-red-600"
                          title="Delete address"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-[#5C6E5A]">{addr.addressLine1}</p>
                    {addr.addressLine2 && <p className="text-[#5C6E5A]">{addr.addressLine2}</p>}
                    <p className="text-[#5C6E5A]">
                      {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <p className="text-[#5C6E5A]">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="p-6 rounded-2xl bg-white border border-[#E2EBDC] space-y-4 text-xs">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                Customer Profile Information
              </h3>
              <div className="space-y-3 max-w-md">
                <div>
                  <span className="text-[#5C6E5A] block">Full Name:</span>
                  <strong className="text-[#1F1F1F] text-sm">{user.fullName}</strong>
                </div>
                <div>
                  <span className="text-[#5C6E5A] block">Primary Email:</span>
                  <strong className="text-[#1F1F1F] text-sm">{user.email}</strong>
                </div>
                <div>
                  <span className="text-[#5C6E5A] block">Contact Number:</span>
                  <strong className="text-[#1F1F1F] text-sm">{user.phone}</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
