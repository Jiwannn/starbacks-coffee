import React, { useState } from 'react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      const result = await response.json();

      if (result.success) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(result.user));
        alert('Login successful!');
        window.location.href = '/';
      } else {
        alert(result.message || 'Invalid email or password');
      }
    } catch (error) {
      console.error("Login error:", error);
      
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        alert('Cannot connect to server. Please make sure the backend is running on port 5000.');
      } else {
        alert(error.message || 'Login failed. Please try again.');
      }
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password
        })
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(result.user));
        alert('Account created successfully!');
        window.location.href = '/';
      } else {
        alert(result.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        alert('Cannot connect to server. Please make sure the backend is running on port 5000.');
      } else {
        alert('Registration failed. Please try again.');
      }
    }
  };

  const handleSubmit = (e) => {
    if (isLogin) {
      handleLogin(e);
    } else {
      handleSignup(e);
    }
  };

  const handleForgotPassword = () => {
    const email = prompt('Please enter your email address:');
    if (email) {
      alert('Password recovery feature coming soon! Please contact support.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-video-bg">
        <video autoPlay muted loop playsInline>
          <source src="/live.mp4" type="video/mp4" />
          {/* Fallback if video doesn't load */}
          Your browser does not support the video tag.
        </video>
        {/* Fallback background if video fails */}
        <div className="video-fallback"></div>
      </div>
      
      <div className="auth-box">
        <div className="auth-tabs">
          <button 
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Sign In
          </button>
          <button 
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Create Account
          </button>
        </div>

        {isLogin ? (
          <div className="auth-form-container active">
            <h2>Welcome Back</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="email" 
                  id="email" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>Email Address</label>
              </div>
              <div className="form-group">
                <input 
                  type="password" 
                  id="password" 
                  required 
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>Password</label>
              </div>
              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  Remember me
                </label>
                <button 
                  type="button" 
                  className="forgot-password"
                  onClick={handleForgotPassword}
                >
                  Forgot Password?
                </button>
              </div>
              <button type="submit" className="auth-button">Sign In</button>
            </form>
          </div>
        ) : (
          <div className="auth-form-container active">
            <h2>Create Account</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group double">
                <div className="input-group">
                  <input 
                    type="text" 
                    id="firstName" 
                    required 
                    value={formData.firstName}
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
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder=" "
                  />
                  <label>Last Name</label>
                </div>
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  id="email" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>Email Address</label>
              </div>
              <div className="form-group">
                <input 
                  type="password" 
                  id="password" 
                  required 
                  value={formData.password}
                  onChange={handleInputChange}
                  minLength="6"
                  placeholder=" "
                />
                <label>Password (min 6 characters)</label>
              </div>
              <div className="form-group">
                <input 
                  type="password" 
                  id="confirmPassword" 
                  required 
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder=" "
                />
                <label>Confirm Password</label>
              </div>
              <div className="form-options">
                <label className="terms">
                  <input type="checkbox" required />
                  I agree to the Terms & Conditions
                </label>
              </div>
              <button type="submit" className="auth-button">Create Account</button>
            </form>
          </div>
        )}

        <div className="auth-divider">
          <span>or continue with</span>
        </div>
        
        <div className="social-login">
          <button className="social-button google">
            <i className="fab fa-google"></i>
            Google
          </button>
          <button className="social-button facebook">
            <i className="fab fa-facebook-f"></i>
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;