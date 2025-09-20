'use client'
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { api } from '~/trpc/react';

interface FormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  street: string;
  pincode: string;
  address: string;
}

const Registration: React.FC<{ id: string }> = ({ id }) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    street: '',
    pincode: '',
    address: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const updateUserMutation = api.user.updateUser.useMutation({
    onMutate: () => {
      setIsSubmitting(true);
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    updateUserMutation.mutate({
      id,
      address: `${formData.street}, ${formData.pincode}, ${formData.address}`,
      phone: formData.phoneNumber,
    });
  };

  return (
    <div className="h-auto bg-zinc-800 flex items-center justify-center rounded-lg">
      <div className="p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-white">Registration</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4 flex space-x-4">
            <div className="w-1/2">
              <label className="block text-white">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="bg-zinc-900 w-full px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="First Name"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-white">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="bg-zinc-900 w-full px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Last Name"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-white">Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="bg-zinc-900 w-full px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="Phone Number"
            />
          </div>
          <div className="mb-4">
            <label className="block text-white">Street</label>
            <input
              type="text"
              name="street"
              value={formData.street}
              onChange={handleChange}
              className="bg-zinc-900 w-full px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="Street"
            />
          </div>
          <div className="mb-4">
            <label className="block text-white">Pincode</label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="bg-zinc-900 w-full px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="Pincode"
            />
          </div>
          <div className="mb-4">
            <label className="block text-white">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="bg-zinc-900 w-full px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="Address"
            ></textarea>
          </div>
          <div className="text-center">
            <button
              type="submit"
              className={`bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300 ${isSubmitting ? 'cursor-not-allowed' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Loading...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
