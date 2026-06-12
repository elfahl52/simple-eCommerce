import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaShoppingBag } from 'react-icons/fa';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';

function Navbar() {
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();
  
  const cartCount = getCartCount();
  const wishlistCount = wishlistItems.length;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <FaShoppingBag className="me-2" /> متجر برو
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">الرئيسية</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">المنتجات</Link>
            </li>
          </ul>
          
          <ul className="navbar-nav">
            {/* Wishlist */}
            <li className="nav-item me-3">
              <Link to="/wishlist" className="nav-link position-relative">
                <FaHeart className="fs-5" />
                {wishlistCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </li>
            
            {/* Cart */}
            <li className="nav-item">
              <Link to="/cart" className="nav-link position-relative">
                <FaShoppingCart className="fs-5" />
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;