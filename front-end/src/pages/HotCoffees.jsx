import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const HotCoffees = () => {
  const [hotCoffees, setHotCoffees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotCoffees = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products/category/hot');
        const data = await response.json();
        setHotCoffees(data);
      } catch (error) {
        console.error('Error fetching hot coffees:', error);
        setHotCoffees([
          {
            id: 1,
            name: "Morning Sunrise Espresso",
            price: 120,
            image: "/espresso.jpg",
            description: "A rich, full-bodied espresso with caramel undertones to start your day right."
          },
          {
            id: 2,
            name: "Creamy Latte",
            price: 145,
            image: "/CaffeLatte.jpg",
            description: "Our signature latte with organic honey and a dash of cinnamon for a sweet, spicy kick."
          },
          {
            id: 3,
            name: "Caramel Macchiato",
            price: 155,
            image: "/Macchiato.jpg",
            description: "Espresso with steamed milk, vanilla syrup, and caramel drizzle for a perfect balance."
          },
          {
            id: 4,
            name: "Mocha Supreme",
            price: 165,
            image: "/CaffeMocha.jpg",
            description: "Rich chocolate meets our finest espresso, topped with whipped cream and chocolate shavings."
          },
          {
            id: 5,
            name: "Special Cappuccino",
            price: 135,
            image: "/Cappuccino.jpg",
            description: "Cappuccino is a beloved espresso-based hot coffee drink made with layering of espresso, steamed milk, and milk foam on top."
          },
          {
            id: 6,
            name: "Urban Brew",
            price: 175,
            image: "/americano.jpg",
            description: "Bold simplicity in every sip, the Americano awakens your senses."
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchHotCoffees();
  }, []);

  if (loading) {
    return (
      <div className="category-page">
        <div className="category-header">
          <div className="header-content">
            <h1>Hot Coffees</h1>
            <p>Traditional espresso drinks and brewed coffee</p>
            <div className="header-decoration">
              <i className="fas fa-coffee"></i>
              <span className="line"></span>
              <i className="fas fa-mug-hot"></i>
            </div>
          </div>
        </div>
        <div style={{ 
          textAlign: 'center', 
          padding: '60px', 
          color: 'orange',
          fontSize: '1.2rem'
        }}>
          Loading hot coffees...
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="category-header">
        <div className="header-content">
          <h1>Hot Coffees</h1>
          <p>Traditional espresso drinks and brewed coffee</p>
          <div className="header-decoration">
            <i className="fas fa-coffee"></i>
            <span className="line"></span>
            <i className="fas fa-mug-hot"></i>
          </div>
        </div>
      </div>

      <div className="category-products">
        {hotCoffees.map((coffee) => (
          <ProductCard key={coffee.id} product={coffee} />
        ))}
      </div>
    </div>
  );
};

export default HotCoffees;