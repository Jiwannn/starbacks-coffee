import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

// Helper function to calculate final price with customizations
const calculateFinalPrice = (basePrice, customization) => {
  if (!customization) return basePrice;
  
  let finalPrice = parseFloat(basePrice); // Ensure it's a number
  
  console.log('🧮 CALCULATING FINAL PRICE:', { basePrice, customization });
  
  // Add size price
  const sizePrices = { small: 0, medium: 20, large: 40 };
  finalPrice += sizePrices[customization.size] || 0;
  
  // Add milk price
  const milkPrices = { 
    'regular': 0, 
    'oat': 25, 
    'almond': 25, 
    'soy': 20, 
    'lactose-free': 15 
  };
  finalPrice += milkPrices[customization.milk] || 0;
  
  // Add sweetness price
  if (customization.sweetness === 'extra') {
    finalPrice += 10;
  }
  
  // Add toppings price
  const toppingPrices = {
    'whipped-cream': 15,
    'chocolate-syrup': 10,
    'caramel-drizzle': 10,
    'cinnamon': 5,
    'vanilla': 10
  };
  
  customization.toppings.forEach(topping => {
    finalPrice += toppingPrices[topping] || 0;
  });
  
  console.log('✅ FINAL CALCULATED PRICE:', finalPrice);
  return finalPrice;
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => 
        item.name === action.payload.name && 
        JSON.stringify(item.customization) === JSON.stringify(action.payload.customization)
      );
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.name === action.payload.name && 
            JSON.stringify(item.customization) === JSON.stringify(action.payload.customization)
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter((_, index) => index !== action.payload)
      };
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map((item, index) =>
          index === action.payload.index
            ? { ...item, quantity: Math.max(1, item.quantity + action.payload.change) }
            : item
        )
      };
    
    case 'UPDATE_ITEM_CUSTOMIZATION':
      console.log('🔄 UPDATE_ITEM_CUSTOMIZATION called', {
        index: action.payload.index,
        customization: action.payload.customization
      });
      
      return {
        ...state,
        items: state.items.map((item, index) => {
          if (index === action.payload.index) {
            const newFinalPrice = calculateFinalPrice(item.price, action.payload.customization);
            console.log('💰 PRICE UPDATE:', {
              item: item.name,
              oldPrice: item.finalPrice || item.price,
              newPrice: newFinalPrice,
              basePrice: item.price,
              customization: action.payload.customization
            });
            
            const updatedItem = {
              id: item.id,
              name: item.name,
              description: item.description,
              price: item.price, 
              image: item.image,
              quantity: item.quantity,
              customization: {...action.payload.customization},
              finalPrice: newFinalPrice 
            };
            
            console.log('🆕 UPDATED ITEM OBJECT:', updatedItem);
            return updatedItem;
          }
          return {...item};
        })
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };
    
    case 'TOGGLE_CART':
      return {
        ...state,
        isOpen: !state.isOpen
      };
    
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false
  });

  useEffect(() => {
    console.log('🛒 CART STATE UPDATED:', state.items.map(item => ({
      name: item.name,
      basePrice: item.price,
      finalPrice: item.finalPrice,
      hasFinalPrice: !!item.finalPrice,
      customization: item.customization,
      quantity: item.quantity
    })));
  }, [state.items]);

  const addToCart = (product) => {
    console.log('➕ ADDING TO CART:', product);
    
    const productWithPrice = {
      ...product,
      price: typeof product.price === 'string' ? parseFloat(product.price) : product.price,
      finalPrice: product.customization ? 
        calculateFinalPrice(product.price, product.customization) : 
        (typeof product.price === 'string' ? parseFloat(product.price) : product.price)
    };
    
    dispatch({ type: 'ADD_TO_CART', payload: productWithPrice });
  };

  const removeFromCart = (index) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: index });
  };

  const updateQuantity = (index, change) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { index, change } });
  };

  const updateItemCustomization = (index, customization) => {
    console.log('🎯 DISPATCHING updateItemCustomization:', { index, customization });
    dispatch({ 
      type: 'UPDATE_ITEM_CUSTOMIZATION', 
      payload: { index, customization } 
    });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const toggleCart = () => {
    dispatch({ type: 'TOGGLE_CART' });
  };

  const calculateTotals = () => {
    const TAX_RATE = 0.12;
    const subtotal = state.items.reduce((sum, item) => {
      const itemPrice = item.finalPrice || item.price;
      console.log('💰 ITEM PRICE CALCULATION:', {
        name: item.name,
        basePrice: item.price,
        finalPrice: item.finalPrice,
        usingPrice: itemPrice,
        quantity: item.quantity,
        total: itemPrice * item.quantity
      });
      return sum + (itemPrice * item.quantity);
    }, 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;
    
    console.log('🧮 FINAL TOTALS CALCULATED:', { subtotal, tax, total });
    return { subtotal, tax, total };
  };

  return (
    <CartContext.Provider value={{
      items: state.items,
      isOpen: state.isOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      updateItemCustomization,
      clearCart,
      toggleCart,
      calculateTotals
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};