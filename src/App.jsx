import useAuth from './hooks/useAuth';
import AuthScreen from './components/Auth/AuthScreen';
import GameArena from './components/Game/GameArena';
import BackgroundParticles from './components/Effects/BackgroundParticles';
import './App.css';

export default function App() {
  const { user, isLoggedIn, login, signup, logout } = useAuth();

  return (
    <>
      <BackgroundParticles />
      {isLoggedIn ? (
        <GameArena email={user.email} onLogout={logout} />
      ) : (
        <AuthScreen onLogin={login} onSignup={signup} />
      )}
    </>
  );
}
