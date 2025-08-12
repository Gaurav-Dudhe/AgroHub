// src/pages/Order/RazorpayPayment.js
import React from 'react';
import RazorpayButton from '../../component/Payment/RazorpayButton';

const RazorpayPayment = ({ amount, orderId, onSuccess }) => {
  return (
    <div className="text-center mt-3">
      <RazorpayButton amount={amount} orderId={orderId} onSuccess={onSuccess} />
    </div>
  );
};

export default RazorpayPayment;
