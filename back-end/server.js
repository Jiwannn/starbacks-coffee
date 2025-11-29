import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import contactRoutes from './routes/contact.js';
import reviewRoutes from './routes/reviews.js';
import productRoutes from './routes/products.js';
import wishlistRoutes from './routes/wishlist.js';


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/wishlist', wishlistRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/products', productRoutes);

app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
});