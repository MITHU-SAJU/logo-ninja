const USERS_KEY = 'logoninja_users';
const SESSION_KEY = 'logoninja_session';
const HIGHSCORE_KEY = 'logoninja_highscore';

// ---- Auth helpers ----
export function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

export function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// ---- High score helpers ----
export function getHighScore(email) {
  try {
    const scores = JSON.parse(localStorage.getItem(HIGHSCORE_KEY)) || {};
    return scores[email] || 0;
  } catch {
    return 0;
  }
}

export function setHighScore(email, score) {
  try {
    const scores = JSON.parse(localStorage.getItem(HIGHSCORE_KEY)) || {};
    if (score > (scores[email] || 0)) {
      scores[email] = score;
      localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(scores));
      return true; // new high score
    }
    return false;
  } catch {
    return false;
  }
}

// ---- Leaderboard helpers ----
export function getLeaderboard() {
  try {
    const scores = JSON.parse(localStorage.getItem(HIGHSCORE_KEY)) || {};
    return Object.entries(scores)
      .map(([email, score]) => ({ email, score }))
      .sort((a, b) => b.score - a.score);
  } catch {
    return [];
  }
}
