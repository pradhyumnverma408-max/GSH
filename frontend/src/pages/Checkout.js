import React, { useState } from 'react';
import { FaTruck, FaLock, FaArrowLeft } from 'react-icons/fa';

function Checkout() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'credit_card'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Checkout data:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h1 className="text-3xl font-bold mb-8">Checkout</h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Shipping Information */}
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <FaTruck />
                    Shipping Information
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">First Name</label>
                      <input 
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">Last Name</label>
                      <input 
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">Email</label>
                      <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">Phone</label>
                      <input 
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-gray-700 font-bold mb-2">Address</label>
                    <input 
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">City</label>
                      <input 
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">State/Province</label>
                      <input 
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-gray-700 font-bold mb-2">Zip Code</label>
                    <input 
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-purple-600"
                    />
                  </div>
                </div>

                {/* Payment Information */}
                <div className="border-t pt-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <FaLock />
                    Payment Method
                  </h2>

                  <div className="space-y-3">
                    {['credit_card', 'debit_card', 'paypal'].map((method) => (
                      <label key={method} className="flex items-center p-3 border-2 rounded cursor-pointer hover:bg-gray-50 transition" 
                        style={{borderColor: formData.paymentMethod === method ? '#9333ea' : '#e5e7eb'}}>
                        <input 
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={formData.paymentMethod === method}
                          onChange={handleChange}
                          className="mr-3"
                        />
                        <span className="font-bold capitalize">{method.replace('_', ' ')}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition mt-6"
                >
                  Place Order
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6 h-fit sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between pb-2 border-b">
                <span className="font-semibold">Subtotal</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span className="font-semibold">Tax</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span className="font-semibold">Shipping</span>
                <span>FREE</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-2 border-t-2">
                <span>Total</span>
                <span className="text-purple-600">₹0</span>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg text-sm text-gray-700 space-y-2">
              <p>✓ Secure payment</p>
              <p>✓ Free delivery</p>
              <p>✓ 30-day returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
