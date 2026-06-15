import React from 'react';
import './ReviewCard.css';

function ReviewCard({ review }) {
  const authorName = review.from_user ? (review.from_user.full_name || review.from_user.username) : `Пользователь #${review.from_user_id}`;
  const date = new Date(review.created_at).toLocaleDateString();
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);

  return (
    <div className="review-card">
      <div className="review-header">
        <span className="review-author">{authorName}</span>
        <span className="review-rating">{stars}</span>
      </div>
      <p className="review-text">{review.comment}</p>
      <div className="review-date">{date}</div>
    </div>
  );
}

export default ReviewCard;
