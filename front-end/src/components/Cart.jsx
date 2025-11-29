import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { 
    items, 
    isOpen, 
    toggleCart, 
    removeFromCart, 
    updateQuantity,
    updateItemCustomization,
    calculateTotals,
    clearCart
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [customerInfo, setCustomerInfo] = useState({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('gcash');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [showCustomizationModal, setShowCustomizationModal] = useState(false);
  const [currentCustomPrice, setCurrentCustomPrice] = useState(0);

  const { subtotal, tax, total } = calculateTotals();

  // Customization options
  const sizes = [
    { name: 'small', price: 0, label: 'Small (12oz)' },
    { name: 'medium', price: 20, label: 'Medium (16oz)' },
    { name: 'large', price: 40, label: 'Large (20oz)' }
  ];

  const milkOptions = [
    { name: 'regular', price: 0, label: 'Regular Milk' },
    { name: 'oat', price: 25, label: 'Oat Milk' },
    { name: 'almond', price: 25, label: 'Almond Milk' },
    { name: 'soy', price: 20, label: 'Soy Milk' },
    { name: 'lactose-free', price: 15, label: 'Lactose-Free' }
  ];

  const sweetnessLevels = [
    { name: 'less', price: 0, label: 'Less Sweet' },
    { name: 'normal', price: 0, label: 'Normal' },
    { name: 'extra', price: 10, label: 'Extra Sweet' }
  ];

  const toppings = [
    { name: 'whipped-cream', price: 15, label: 'Whipped Cream' },
    { name: 'chocolate-syrup', price: 10, label: 'Chocolate Syrup' },
    { name: 'caramel-drizzle', price: 10, label: 'Caramel Drizzle' },
    { name: 'cinnamon', price: 5, label: 'Cinnamon' },
    { name: 'vanilla', price: 10, label: 'Vanilla Shot' }
  ];

  const formatPrice = (price) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(numPrice)) {
      return '₱0.00';
    }
    return `₱${numPrice.toFixed(2)}`;
  };

  const calculateCustomPrice = (basePrice, customization) => {
    if (!customization) return basePrice;
    
    let finalPrice = basePrice;
    
    // Use the same logic as calculateFinalPrice from context
    const sizePrices = { small: 0, medium: 20, large: 40 };
    finalPrice += sizePrices[customization.size] || 0;
    
    const milkPrices = { 
      'regular': 0, 
      'oat': 25, 
      'almond': 25, 
      'soy': 20, 
      'lactose-free': 15 
    };
    finalPrice += milkPrices[customization.milk] || 0;
    
    if (customization.sweetness === 'extra') {
      finalPrice += 10;
    }
    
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
    
    return finalPrice;
  };

  const getCustomizationDescription = (customization) => {
    if (!customization) return '';
    
    const size = sizes.find(s => s.name === customization.size)?.label || 'Medium (16oz)';
    const milk = milkOptions.find(m => m.name === customization.milk)?.label || 'Regular Milk';
    const sweetness = sweetnessLevels.find(s => s.name === customization.sweetness)?.label || 'Normal';
    const toppingLabels = customization.toppings.map(topping => 
      toppings.find(t => t.name === topping)?.label
    ).filter(Boolean);

    return `${size}, ${milk}, ${sweetness}${toppingLabels.length > 0 ? ', ' + toppingLabels.join(', ') : ''}`;
  };

  const handleCustomize = (item, index) => {
    const customization = item.customization || {
      size: 'medium',
      milk: 'regular',
      sweetness: 'normal',
      toppings: [],
      temperature: 'hot'
    };
    
    setCustomizingItem({
      ...item,
      index,
      customization: {...customization}
    });
    
    // Calculate initial price
    const initialPrice = calculateCustomPrice(item.price, customization);
    setCurrentCustomPrice(initialPrice);
    
    setShowCustomizationModal(true);
  };

  const handleSaveCustomization = () => {
    if (customizingItem) {
      // Only send customization, the reducer will calculate finalPrice
      updateItemCustomization(customizingItem.index, customizingItem.customization);
      setShowCustomizationModal(false);
      setCustomizingItem(null);
    }
  };

  const toggleTopping = (toppingName) => {
    setCustomizingItem(prev => {
      if (!prev) return prev;
      
      const newCustomization = {
        ...prev.customization,
        toppings: prev.customization.toppings.includes(toppingName)
          ? prev.customization.toppings.filter(t => t !== toppingName)
          : [...prev.customization.toppings, toppingName]
      };
      
      // Recalculate price immediately
      const newPrice = calculateCustomPrice(prev.price, newCustomization);
      setCurrentCustomPrice(newPrice);
      
      return {
        ...prev,
        customization: newCustomization
      };
    });
  };

  // Update price when any customization changes
  const updateCustomization = (field, value) => {
    setCustomizingItem(prev => {
      if (!prev) return prev;
      
      const newCustomization = {
        ...prev.customization,
        [field]: value
      };
      
      // Recalculate price immediately
      const newPrice = calculateCustomPrice(prev.price, newCustomization);
      setCurrentCustomPrice(newPrice);
      
      return {
        ...prev,
        customization: newCustomization
      };
    });
  };

  const saveOrderToDatabase = async (orderData) => {
    try {
      console.log('Sending order data to server...', orderData);
      
      const response = await fetch('http://localhost/starbacks-php/save_order.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Server response:', result);
      
      if (result.success) {
        return { success: true, orderId: result.orderId };
      } else {
        throw new Error(result.error || 'Failed to save order');
      }
    } catch (error) {
      console.error('Error saving order:', error);
      return { 
        success: false, 
        error: error.message,
        details: 'Make sure XAMPP is running and save_order.php is in starbacks-php folder'
      };
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setCheckoutStep('checkout');
  };

  const handleBackToCart = () => {
    setCheckoutStep('cart');
  };

  const handleContinueToPayment = () => {
    const requiredFields = ['email', 'phone', 'firstName', 'lastName', 'address', 'city', 'zip'];
    const missingFields = requiredFields.filter(field => !customerInfo[field]);
    
    if (missingFields.length > 0) {
      alert('Please fill in all required fields');
      return;
    }
    setCheckoutStep('payment');
  };

  const handlePlaceOrder = async () => {
    if (paymentMethod === 'gcash') {
      setShowQRCode(true);
      return;
    }
    
    await processOrder();
  };

  const processOrder = async () => {
    setIsProcessing(true);
    
    const orderData = {
      customer_name: `${customerInfo.firstName} ${customerInfo.lastName}`,
      customer_email: customerInfo.email,
      customer_phone: customerInfo.phone,
      customer_address: customerInfo.address,
      customer_city: customerInfo.city,
      customer_zip: customerInfo.zip,
      payment_method: paymentMethod,
      order_items: JSON.stringify(items.map(item => ({
        name: item.name,
        price: item.finalPrice || item.price,
        quantity: item.quantity,
        customization: item.customization,
        customizations: item.customization ? getCustomizationDescription(item.customization) : null
      }))),
      subtotal: subtotal,
      tax: tax,
      total: total,
      status: paymentMethod === 'gcash' ? 'pending_payment' : 'confirmed'
    };

    console.log('Order data prepared:', orderData);

    const result = await saveOrderToDatabase(orderData);

    if (result.success) {
      console.log('Order saved successfully, showing confirmation');
      setOrderCompleted(true);
      clearCart();
      setCheckoutStep('confirmation');
      setShowQRCode(false);
    } else {
      alert(`Failed to place order: ${result.error}\n\n${result.details || 'Please check your server configuration.'}`);
    }
    
    setIsProcessing(false);
  };

  const handlePaymentContinue = async () => {
    console.log('Continuing after QR code payment');
    await processOrder();
  };

  const handleBackToShop = () => {
    setCheckoutStep('cart');
    setCustomerInfo({
      email: '',
      phone: '',
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      zip: ''
    });
    setShowQRCode(false);
    setOrderCompleted(false);
    toggleCart();
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handlePaymentMethodChange = (e) => {
    setPaymentMethod(e.target.value);
    setShowQRCode(false);
  };

  // Reset to cart view when cart is opened and empty, but only if order is not completed
  React.useEffect(() => {
    if (isOpen && items.length === 0 && checkoutStep !== 'cart' && !orderCompleted) {
      setCheckoutStep('cart');
    }
  }, [isOpen, items.length, checkoutStep, orderCompleted]);

  // Reset to cart view when cart is closed, but preserve confirmation if order was just completed
  React.useEffect(() => {
    if (!isOpen && checkoutStep !== 'cart' && !orderCompleted) {
      const timer = setTimeout(() => {
        setCheckoutStep('cart');
        setCustomerInfo({
          email: '',
          phone: '',
          firstName: '',
          lastName: '',
          address: '',
          city: '',
          zip: ''
        });
        setShowQRCode(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, checkoutStep, orderCompleted]);

  // If cart becomes empty due to order completion, don't reset the checkout step
  React.useEffect(() => {
    if (items.length === 0 && orderCompleted) {
      setCheckoutStep('confirmation');
    }
  }, [items.length, orderCompleted]);

  return (
    <>
      <div className="cart-toggle" onClick={toggleCart}>
        <i className="fas fa-shopping-cart"></i>
        <span className="cart-count">{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
      </div>

      <div className={`cart-sidebar ${isOpen ? 'active' : ''}`}>
        
        {checkoutStep === 'cart' && (
          <>
            <div className="cart-header">
              <h3>Your Order</h3>
              <button className="close-cart" onClick={toggleCart}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="cart-items">
              {items.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#ddd', padding: '20px' }}>
                  Your cart is empty
                </p>
              ) : (
                items.map((item, index) => {
                  const finalPrice = item.finalPrice || item.price;
                  const customization = item.customization || {};
                  const hasCustomization = customization && (
                    customization.size !== 'medium' || 
                    customization.milk !== 'regular' || 
                    customization.sweetness !== 'normal' || 
                    (customization.toppings && customization.toppings.length > 0)
                  );
                  
                  return (
                    <div key={index} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="item-details">
                        <h4>{item.name}</h4>
                        
                        {/* Simple customization indicator in cart */}
                        {hasCustomization && (
                          <div className="customization-indicator">
                            <i className="fas fa-cog"></i>
                            <span>Customized</span>
                          </div>
                        )}
                        
                        <div className="item-controls">
                          <div className="price-section">
                            <span className="item-price">{formatPrice(finalPrice)}</span>
                          </div>
                          <div className="quantity-section">
                            <div className="quantity-controls">
                              <button 
                                className="quantity-btn decrease"
                                onClick={() => updateQuantity(index, -1)}
                              >
                                -
                              </button>
                              <span className="quantity">{item.quantity}</span>
                              <button 
                                className="quantity-btn increase"
                                onClick={() => updateQuantity(index, 1)}
                              >
                                +
                              </button>
                            </div>
                            <button 
                              className="customize-btn"
                              onClick={() => handleCustomize(item, index)}
                            >
                              <i className="fas fa-edit"></i>
                              {hasCustomization ? 'Modify' : 'Customize'}
                            </button>
                          </div>
                        </div>
                      </div>
                      <button 
                        className="remove-item" 
                        onClick={() => removeFromCart(index)}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            
            {items.length > 0 && (
              <>
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span className="subtotal-amount">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (12%):</span>
                    <span className="tax-amount">{formatPrice(tax)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span className="total-amount">{formatPrice(total)}</span>
                  </div>
                </div>
                
                <div className="step-buttons">
                  <button className="checkout-btn" onClick={handleCheckout}>
                    PROCEED TO ORDER
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {checkoutStep === 'checkout' && (
          <div className="checkout-form">
            <div className="cart-header">
              <h3>Checkout</h3>
              <button className="close-cart" onClick={toggleCart}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <h4>CONTACT INFORMATION</h4>
            <div className="form-group">
              <input 
                type="email" 
                id="email" 
                required 
                value={customerInfo.email}
                onChange={handleInputChange}
                placeholder=" "
              />
              <label>Email Address</label>
            </div>
            <div className="form-group">
              <input 
                type="tel" 
                id="phone" 
                required 
                value={customerInfo.phone}
                onChange={handleInputChange}
                placeholder=" "
              />
              <label>Phone Number</label>
            </div>

            <h4>SHIPPING ADDRESS</h4>
            <div className="form-group double">
              <div className="input-group">
                <input 
                  type="text" 
                  id="firstName" 
                  required 
                  value={customerInfo.firstName}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>First Name</label>
              </div>
              <div className="input-group">
                <input 
                  type="text" 
                  id="lastName" 
                  required 
                  value={customerInfo.lastName}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>Last Name</label>
              </div>
            </div>
            <div className="form-group">
              <input 
                type="text" 
                id="address" 
                required 
                value={customerInfo.address}
                onChange={handleInputChange}
                placeholder=" "
              />
              <label>Delivery Address</label>
            </div>
            <div className="form-group double">
              <div className="input-group">
                <input 
                  type="text" 
                  id="city" 
                  required 
                  value={customerInfo.city}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>City</label>
              </div>
              <div className="input-group">
                <input 
                  type="text" 
                  id="zip" 
                  required 
                  value={customerInfo.zip}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>ZIP Code</label>
              </div>
            </div>

            <div className="step-buttons">
              <button className="btn-back" onClick={handleBackToCart}>BACK</button>
              <button className="checkout-next" onClick={handleContinueToPayment}>
                CONTINUE TO PAYMENT
              </button>
            </div>
          </div>
        )}

        {checkoutStep === 'payment' && !showQRCode && (
          <div className="payment-section">
            <div className="cart-header">
              <h3>Payment</h3>
              <button className="close-cart" onClick={toggleCart}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <h4>PAYMENT METHOD</h4>
            <div className="payment-options">
              <div className="payment-option">
                <input 
                  type="radio" 
                  name="payment-method" 
                  id="gcash" 
                  value="gcash" 
                  checked={paymentMethod === 'gcash'}
                  onChange={handlePaymentMethodChange}
                />
                <label htmlFor="gcash">GCash</label>
              </div>
              <div className="payment-option">
                <input 
                  type="radio" 
                  name="payment-method" 
                  id="cod" 
                  value="cod" 
                  checked={paymentMethod === 'cod'}
                  onChange={handlePaymentMethodChange}
                />
                <label htmlFor="cod">Cash on Delivery</label>
              </div>
            </div>

            <div className="order-summary">
              <h4>ORDER SUMMARY</h4>
              <div className="final-items">
                {items.map((item, index) => (
                  <div key={index} className="final-item">
                    <div>
                      <strong>{item.name} x{item.quantity}</strong>
                      {item.customization && (
                        <div className="customization-display">
                          <small>{getCustomizationDescription(item.customization)}</small>
                        </div>
                      )}
                    </div>
                    <span>{formatPrice((item.finalPrice || item.price) * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-totals">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span className="final-subtotal">{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (12%):</span>
                  <span className="final-tax">{formatPrice(tax)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span className="final-total">{formatPrice(total)}</span>
                </div>
              </div>
            </div>

            <div className="step-buttons">
              <button className="btn-back" onClick={() => setCheckoutStep('checkout')}>
                BACK
              </button>
              <button 
                className="place-order" 
                onClick={handlePlaceOrder}
                disabled={isProcessing}
              >
                {paymentMethod === 'gcash' ? 'PAY WITH GCASH' : 'PLACE ORDER'}
              </button>
            </div>
          </div>
        )}

        {checkoutStep === 'payment' && showQRCode && (
          <div className="gcash-qr-section">
            <div className="cart-header">
              <h3>GCash Payment</h3>
              <button className="close-cart" onClick={toggleCart}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="qr-instructions">
              <h4>Scan to Pay with GCash</h4>
              <p>Please scan the QR code below using your GCash app to complete your payment.</p>
              
              <div className="qr-code-container">
                <img 
                  src="QR.png" 
                  alt="GCash QR Code" 
                  className="qr-code-image"
                />
              </div>

              <div className="payment-details">
                <div className="payment-amount">
                  <strong>Amount to Pay: {formatPrice(total)}</strong>
                </div>
                <div className="payment-reference">
                  Reference: ORDER-{Date.now().toString().slice(-6)}
                </div>
              </div>

              <div className="instructions-list">
                <h5>Instructions:</h5>
                <ol>
                  <li>Open your GCash app</li>
                  <li>Tap "Scan QR"</li>
                  <li>Point your camera at the QR code</li>
                  <li>Confirm the payment amount</li>
                  <li>Enter your MPIN to complete payment</li>
                </ol>
              </div>
            </div>

            <div className="step-buttons">
              <button 
                className="btn-back" 
                onClick={() => setShowQRCode(false)}
              >
                BACK
              </button>
              <button 
                className="payment-continue" 
                onClick={handlePaymentContinue}
                disabled={isProcessing}
              >
                {isProcessing ? 'PROCESSING...' : 'CONTINUE'}
              </button>
            </div>
          </div>
        )}

        {checkoutStep === 'confirmation' && (
          <div className="confirmation-message">
            <i className="fas fa-check-circle"></i>
            <h3>ORDER CONFIRMED!</h3>
            <p>Thank you for your purchase</p>
            <button className="back-to-shop" onClick={handleBackToShop}>
              BACK TO SHOP
            </button>
          </div>
        )}
      </div>

      {/* Popup Customization Modal */}
      {showCustomizationModal && customizingItem && (
        <div className="customization-popup-modal">
          <div className="customization-popup-content">
            <div className="popup-header">
              <h3>Customize {customizingItem.name}</h3>
              <button 
                className="close-popup"
                onClick={() => {
                  setShowCustomizationModal(false);
                  setCustomizingItem(null);
                }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="popup-body">
              <div className="customization-options">
                {/* Size Selection */}
                <div className="option-group">
                  <h4>Size</h4>
                  <div className="option-buttons">
                    {sizes.map(size => (
                      <button
                        key={size.name}
                        className={`option-btn ${customizingItem.customization.size === size.name ? 'active' : ''}`}
                        onClick={() => updateCustomization('size', size.name)}
                      >
                        {size.label}
                        {size.price > 0 && <span>+₱{size.price}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Milk Selection */}
                <div className="option-group">
                  <h4>Milk</h4>
                  <div className="option-buttons">
                    {milkOptions.map(milk => (
                      <button
                        key={milk.name}
                        className={`option-btn ${customizingItem.customization.milk === milk.name ? 'active' : ''}`}
                        onClick={() => updateCustomization('milk', milk.name)}
                      >
                        {milk.label}
                        {milk.price > 0 && <span>+₱{milk.price}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sweetness Level */}
                <div className="option-group">
                  <h4>Sweetness</h4>
                  <div className="option-buttons">
                    {sweetnessLevels.map(level => (
                      <button
                        key={level.name}
                        className={`option-btn ${customizingItem.customization.sweetness === level.name ? 'active' : ''}`}
                        onClick={() => updateCustomization('sweetness', level.name)}
                      >
                        {level.label}
                        {level.price > 0 && <span>+₱{level.price}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Toppings */}
                <div className="option-group">
                  <h4>Toppings</h4>
                  <div className="option-checkboxes">
                    {toppings.map(topping => (
                      <label key={topping.name} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={customizingItem.customization.toppings.includes(topping.name)}
                          onChange={() => toggleTopping(topping.name)}
                        />
                        <span className="checkmark"></span>
                        {topping.label}
                        {topping.price > 0 && <span className="price">+₱{topping.price}</span>}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="customization-summary">
                <div className="summary-details">
                  <h4>Your Customization:</h4>
                  <p>{getCustomizationDescription(customizingItem.customization)}</p>
                </div>
                <div className="summary-price">
                  <strong>Total: {formatPrice(currentCustomPrice)}</strong>
                  <small style={{display: 'block', color: '#666'}}>
                    Base: {formatPrice(customizingItem.price)} + Customizations: {formatPrice(currentCustomPrice - customizingItem.price)}
                  </small>
                </div>
              </div>
            </div>

            <div className="popup-actions">
              <button 
                className="btn-secondary"
                onClick={() => {
                  setShowCustomizationModal(false);
                  setCustomizingItem(null);
                }}
              >
                Cancel
              </button>
              <button 
                className="btn-primary"
                onClick={handleSaveCustomization}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="cart-notification"></div>
    </>
  );
};

export default Cart;