import React from 'react';

const ReviewCard = ({ review }) => {
  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <h4>{review.first_name} {review.last_name}</h4>
        <div className="stars">{renderStars(review.rating)}</div>
      </div>
      <p className="review-comment">{review.comment}</p>
      <span className="review-date">
        {new Date(review.created_at).toLocaleDateString()}
      </span>
    </div>
  );
};

export default ReviewCard;