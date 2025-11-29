import express from 'express';
import db from '../config/database.js';

const router = express.Router();

// Get reviews for a product
router.get('/product/:productId', async (req, res) => {
  try {
    const [reviews] = await db.execute(
      `SELECT r.*, u.name 
       FROM reviews r 
       JOIN users u ON r.user_id = u.id 
       WHERE product_id = ? 
       ORDER BY r.created_at DESC`,
      [req.params.productId]
    );
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Create a new review
router.post('/', async (req, res) => {
  try {
    console.log('Received review data:', req.body);
    
    const { user_id, product_id, rating, comment } = req.body;
    
    // Debug: Check each field individually
    console.log('Fields received:', {
      user_id: user_id,
      product_id: product_id,
      rating: rating,
      comment: comment
    });
    
    // Check if fields exist (including 0 values)
    if (user_id === undefined || user_id === null || user_id === '') {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    if (product_id === undefined || product_id === null || product_id === '') {
      return res.status(400).json({ error: 'Product ID is required' });
    }
    
    if (rating === undefined || rating === null || rating === '') {
      return res.status(400).json({ error: 'Rating is required' });
    }
    
    if (!comment || comment.trim() === '') {
      return res.status(400).json({ error: 'Comment is required' });
    }
    
    // Convert to proper types
    const userId = parseInt(user_id);
    const productId = parseInt(product_id);
    const ratingValue = parseInt(rating);
    
    if (ratingValue < 1 || ratingValue > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    if (comment.trim().length < 10) {
      return res.status(400).json({ error: 'Comment must be at least 10 characters long' });
    }

    const [result] = await db.execute(
      'INSERT INTO reviews (user_id, product_id, rating, comment, created_at) VALUES (?, ?, ?, ?, NOW())',
      [userId, productId, ratingValue, comment.trim()]
    );
    
    res.json({ 
      message: 'Review submitted successfully', 
      reviewId: result.insertId
    });
    
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

export default router;