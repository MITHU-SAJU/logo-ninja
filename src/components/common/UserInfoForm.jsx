import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../common/UserInfoForm.css';

export default function UserInfoForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert('Please fill in both fields.');
      return;
    }

    onSubmit({ name, email });
  };

  return (
    <div className="user-info-container">
      {/* FORM */}
      <motion.form
        className="user-info-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.6,
          type: 'spring',
          stiffness: 100,
        }}
      >
        <h1>LOGO NINJA ⚔️</h1>
        <h2>Enter Details To Continue</h2>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </label>

        <button type="submit">Let's Play</button>
      </motion.form>
    </div>
  );
}