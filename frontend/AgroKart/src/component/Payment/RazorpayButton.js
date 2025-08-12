// RazorpayButton.js
import React from 'react';
import { RAZORPAY_KEY_ID } from '../../config';

const RazorpayButton = ({ amount, orderId, onSuccess }) => {
  const loadRazorpay = () => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    script.onload = () => {
      const options = {
  key: RAZORPAY_KEY_ID, // Use your Razorpay key from config
        amount: amount * 100, // Amount in paise
        currency: 'INR',
        name: 'AgroKart',
        description: 'Order Payment',
        order_id: orderId, // Order ID from backend
        handler: function (response) {
          onSuccess(response);
        },
        prefill: {
          name: '',
          email: '',
          contact: '',
        },
        theme: {
          color: '#3399cc',
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    };
  };

  return (
    <button className="btn btn-primary" onClick={loadRazorpay}>
      Pay with Razorpay
    </button>
  );
};

export default RazorpayButton;
