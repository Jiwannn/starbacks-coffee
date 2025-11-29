import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext.js';
import { WishlistProvider } from './context/WishlistContext.js';
import Header from './components/Header.jsx';
import Cart from './components/Cart.jsx';
import Home from './pages/Home.jsx';
import HotCoffees from './pages/HotCoffees.jsx';
import ColdCoffees from './pages/ColdCoffees.jsx';
import Frappe from './pages/Frappe.jsx';
import About from './pages/About.jsx';
import Auth from './pages/Auth.jsx';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/auth" />;
  };

  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <div className={`App ${!isLoggedIn ? 'auth-page' : ''}`}>
            {isLoggedIn && <Header />}
            {isLoggedIn && <Cart />}
            <Routes>
              <Route 
                path="/auth" 
                element={isLoggedIn ? <Navigate to="/" /> : <Auth />} 
              />
              <Route 
                path="/" 
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/hot-coffees" 
                element={
                  <ProtectedRoute>
                    <HotCoffees />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/cold-coffees" 
                element={
                  <ProtectedRoute>
                    <ColdCoffees />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/frappe" 
                element={
                  <ProtectedRoute>
                    <Frappe />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/about" 
                element={
                  <ProtectedRoute>
                    <About />
                  </ProtectedRoute>
                } 
              />
              <Route path="*" element={<Navigate to={isLoggedIn ? "/" : "/auth"} />} />
            </Routes>
          </div>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;