import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlowButton from '../common/GlowButton';
import LOGOS from '../../utils/logos';
import './AuthScreen.css';

export default function AuthScreen({ onLogin, onSignup }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    const result = isLogin ? onLogin(email, password) : onSignup(email, password);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="auth-screen">
      {/* Floating logos background */}
      <div className="auth-floating-logos">
        {LOGOS.map((logo, i) => (
          <img
            key={logo.id}
            src={logo.url}
            alt=""
            className="auth-floating-logo"
            style={{
              left: `${(i * 10 + 5) % 90}%`,
              top: `${(i * 13 + 8) % 85}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${3 + (i % 3)}s`,
              width: `${40 + (i % 3) * 15}px`,
              height: `${40 + (i % 3) * 15}px`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="auth-logo-area">
          <div className="auth-logo-icon">🎯</div>
          <h1 className="auth-title">LOGO NINJA</h1>
          <p className="auth-subtitle">
            {isLogin ? 'Welcome back, warrior' : 'Join the arena'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={isLogin ? 'login' : 'signup'}
            className="auth-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="auth-input-group">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                className="auth-input"
                type="email"
                placeholder="ninja@arena.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                className="auth-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
              />
            </div>

            {error && (
              <motion.div
                className="auth-error"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}

            <GlowButton
              variant="success"
              large
              type="submit"
              style={{ width: '100%', marginTop: 8 }}
            >
              {isLogin ? '⚡ ENTER ARENA' : '🚀 CREATE ACCOUNT'}
            </GlowButton>
          </motion.form>
        </AnimatePresence>

        <div className="auth-toggle">
          {isLogin ? "Don't have an account? " : 'Already a ninja? '}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
          >
            {isLogin ? 'SIGN UP' : 'LOG IN'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
