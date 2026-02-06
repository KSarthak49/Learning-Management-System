import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const PaymentModal = ({ isOpen, onClose, course, onCheckoutSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { clearCart } = useCart();


  
  if (!isOpen) return null;

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      // TRIGGER THE SUCCESS ACTION (Enroll logic)
      if (onCheckoutSuccess) {
        onCheckoutSuccess();
      }
    }, 2000);
  };

  const handleGoToCourse = () => {
    navigate(`/learn/${course?.id || 1}`); // Default to 1 if bulk buy
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-fade-in-up">
        
        {/* Close Button */}
        {!success && (
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
            <CloseIcon />
            </button>
        )}

        {/* ---------------- SUCCESS STATE ---------------- */}
        {success ? (
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircleIcon className="text-green-500 text-5xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
            <p className="text-gray-500 mb-8">You have successfully enrolled in the course.</p>
            <button 
              onClick={handleGoToCourse}
              className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Start Learning Now
            </button>
          </div>
        ) : (
          /* ---------------- CHECKOUT FORM ---------------- */
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="bg-indigo-100 p-2 rounded-lg text-indigo-600"><CreditCardIcon /></span>
              Secure Checkout
            </h2>

            {/* Order Summary */}
            <div className="bg-gray-50 p-4 rounded-xl mb-6 border border-gray-100">
               <p className="text-sm text-gray-500 mb-1">You are purchasing:</p>
               <p className="font-bold text-gray-800 line-clamp-1">{course?.title || "Cart Items"}</p>
               <div className="flex justify-between mt-2 pt-2 border-t border-gray-200">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-bold text-xl text-indigo-600">${course?.price || "0.00"}</span>
               </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
               <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Card Number</label>
                  <input type="text" placeholder="0000 0000 0000 0000" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none" required />
               </div>
               <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Expiry</label>
                    <input type="text" placeholder="MM/YY" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none" required />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">CVC</label>
                    <input type="text" placeholder="123" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none" required />
                  </div>
               </div>
               
               <button 
                 type="submit" 
                 disabled={loading}
                 className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-all mt-4 flex justify-center items-center"
               >
                 {loading ? (
                   <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                 ) : (
                   `Pay $${course?.price || '0.00'}`
                 )}
               </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;