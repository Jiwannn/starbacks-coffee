import React, { useState, useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import './ReviewCard.css';
import './ReviewForm.css';
import './ReviewModal.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [reviews, setReviews] = useState([]);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleWishlistToggle = async () => {
    setWishlistLoading(true);
    
    if (isInWishlist(product.id)) {
      await removeFromWishlist(product.id);
    } else {
      await addToWishlist(product);
    }
    
    setWishlistLoading(false);
  };

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/reviews/product/${product.id}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  }, [product.id]);

  const handleViewReviews = () => {
    setShowReviewModal(true);
    fetchReviews();
  };

  const handleReviewSubmit = async (reviewData) => {
    try {
      console.log('ProductCard - Sending to backend:', reviewData);
      
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Backend response:', result);
        alert('Review submitted successfully!');
        fetchReviews();
      } else {
        const error = await response.json();
        console.log('Backend error response:', error);
        alert(error.error || 'Failed to submit review');
      }
    } catch (error) {
      console.error('Network error submitting review:', error);
      alert('Failed to submit review');
    }
  };

  return (
    <>
      <div className="product-card">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          
          {/* Wishlist Button */}
          <button 
            className={`wishlist-btn ${isInWishlist(product.id) ? 'in-wishlist' : ''}`}
            onClick={handleWishlistToggle}
            disabled={wishlistLoading}
          >
            <i className={`fas ${isInWishlist(product.id) ? 'fa-heart' : 'fa-heart'}`}></i>
          </button>
        </div>
        
        <div className="product-info">
          <h3>{product.name}</h3>
          <div className="price">₱{product.price}</div>
          <p>{product.description}</p>
          
          <button 
            className="add-to-cart" 
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
          
          <button 
            className="view-reviews-btn"
            onClick={handleViewReviews}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'orange',
              cursor: 'pointer',
              marginTop: '10px',
              fontSize: '14px',
              textDecoration: 'underline',
              padding: '5px 0',
              width: '100%'
            }}
          >
            View Reviews ({reviews.length})
          </button>
        </div>
      </div>

      {showReviewModal && (
        <div className="review-modal-overlay" onClick={() => setShowReviewModal(false)}>
          <div className="review-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="review-modal-header">
              <h3>Reviews for {product.name}</h3>
              <button 
                className="close-modal"
                onClick={() => setShowReviewModal(false)}
              >
                ×
              </button>
            </div>
            
            <div className="review-modal-body">
              <ReviewForm 
                productId={product.id}
                onSubmit={handleReviewSubmit}
              />
              
              <div className="reviews-list">
                {loading ? (
                  <div style={{ textAlign: 'center', color: '#ddd', padding: '20px' }}>
                    Loading reviews...
                  </div>
                ) : reviews.length > 0 ? (
                  reviews.map(review => (
                    <ReviewCard key={review.id} review={review} />
                  ))
                ) : (
                  <div style={{ textAlign: 'center', color: '#888', padding: '20px' }}>
                    No reviews yet. Be the first to review!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;