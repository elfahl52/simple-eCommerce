import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaTrash, FaShoppingCart } from 'react-icons/fa';
import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';
import { useToast } from './ToastContext';

function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast('تم الإضافة للسلة', 'success');
  };

  const handleRemove = (productId) => {
    removeFromWishlist(productId);
    showToast('تم الحذف من المفضلة', 'info');
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <FaHeart className="text-muted" style={{ fontSize: '5rem' }} />
        <h3 className="mt-4 text-muted">قائمة المفضلة فارغة</h3>
        <p className="text-muted">أضف منتجاتك المفضلة!</p>
        <Link to="/products" className="btn btn-primary btn-lg">
          تسوق الآن
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">❤️ قائمة المفضلة</h2>
      
      <div className="row g-4">
        {wishlistItems.map(product => (
          <div key={product.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="position-relative bg-light" style={{ height: '200px' }}>
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="card-img-top"
                  style={{ height: '200px', objectFit: 'contain', padding: '10px' }}
                />
                <button
                  onClick={() => handleRemove(product.id)}
                  className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                >
                  <FaTrash />
                </button>
              </div>
              <div className="card-body d-flex flex-column">
                <h6 className="card-title text-truncate">{product.title}</h6>
                <div className="d-flex align-items-center mb-2">
                  <FaHeart className="text-danger me-1" />
                  <small className="text-muted">{product.rating.rate} ({product.rating.count})</small>
                </div>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <h5 className="text-primary fw-bold mb-0">${product.price}</h5>
                  <div className="d-flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn btn-primary btn-sm"
                    >
                      <FaShoppingCart />
                    </button>
                    <Link to={`/product/${product.id}`} className="btn btn-outline-primary btn-sm">
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WishlistPage;