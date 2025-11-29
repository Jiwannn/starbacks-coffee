import React, { useState, useRef } from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import './UserAccountSidebar.css';

const UserAccountSidebar = ({ isOpen, onClose, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const [userData, setUserData] = useState({
    name: currentUser.name || '',
    email: currentUser.email || '',
    profile_picture: currentUser.profile_picture || ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const { wishlist, removeFromWishlist, loading: wishlistLoading } = useWishlist();
  const { addToCart } = useCart();

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Image size should be less than 2MB');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('profile_picture', file);
      formData.append('user_id', currentUser.id);

      const response = await fetch('http://localhost:5000/api/auth/upload-profile', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        
        const updatedUser = { ...currentUser, profile_picture: result.profile_picture };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        setUserData(prev => ({ ...prev, profile_picture: result.profile_picture }));
        
        alert('Profile picture updated successfully!');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to upload image');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    }
    setLoading(false);
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: currentUser.id,
          name: userData.name,
          email: userData.email
        }),
      });

      if (response.ok) {
        // eslint-disable-next-line no-unused-vars
        const result = await response.json();
        
        const updatedUser = { ...currentUser, name: userData.name, email: userData.email };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        alert('Profile updated successfully!');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
    setLoading(false);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      alert('New password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: currentUser.id,
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        }),
      });

      if (response.ok) {
        alert('Password changed successfully!');
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to change password');
      }
    } catch (error) {
      console.error('Error changing password:', error);
      alert('Failed to change password');
    }
    setLoading(false);
  };

  const handleAddToCart = (product) => {
    addToCart({
      id: product.product_id,
      name: product.name,
      price: product.price,
      image: product.image
    });
    alert(`${product.name} added to cart!`);
  };

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleLogoutClick = () => {
    onLogout();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="user-account-overlay" onClick={onClose}>
      <div className="user-account-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="sidebar-header">
          <h2>My Account</h2>
          <button className="close-sidebar" onClick={onClose}>×</button>
        </div>

        <div className="sidebar-tabs">
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
          <button 
            className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            Password
          </button>
          <button 
            className={`tab-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
            onClick={() => setActiveTab('wishlist')}
          >
            Wishlist {wishlist.length > 0 && <span className="wishlist-count">{wishlist.length}</span>}
          </button>
        </div>

        <div className="sidebar-content">
          {activeTab === 'profile' && (
            <div className="profile-tab">
              <div className="profile-image-section">
                <div className="profile-image-container">
                  <img 
                    src={userData.profile_picture || '/default-avatar.png'} 
                    alt="Profile" 
                    className="profile-image"
                  />
                  <div className="image-overlay" onClick={triggerFileInput}>
                    <i className="fas fa-camera"></i>
                    <span>Change Photo</span>
                  </div>
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  style={{ display: 'none' }}
                />
                {loading && <div className="loading">Uploading...</div>}
              </div>

              <form onSubmit={handleProfileUpdate} className="profile-form">
                <div className="form-group">
                  <input
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    placeholder=" "
                    required
                  />
                  <label>Full Name</label>
                </div>
                
                <div className="form-group">
                  <input
                    type="email"
                    value={userData.email}
                    onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                    placeholder=" "
                    required
                  />
                  <label>Email Address</label>
                </div>

                <button type="submit" disabled={loading} className="save-btn">
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'password' && (
            <div className="password-tab">
              <form onSubmit={handlePasswordChange} className="password-form">
                <div className="form-group">
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    placeholder=" "
                    required
                  />
                  <label>Current Password</label>
                </div>
                
                <div className="form-group">
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    minLength="6"
                    placeholder=" "
                    required
                  />
                  <label>New Password</label>
                </div>

                <div className="form-group">
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    minLength="6"
                    placeholder=" "
                    required
                  />
                  <label>Confirm New Password</label>
                </div>

                <button type="submit" disabled={loading} className="save-btn">
                  {loading ? 'Changing...' : 'Change Password'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="wishlist-tab">
              {wishlistLoading ? (
                <div className="wishlist-loading">
                  <i className="fas fa-spinner fa-spin"></i>
                  Loading wishlist...
                </div>
              ) : wishlist.length === 0 ? (
                <div className="empty-wishlist">
                  <i className="fas fa-heart"></i>
                  <h3>Your wishlist is empty</h3>
                  <p>Add some coffee drinks you'd like to try!</p>
                </div>
              ) : (
                <div className="wishlist-items">
                  {wishlist.map(item => (
                    <div key={item.id} className="wishlist-item">
                      <div className="wishlist-item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="wishlist-item-details">
                        <h4>{item.name}</h4>
                        <div className="wishlist-item-price">₱{item.price}</div>
                        <div className="wishlist-item-actions">
                          <button 
                            className="add-to-cart-btn"
                            onClick={() => handleAddToCart(item)}
                          >
                            <i className="fas fa-shopping-cart"></i>
                            Add to Cart
                          </button>
                          <button 
                            className="remove-wishlist-btn"
                            onClick={() => handleRemoveFromWishlist(item.product_id)}
                          >
                            <i className="fas fa-trash"></i>
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <button className="logout-btn-sidebar" onClick={handleLogoutClick}>
            <i className="fas fa-sign-out-alt"></i>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserAccountSidebar;