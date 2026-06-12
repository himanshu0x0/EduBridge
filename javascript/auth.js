/* =============================================
   EduBridge – auth.js
   Handles Login & Registration
   ============================================= */

// --- PASSWORD TOGGLE ---
document.addEventListener('DOMContentLoaded', () => {
  const togglePass = document.getElementById('togglePass');
  const passField  = document.getElementById('password');
  if (togglePass && passField) {
    togglePass.addEventListener('click', () => {
      passField.type = passField.type === 'password' ? 'text' : 'password';
      togglePass.textContent = passField.type === 'password' ? '👁' : '🙈';
    });
  }

  const toggleRegPass = document.getElementById('toggleRegPass');
  const regPassField  = document.getElementById('regPassword');
  if (toggleRegPass && regPassField) {
    toggleRegPass.addEventListener('click', () => {
      regPassField.type = regPassField.type === 'password' ? 'text' : 'password';
      toggleRegPass.textContent = regPassField.type === 'password' ? '👁' : '🙈';
    });
    regPassField.addEventListener('input', updatePasswordStrength);
  }

  // Seed demo users if not present
  if (!localStorage.getItem('users')) {
    const seed = [
      { id: 1, name: 'Demo Student', email: 'demo@edubridge.com', password: 'demo123', grade: 'Grade 10', joinDate: 'January 2025', downloads: 5, uploads: 2, bookmarks: 3 }
    ];
    localStorage.setItem('users', JSON.stringify(seed));
  }
});

// --- PASSWORD STRENGTH ---
function updatePasswordStrength() {
  const val = document.getElementById('regPassword').value;
  const bar  = document.getElementById('passStrength');
  const fill = document.getElementById('strengthFill');
  const lbl  = document.getElementById('strengthLabel');
  if (!bar) return;
  bar.style.display = val.length ? 'block' : 'none';
  let score = 0;
  if (val.length >= 6) score++;
  if (val.length >= 10) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  const levels = [
    { pct: '20%', color: '#E5303A', label: 'Very weak' },
    { pct: '40%', color: '#FF8C00', label: 'Weak' },
    { pct: '60%', color: '#F5C518', label: 'Fair' },
    { pct: '80%', color: '#12B76A', label: 'Strong' },
    { pct: '100%', color: '#0DBDAB', label: 'Very strong' },
  ];
  const lvl = levels[Math.min(score - 1, 4)] || levels[0];
  fill.style.width = lvl.pct;
  fill.style.background = lvl.color;
  lbl.textContent = lvl.label;
  lbl.style.color = lvl.color;
}

// --- VALIDATION HELPERS ---
function clearErrors(ids) { ids.forEach(id => { const el = document.getElementById(id); if (el) el.textContent = ''; }); }
function setError(id, msg) { const el = document.getElementById(id); if (el) el.textContent = msg; }
function showAlert(id, msg) { const el = document.getElementById(id); if (el) { el.textContent = msg; el.style.display = 'block'; } }
function hideAlert(id) { const el = document.getElementById(id); if (el) el.style.display = 'none'; }

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// --- LOGIN ---
function handleLogin() {
  hideAlert('loginError');
  clearErrors(['emailError', 'passwordError']);

  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  let valid = true;

  if (!email) { setError('emailError', 'Email is required'); valid = false; }
  else if (!isValidEmail(email)) { setError('emailError', 'Enter a valid email address'); valid = false; }
  if (!password) { setError('passwordError', 'Password is required'); valid = false; }
  if (!valid) return;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user  = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

  if (!user) {
    showAlert('loginError', '❌ Invalid email or password. Try demo@edubridge.com / demo123');
    return;
  }

  // Store session
  localStorage.setItem('currentUser', JSON.stringify(user));
  showAlert('loginSuccess', `✅ Welcome back, ${user.name}! Redirecting…`);

  const btn = document.getElementById('loginBtn');
  if (btn) { btn.textContent = 'Logging in…'; btn.disabled = true; }

  setTimeout(() => window.location.href = 'dashboard.html', 1200);
}

// --- DEMO LOGIN ---
function handleDemoLogin() {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const demo  = users.find(u => u.email === 'demo@edubridge.com');
  if (demo) {
    localStorage.setItem('currentUser', JSON.stringify(demo));
    window.location.href = 'dashboard.html';
  }
}

// --- REGISTER ---
function handleRegister() {
  hideAlert('registerError');
  clearErrors(['firstNameError','lastNameError','regEmailError','gradeError','regPasswordError','confirmPasswordError','termsError']);

  const firstName  = document.getElementById('firstName').value.trim();
  const lastName   = document.getElementById('lastName').value.trim();
  const email      = document.getElementById('regEmail').value.trim();
  const grade      = document.getElementById('grade').value;
  const password   = document.getElementById('regPassword').value;
  const confirm    = document.getElementById('confirmPassword').value;
  const agreed     = document.getElementById('agreeTerms').checked;
  let valid = true;

  if (!firstName) { setError('firstNameError', 'First name is required'); valid = false; }
  if (!lastName)  { setError('lastNameError', 'Last name is required'); valid = false; }
  if (!email)             { setError('regEmailError', 'Email is required'); valid = false; }
  else if (!isValidEmail(email)) { setError('regEmailError', 'Enter a valid email'); valid = false; }
  if (!grade)     { setError('gradeError', 'Please select your grade'); valid = false; }
  if (!password)  { setError('regPasswordError', 'Password is required'); valid = false; }
  else if (password.length < 6) { setError('regPasswordError', 'Password must be at least 6 characters'); valid = false; }
  if (password !== confirm) { setError('confirmPasswordError', 'Passwords do not match'); valid = false; }
  if (!agreed) { setError('termsError', 'You must agree to the Terms of Service'); valid = false; }
  if (!valid) return;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    showAlert('registerError', '❌ An account with this email already exists. Try logging in.');
    return;
  }

  const gradeLabel = document.getElementById('grade').options[document.getElementById('grade').selectedIndex].text;
  const newUser = {
    id: Date.now(),
    name: `${firstName} ${lastName}`,
    email, password,
    grade: gradeLabel,
    joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' }),
    downloads: 0, uploads: 0
  };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('currentUser', JSON.stringify(newUser));

  showAlert('registerSuccess', `✅ Account created! Welcome, ${firstName}! Redirecting to dashboard…`);
  setTimeout(() => window.location.href = 'dashboard.html', 1500);
}

// Allow Enter key on login form
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    if (document.getElementById('loginBtn')) handleLogin();
  }
});

// Expose for HTML onclick
window.handleLogin = handleLogin;
window.handleDemoLogin = handleDemoLogin;
window.handleRegister = handleRegister;