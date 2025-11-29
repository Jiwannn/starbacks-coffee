import express from 'express';
import db from '../config/database.js';

const router = express.Router();

// Get user's wishlist
router.get('/user/:userId', async (req, res) => {
  try {
    const [wishlist] = await db.execute(
      `SELECT w.*, p.name, p.price, p.image, p.description 
       FROM wishlist w 
       JOIN products p ON w.product_id = p.id 
       WHERE w.user_id = ? 
       ORDER BY w.added_at DESC`,
      [req.params.userId]
    );
    res.json(wishlist);
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { user_id, product_id } = req.body;

    const [existing] = await db.execute(
      'SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?',
      [user_id, product_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Product already in wishlist' });
    }

    const [result] = await db.execute(
      'INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)',
      [user_id, product_id]
    );

    res.json({ 
      success: true,
      message: 'Added to wishlist',
      wishlistId: result.insertId
    });
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    res.status(500).json({ error: 'Failed to add to wishlist' });
  }
});

router.delete('/', async (req, res) => {
  try {
    const { user_id, product_id } = req.body;

    const [result] = await db.execute(
      'DELETE FROM wishlist WHERE user_id = ? AND product_id = ?',
      [user_id, product_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Item not found in wishlist' });
    }

    res.json({ 
      success: true,
      message: 'Removed from wishlist'
    });
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    res.status(500).json({ error: 'Failed to remove from wishlist' });
  }
});

router.get('/check/:userId/:productId', async (req, res) => {
  try {
    const [items] = await db.execute(
      'SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?',
      [req.params.userId, req.params.productId]
    );
    
    res.json({ inWishlist: items.length > 0 });
  } catch (error) {
    console.error('Error checking wishlist:', error);
    res.status(500).json({ error: 'Failed to check wishlist' });
  }
});

export default router;