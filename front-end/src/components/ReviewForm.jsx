import React, { useState } from 'react';

const ReviewForm = ({ productId, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

 const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!isLoggedIn) {
    alert('Please log in to submit a review');
    return;
  }
  
  if (rating === 0) {
    alert('Please select a rating');
    return;
  }
  
  if (comment.trim().length < 10) {
    alert('Please write a comment with at least 10 characters');
    return;
  }

  console.log('Review Form Data:', {
    productId,
    rating,
    comment,
    user_id: currentUser.id,
    currentUser: currentUser
  });

  // Check if user_id is available
  if (!currentUser.id) {
    alert('User information not found. Please log in again.');
    return;
  }

  // Check if productId is available
  if (!productId) {
    alert('Product information not found. Please refresh the page.');
    return;
  }

  setLoading(true);
  try {
    await onSubmit({ 
      product_id: productId,
      rating, 
      comment,
      user_id: currentUser.id 
    });
    setRating(0);
    setComment('');
  } catch (error) {
    alert(error.message);
  }
  setLoading(false);
};
  const handleStarClick = (selectedRating) => {
    setRating(selectedRating);
  };

  if (!isLoggedIn) {
    return (
      <div className="review-form" style={{ textAlign: 'center', padding: '20px' }}>
        <p style={{ color: '#ddd', marginBottom: '15px' }}>
          Please log in to submit a review
        </p>
        <button 
          className="auth-button"
          onClick={() => window.location.href = '/auth'}
          style={{
            background: 'orange',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h3>Write a Review</h3>
      <p style={{ color: '#ddd', fontSize: '0.9rem', textAlign: 'center', marginBottom: '15px' }}>
        Hello, {currentUser.name}! Share your experience with this coffee.
      </p>
      
      <div className="rating-input">
        <label>Rating:</label>
        <div className="stars-container">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              type="button"
              className={`star-btn ${star <= rating ? 'active' : ''}`}
              onClick={() => handleStarClick(star)}
            >
              ★
            </button>
          ))}
        </div>
        <div className="rating-text">
          {rating > 0 && <span>{rating} out of 5 stars</span>}
        </div>
      </div>

      <div className="comment-input">
        <label>Your Review:</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this coffee (minimum 10 characters)..."
          rows="3"
          required
        />
      </div>

      <button type="submit" disabled={loading} className="submit-review-btn">
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
};

export default ReviewForm;