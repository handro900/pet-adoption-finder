import { USE_FIREBASE } from './firebase.js';

const form = document.getElementById('loginForm');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (!USE_FIREBASE) {
    // Mock login
    localStorage.setItem('loggedIn', 'true');
    alert('Logged in (mock). Enable Firebase Auth for real login.');
    window.location.href = 'admin.html';
  } else {
    /*
    import { auth, signInWithEmailAndPassword } from './firebase.js';
    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = 'admin.html';
    } catch (err) {
      alert('Login failed: ' + err.message);
    }
    */
  }
});
