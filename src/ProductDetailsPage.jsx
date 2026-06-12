import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaShoppingCart, FaHeart, FaExclamationTriangle } from 'react-icons/fa';
import { fetchProductById } from './services/api';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import { useToast } from './ToastContext';
import Spinner from './Spinner';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('جاري تحميل المنتج رقم:', id);
        
        // إضافة timeout للـ API
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 ثواني
        
        const data = await fetch(`${import.meta.env.VITE_API_URL || 'https://fakestoreapi.com'}/products/${id}`, {
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!data.ok) {
          throw new Error(`HTTP error! status: ${data.status}`);
        }
        
        const productData = await data.json();
        console.log('المنتج تم تحميله:', productData);
        setProduct(productData);
        window.scrollTo(0, 0);
      } catch (err) {
        console.error('خطأ في تحميل المنتج:', err);
        setError(err.message);
        showToast('حدث خطأ أثناء تحميل المنتج. حاول مرة أخرى.', 'error');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    showToast(`تم إضافة ${quantity} من "${product.title.substring(0, 25)}..." للسلة`, 'success');
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    const added = toggleWishlist(product);
    showToast(
      added ? 'تم الإضافة للمفضلة ❤️' : 'تم الحذف من المفضلة',
      added ? 'success' : 'info'
    );
  };

  if (loading) {
    return (
      <div className="container py-5">
        <button onClick={() => navigate(-1)} className="btn btn-outline-secondary mb-4">
          <FaArrowLeft className="me-2" /> عودة
        </button>
        <div className="text-center py-5">
          <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">جاري التحميل...</span>
          </div>
          <p className="text-muted">جاري تحميل تفاصيل المنتج...</p>
          <button onClick={() => window.location.reload()} className="btn btn-outline-primary mt-3">
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5">
        <button onClick={() => navigate(-1)} className="btn btn-outline-secondary mb-4">
          <FaArrowLeft className="me-2" /> عودة
        </button>
        <div className="alert alert-danger text-center py-5">
          <FaExclamationTriangle className="mb-3" style={{ fontSize: '3rem' }} />
          <h4 className="alert-heading">حدث خطأ!</h4>
          <p className="mb-3">لم نتمكن من تحميل المنتج. السبب: {error}</p>
          <div className="d-flex gap-2 justify-content-center">
            <button onClick={() => window.location.reload()} className="btn btn-primary">
              إعادة المحاولة
            </button>
            <button onClick={() => navigate('/')} className="btn btn-outline-secondary">
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="container py-5">
      <button onClick={() => navigate(-1)} className="btn btn-outline-secondary mb-4">
        <FaArrowLeft className="me-2" /> عودة
      </button>

      <div className="card shadow-lg border-0">
        <div className="row g-0">
          <div className="col-md-5 bg-light d-flex align-items-center justify-content-center p-4">
            <img 
              src={product.image} 
              alt={product.title} 
              className="img-fluid" 
              style={{ maxHeight: '400px', objectFit: 'contain' }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
              }}
            />
          </div>
          <div className="col-md-7">
            <div className="card-body p-4 p-md-5">
              <span className="badge bg-primary mb-3">{product.category}</span>
              <h2 className="card-title fw-bold mb-3">{product.title}</h2>
              <div className="d-flex align-items-center mb-4">
                <FaStar className="text-warning me-2 fs-5" />
                <span className="fw-bold fs-5 me-2">{product.rating.rate}</span>
                <span className="text-muted">({product.rating.count} تقييم)</span>
              </div>
              <p className="card-text text-muted fs-6 lh-lg mb-4">{product.description}</p>
              <h3 className="text-primary fw-bold mb-4">${product.price}</h3>
              <div className="mb-4">
                <label className="form-label fw-bold">الكمية:</label>
                <div className="d-flex align-items-center gap-2">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="btn btn-outline-secondary" disabled={quantity <= 1}>-</button>
                  <span className="fw-bold fs-5 px-3">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="btn btn-outline-secondary">+</button>
                </div>
              </div>
              <div className="d-flex flex-wrap gap-2 border-top pt-4">
                <button onClick={handleAddToCart} className="btn btn-success btn-lg flex-grow-1">
                  <FaShoppingCart className="me-2" /> أضف للسلة
                </button>
                <button onClick={handleToggleWishlist} className={`btn btn-lg px-4 ${inWishlist ? 'btn-danger' : 'btn-outline-danger'}`}>
                  <FaHeart className="me-2" /> {inWishlist ? 'في المفضلة' : 'المفضلة'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;