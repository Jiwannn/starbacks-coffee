import React from 'react';

const ForgotPassword = () => {
  return (
    <div className="auth-container">
      <div className="auth-video-bg">
        <video autoPlay muted loop>
          <source src="/videos/auth-bg.mp4" type="video/mp4" />
        </video>
      </div>
      
      <div className="auth-box">
        <div className="auth-form-container active">
          <h2>Reset Your Password</h2>
          <p>Enter your email to receive a reset link</p>
          
          <form className="auth-form">
            <div className="form-group">
              <input type="email" id="email" required />
              <label htmlFor="email">Email Address</label>
            </div>
            
            <button type="submit" className="auth-button">
              Send Reset Link
            </button>
          </form>
          
          <div className="auth-divider">
            <span>or</span>
          </div>
          
          <div className="guest-checkout">
            <button className="guest-button" type="button">
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;