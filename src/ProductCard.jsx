import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart } from 'react-icons/fa';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import { useToast } from './ToastContext';

function ProductCard({ product }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    showToast(`تم إضافة "${product.title.substring(0, 30)}..." للسلة`, 'success');
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    const added = toggleWishlist(product);
    showToast(
      added ? 'تم الإضافة للمفضلة ❤️' : 'تم الحذف من المفضلة',
      added ? 'success' : 'info'
    );
  };

  return (
    <div className="card h-100 shadow-sm border-0 product-card">
      <div className="position-relative bg-light" style={{ height: '250px', overflow: 'hidden' }}>
        {/* Badges */}
        <span className="badge bg-secondary position-absolute top-0 start-0 m-3" style={{zIndex: '10'}}>
          {product.category}
        </span>
        
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="btn position-absolute top-0 end-0 m-3 p-2 rounded-circle"
          style={{
            backgroundColor: inWishlist ? '#dc3545' : 'white',
            zIndex: '10',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
          }}
        >
          <FaHeart style={{ color: inWishlist ? 'white' : '#dc3545' }} />
        </button>

        {/* Product Image */}
        {!imageError ? (
          <img 
            src={product.image} 
            className="card-img-top"
            alt={product.title}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            style={{ 
              maxHeight: '220px',
              maxWidth: '90%',
              objectFit: 'contain',
              padding: '15px',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />
        ) : (
          <div className="text-muted text-center h-100 d-flex align-items-center justify-content-center">
            <div>
              <i className="bi bi-image" style={{ fontSize: '3rem' }}></i>
              <p className="small mt-2 mb-0">صورة غير متوفرة</p>
            </div>
          </div>
        )}
      </div>
      
      <div className="card-body d-flex flex-column">
        <h6 className="card-title text-truncate" title={product.title}>
          {product.title}
        </h6>
        <div className="d-flex align-items-center mb-2">
          <FaStar className="text-warning me-1" />
          <small className="text-muted">{product.rating.rate} ({product.rating.count})</small>
        </div>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <h5 className="text-primary fw-bold mb-0">${product.price}</h5>
          <div className="d-flex gap-2">
            <button
              onClick={handleAddToCart}
              className="btn btn-primary btn-sm rounded-circle"
              style={{ width: '36px', height: '36px', padding: '0' }}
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
  );
}

export default ProductCard;