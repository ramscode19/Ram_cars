import  { useState } from 'react';
import './Login.css';

const Login = ({ onLogin, isLoggedIn }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isSignUp, setIsSignUp] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  if (isLoggedIn) {
    return (
      <div className="login-page full-width">
        <div className="container">
          <div className="login-success zoom-in">
            <i className="fas fa-check-circle"></i>
            <h2>Welcome Back!</h2>
            <p>You have successfully logged in to your account.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="center">
    <div className="login-page full-width">
      <div className="container">
        <div className="login-container">
          <div className="login-card slide-in-right">
            <div className="login-header">
              <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
              <p>{isSignUp ? 'Sign up to explore our premium collection' : 'Sign in to your account'}</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {isSignUp && (
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {!isSignUp && (
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <a href="#" className="forgot-password">Forgot password?</a>
                </div>
              )}

              <button type="submit" className="login-btn">
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div className="login-footer">
              <p>
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                <span onClick={() => setIsSignUp(!isSignUp)}>
                  {isSignUp ? ' Sign In' : ' Sign Up'}
                </span>
              </p>
            </div>

            <div className="social-login">
              <div className="divider">
                <span>Or continue with</span>
              </div>
              <div className="social-buttons">
                <button className="social-btn google">
                  <i className="fab fa-google"></i>
                  Google
                </button>
                <button className="social-btn facebook">
                  <i className="fab fa-facebook-f"></i>
                  Facebook
                </button>
              </div>
            </div>
          </div>

          <div className="login-hero slide-in-left">
            <div className="hero-content">
              <h1>Drive Your Dreams</h1>
              <p>Join thousands of luxury car enthusiasts and explore the world's finest automotive collection.</p>
              <div className="hero-features">
                <div className="feature">
                  <i className="fas fa-shield-alt"></i>
                  <span>Secure & Trusted</span>
                </div>
                <div className="feature">
                  <i className="fas fa-star"></i>
                  <span>Premium Experience</span>
                </div>
                <div className="feature">
                  <i className="fas fa-headset"></i>
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Login;