import React, { useState } from 'react';
import GameArena from './components/Game/GameArena';
import BackgroundParticles from './components/Effects/BackgroundParticles';
import UserInfoForm from './components/common/UserInfoForm';

/**
 * Simplified Navigation Flow:
 * 1. UserInfoForm - collect name & email.
 * 2. GameArena - starts in 'idle' state (Start Screen).
 */
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleUserSubmit = (userInfo) => {
    setCurrentUser(userInfo);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <>
      <BackgroundParticles />
      {!currentUser ? (
        <UserInfoForm onSubmit={handleUserSubmit} />
      ) : (
        <GameArena
          email={currentUser.email}
          name={currentUser.name}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}
