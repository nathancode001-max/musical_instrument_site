import React, { useState, useEffect } from 'react';
import styles from './LoginModal.module.css';
import { Link } from 'react-router-dom';
import loginImage from '../../assets/login_illustration.png';
import { useAuth } from '../../context/AuthContext';

const LoginModal = ({ isOpen, onClose, message }) => {
  const { login, signup } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Reset form when modal opens/closes or toggles mode
  useEffect(() => {
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    setError(null);
    setSuccess(null);
  }, [isOpen, isSignUp]);

  if (!isOpen) return null;

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const { name, email, password, confirmPassword } = formData;

    // Validation
    if (isSignUp && !name.trim()) {
      setError("Name is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    if (isSignUp && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (isSignUp) {
      const result = signup(name, email, password);
      if (result.success) {
        setSuccess("Account created successfully! Welcome aboard.");
        // setTimeout(() => onClose(), 2000); // Handled by Context now
      } else {
        setError(result.message);
      }
    } else {
      const result = login(email, password);
      if (result.success) {
        setSuccess("Welcome back! Signing you in...");
        // setTimeout(() => onClose(), 2000); // Handled by Context now
      } else {
        setError(result.message);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleGoogleLogin = () => {
    console.log('Google login initiated');
    onClose();
  };

  return (
    <div className={`${styles.modalOverlay} ${isOpen ? styles.active : ''}`} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className={styles.imageSection}>
          <img src={loginImage} alt="Premium Musical Instruments" className={styles.loginImage} />
        </div>

        <div className={styles.formSection}>
          <div className={styles.loginBox}>
            {message && (
              <div className={styles.infoBanner}>
                <i className="bi bi-info-circle-fill"></i>
                <span>{message}</span>
              </div>
            )}
            <div className={styles.header}>
              <h1 className={styles.title}>{isSignUp ? 'Create Account' : 'Sign In'}</h1>
              <p className={styles.subtitle}>
                {isSignUp ? 'Join the SoundStock community today.' : 'Welcome back to SoundStock.'}
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit}>
              {isSignUp && (
                <div className={styles.formGroup}>
                  <label htmlFor="modal-name" className={styles.label}>Full Name</label>
                  <input 
                    type="text" 
                    id="modal-name" 
                    name="name"
                    className={styles.input} 
                    placeholder="Nathaniel"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              )}

              <div className={styles.formGroup}>
                <label htmlFor="modal-email" className={styles.label}>Email Address</label>
                <input 
                  type="email" 
                  id="modal-email" 
                  name="email"
                  className={styles.input} 
                  placeholder="nathan@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="modal-password" className={styles.label}>Password</label>
                <input 
                  type="password" 
                  id="modal-password" 
                  name="password"
                  className={styles.input} 
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              {isSignUp && (
                <div className={styles.formGroup}>
                  <label htmlFor="modal-confirm" className={styles.label}>Confirm Password</label>
                  <input 
                    type="password" 
                    id="modal-confirm" 
                    name="confirmPassword"
                    className={styles.input} 
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              )}

              {!isSignUp && (
                <div className={styles.options}>
                  {/* <label className={styles.rememberMe}>
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <Link to="/forgot-password" className={styles.forgotPassword} onClick={onClose}>Forgot password?</Link> */}
                </div>
              )}

              {error && (
                <div className={styles.errorAlert}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {error}
                </div>
              )}              

              {success && (
                <div className={styles.successAlert}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  {success}
                </div>
              )}

              <button type="submit" className={styles.loginBtn}>
                {isSignUp ? 'Sign up' : 'Sign in'}
              </button>
              
              <div className={styles.divider}>or</div>


            </form>

            <p className={styles.footer}>
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
              <button 
                onClick={() => setIsSignUp(!isSignUp)} 
                className={styles.signUpBtn}
              >
                {isSignUp ? 'Sign in' : 'Sign up'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
