import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const ColdCoffees = () => {
  const [coldCoffees, setColdCoffees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchColdCoffees = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products/category/cold');
        const data = await response.json();
        setColdCoffees(data);
      } catch (error) {
        console.error('Error fetching cold coffees:', error);
        setColdCoffees([
          {
            id: 1,
            name: "Iced Caramel Macchiato",
            price: 165,
            image: "/IcedCaramelMacchiato.jpg",
            description: "Espresso with vanilla-flavored syrup, milk and caramel drizzle over ice."
          },
          {
            id: 2,
            name: "Iced Mocha",
            price: 175,
            image: "/Icedmocha.jpg",
            description: "Espresso with chocolate sauce and milk, served over ice."
          },
          {
            id: 3,
            name: "Iced Coffee",
            price: 145,
            image: "/icecoffee.jpg",
            description: "Freshly brewed coffee served chilled and lightly sweetened over ice."
          },
          {
            id: 4,
            name: "Cold Brew",
            price: 155,
            image: "/ColdBrew.jpg",
            description: "Slow-steeped coffee for a smooth, naturally sweet taste."
          },
          {
            id: 5,
            name: "Nitro Cold Brew",
            price: 185,
            image: "/Nitrocoldbrew.jpg",
            description: "Cold brew infused with nitrogen for a smooth, cascading effect."
          },
          {
            id: 6,
            name: "Iced Americano",
            price: 145,
            image: "/iceamericano.webp",
            description: "Espresso shots topped with cold water and served over ice."
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchColdCoffees();
  }, []);

  if (loading) {
    return (
      <div className="category-page">
        <div className="category-header">
          <div className="header-content">
            <h1>Cold Coffees</h1>
            <p>Iced versions of our classic drinks</p>
            <div className="header-decoration">
              <i className="fas fa-glass-whiskey"></i>
              <span className="line"></span>
              <i className="fas fa-wine-glass-alt"></i>
            </div>
          </div>
        </div>
        <div style={{ 
          textAlign: 'center', 
          padding: '60px', 
          color: 'orange',
          fontSize: '1.2rem'
        }}>
          Loading cold coffees...
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="category-header">
        <div className="header-content">
          <h1>Cold Coffees</h1>
          <p>Iced versions of our classic drinks</p>
          <div className="header-decoration">
            <i className="fas fa-glass-whiskey"></i>
            <span className="line"></span>
            <i className="fas fa-wine-glass-alt"></i>
          </div>
        </div>
      </div>

      <div className="category-products">
        {coldCoffees.map((coffee) => (
          <ProductCard key={coffee.id} product={coffee} />
        ))}
      </div>
    </div>
  );
};

export default ColdCoffees;