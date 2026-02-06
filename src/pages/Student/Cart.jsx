import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Navbar from '../../pages/Student/Navbar';
import PaymentModal from '../../pages/Student/PaymentModal';

// Icons
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import SecurityIcon from '@mui/icons-material/Security';
import { useStudent } from '../../context/StudentContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, clearCart } = useCart(); 
  const { enroll } = useStudent(); 
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Calculate Total
  const totalAmount = cart.reduce((acc, item) => acc + item.price, 0);
  const tax = totalAmount * 0.18; 
  const finalTotal = totalAmount + tax;

  const handleCheckoutSuccess = () => {
    enroll(cart); 
    clearCart(); 
    navigate('/dashboard');
};
  const checkoutBundle = {
    id: 'cart-bundle',
    title: `Cart Checkout (${cart.length} courses)`,
    price: parseFloat(finalTotal.toFixed(2)),
    thumbnail: 'https://via.placeholder.com/150' 
  };
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      
      {/* Checkout Modal */}
   <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        course={checkoutBundle} 
        onCheckoutSuccess={handleCheckoutSuccess} // <--- Pass the handler
    />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <ShoppingBagIcon className="text-indigo-600" fontSize="large" />
          Shopping Cart
        </h1>

        {cart.length === 0 ?
         (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-100 flex flex-col items-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400">
              <SentimentDissatisfiedIcon style={{ fontSize: 60 }} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 max-w-md">
              Looks like you haven't added any courses yet. Explore our catalog to find your next skill.
            </p>
            <button 
              onClick={() => navigate('/dashboard')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-colors flex items-center gap-2"
            >
              <ArrowBackIcon fontSize="small" /> Keep Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* LEFT: Cart Items List */}
            <div className="lg:w-2/3 space-y-4">
              <p className="text-gray-500 font-medium">{cart.length} Courses in Cart</p>
              
              {cart.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 transition-transform hover:-translate-y-1 duration-300">
                  
                  {/* Thumbnail */}
                  <div 
                    onClick={() => navigate(`/course/${item.id}`)}
                    className="w-32 h-20 sm:w-40 sm:h-24 bg-gray-200 rounded-lg overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500">By {item.instructor}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 mt-2">
                      <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded">Bestseller</span>
                      <span className="text-xs text-gray-400">4.8 Rating</span>
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="flex flex-col justify-between items-end text-right pl-4 border-l border-gray-100">
                    <div className="font-bold text-indigo-600 text-lg">${item.price}</div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                    >
                      <DeleteOutlineIcon fontSize="small" /> Remove
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* RIGHT: Order Summary */}
            <div className="lg:w-1/3 relative">
              <div className="sticky top-24">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">Total:</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium">${totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Tax (18%)</span>
                      <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                    <div className="h-px bg-gray-200 my-2"></div>
                    <div className="flex justify-between text-2xl font-bold text-gray-900">
                      <span>Total</span>
                      <span>${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-95"
                  >
                    Checkout Now
                  </button>

                  <div className="mt-6 space-y-3 text-xs text-gray-500">
                    <p className="flex items-center gap-2">
                      <SecurityIcon fontSize="small" className="text-green-500"/> 
                      Secure Checkout
                    </p>
                    <p>By completing your purchase you agree to these Terms of Service.</p>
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

export default Cart;