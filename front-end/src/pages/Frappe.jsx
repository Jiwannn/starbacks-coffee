import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Frappe = () => {
  const [frappes, setFrappes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFrappes = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products/category/frappe');
        const data = await response.json();
        setFrappes(data);
      } catch (error) {
        console.error('Error fetching frappes:', error);
        setFrappes([
          {
            id: 7,
            name: "Caramel Ribbon Crunch",
            price: 195,
            image: "/caramelribbon.jpg",
            description: "Blended coffee with caramel sauce, topped with whipped cream and caramel drizzle."
          },
          {
            id: 8,
            name: "Mocha Cookie Crumble",
            price: 185,
            image: "/mochacookie.jpg",
            description: "Blended coffee with chocolate sauce and cookie crumbles, topped with whipped cream."
          },
          {
            id: 9,
            name: "Matcha Cream",
            price: 175,
            image: "/matchacream.jpg",
            description: "Blended matcha green tea with milk and whipped cream."
          },
          {
            id: 10,
            name: "Chocolate Chip",
            price: 165,
            image: "/chocolatechip.jpg",
            description: "Blended coffee with chocolate chips and whipped cream."
          },
          {
            id: 11,
            name: "Strawberry Cream",
            price: 175,
            image: "/strawberry.jpg",
            description: "Blended strawberry with milk and whipped cream."
          },
          {
            id: 12,
            name: "Chocolate Mocha",
            price: 175,
            image: "/chocolatemocha.jpeg",
            description: "Blended chocolate with coffee and whipped cream."
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchFrappes();
  }, []);

  if (loading) {
    return (
      <div className="category-page">
        <div className="category-header">
          <div className="header-content">
            <h1>Frappuccino</h1>
            <p>Blended iced coffee drinks</p>
            <div className="header-decoration">
              <i className="fas fa-blender"></i>
              <span className="line"></span>
              <i className="fas fa-coffee"></i>
            </div>
          </div>
        </div>
        <div style={{ 
          textAlign: 'center', 
          padding: '60px', 
          color: 'orange',
          fontSize: '1.2rem'
        }}>
          Loading frappes...
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="category-header">
        <div className="header-content">
          <h1>Frappuccino</h1>
          <p>Blended iced coffee drinks</p>
          <div className="header-decoration">
            <i className="fas fa-blender"></i>
            <span className="line"></span>
            <i className="fas fa-coffee"></i>
          </div>
        </div>
      </div>

      <div className="category-products">
        {frappes.map((frappe) => (
          <ProductCard key={frappe.id} product={frappe} />
        ))}
      </div>
    </div>
  );
};

export default Frappe;