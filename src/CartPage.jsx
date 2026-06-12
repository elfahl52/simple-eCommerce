import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';
import { useCart } from './CartContext';
import { useToast } from './ToastContext';

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleRemove = (productId) => {
    removeFromCart(productId);
    showToast('تم حذف المنتج من السلة', 'info');
  };

  const handleClearCart = () => {
    if (window.confirm('هل أنت متأكد من إفراغ السلة؟')) {
      clearCart();
      showToast('تم إفراغ السلة', 'success');
    }
  };

  const handleCheckout = () => {
    showToast('جاري الانتقال للدفع...', 'success');
    setTimeout(() => {
      alert('شكراً لشرائك! (هذا تجريبي)');
      clearCart();
      navigate('/');
    }, 1500);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <FaShoppingCart className="text-muted" style={{ fontSize: '5rem' }} />
        <h3 className="mt-4 text-muted">السلة فارغة</h3>
        <p className="text-muted">ابدأ التسوق الآن!</p>
        <Link to="/products" className="btn btn-primary btn-lg">
          تسوق الآن
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">🛒 سلة المشتريات</h2>
      
      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              {cartItems.map(item => (
                <div key={item.id} className="d-flex align-items-center border-bottom py-3">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="img-fluid"
                    style={{ width: '80px', height: '80px', objectFit: 'contain' }}
                  />
                  <div className="flex-grow-1 ms-3">
                    <h6 className="mb-1 text-truncate" style={{ maxWidth: '300px' }}>
                      {item.title}
                    </h6>
                    <p className="text-primary fw-bold mb-0">${item.price}</p>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      <FaMinus />
                    </button>
                    <span className="fw-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      <FaPlus />
                    </button>
                  </div>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="btn btn-outline-danger btn-sm ms-3"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <button onClick={handleClearCart} className="btn btn-outline-danger mt-3">
            إفراغ السلة
          </button>
        </div>
        
        <div className="col-lg-4 mt-4 mt-lg-0">
          <div className="card shadow-sm border-0 bg-light">
            <div className="card-body">
              <h5 className="card-title fw-bold">ملخص الطلب</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>عدد المنتجات:</span>
                <span className="fw-bold">{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>الإجمالي:</span>
                <span className="fw-bold text-primary fs-5">
                  ${getCartTotal().toFixed(2)}
                </span>
              </div>
              <button onClick={handleCheckout} className="btn btn-success w-100 btn-lg">
                إتمام الشراء
              </button>
              <Link to="/products" className="btn btn-outline-primary w-100 mt-2">
                متابعة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;