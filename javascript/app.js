/* =============================================
   EduBridge – app.js (Shared Utilities)
   ============================================= */

// --- HAMBURGER NAV (landing page) ---
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// --- SIDEBAR TOGGLE (dashboard pages) ---
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarClose  = document.getElementById('sidebarClose');
const sidebar       = document.getElementById('sidebar');

if (sidebarToggle && sidebar) {
  sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}
if (sidebarClose && sidebar) {
  sidebarClose.addEventListener('click', () => sidebar.classList.remove('open'));
}
// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
  if (sidebar && sidebar.classList.contains('open')) {
    if (!sidebar.contains(e.target) && e.target !== sidebarToggle) {
      sidebar.classList.remove('open');
    }
  }
});

// --- AUTH HELPERS ---
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function handleLogout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

// --- SET USER AVATAR IN TOPBAR ---
function setTopbarUser() {
  const user = getCurrentUser();
  const avatarEl = document.getElementById('userAvatar');
  if (avatarEl && user && user.name) {
    avatarEl.textContent = user.name.charAt(0).toUpperCase();
  }
  const greetEl = document.getElementById('greetingText');
  if (greetEl && user) {
    const hour = new Date().getHours();
    const part = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
    greetEl.textContent = `Good ${part}, ${user.name.split(' ')[0]} 👋`;
  }
}
setTopbarUser();

// --- TOAST NOTIFICATIONS ---
function showToast(msg, type = 'success') {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9999;
    background:${type === 'success' ? '#12B76A' : type === 'error' ? '#E5303A' : '#5C35D9'};
    color:#fff; padding:12px 20px; border-radius:10px;
    font-size:0.9rem; font-weight:600; font-family:'Inter',sans-serif;
    box-shadow:0 4px 20px rgba(0,0,0,0.15);
    animation: slideUp 0.3s ease;
  `;
  document.head.insertAdjacentHTML('beforeend', `
    <style>@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}</style>
  `);
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// --- BOOKMARKS ---
function getBookmarks() {
  return JSON.parse(localStorage.getItem('bookmarks') || '[]');
}
function saveBookmarks(bm) {
  localStorage.setItem('bookmarks', JSON.stringify(bm));
}
function toggleBookmark(resource) {
  const bm = getBookmarks();
  const idx = bm.findIndex(b => b.id === resource.id);
  if (idx > -1) {
    bm.splice(idx, 1);
    showToast('Bookmark removed', 'info');
  } else {
    bm.push(resource);
    showToast('📌 Bookmarked!', 'success');
  }
  saveBookmarks(bm);
  return idx === -1; // returns true if now bookmarked
}
function isBookmarked(id) {
  return getBookmarks().some(b => b.id === id);
}

// --- ACTIVITY LOG ---
function logActivity(action, title) {
  const activity = JSON.parse(localStorage.getItem('activity') || '[]');
  activity.unshift({ action, title, time: new Date().toLocaleString() });
  if (activity.length > 20) activity.pop();
  localStorage.setItem('activity', JSON.stringify(activity));
}

// Expose globally
window.getCurrentUser = getCurrentUser;
window.handleLogout = handleLogout;
window.showToast = showToast;
window.toggleBookmark = toggleBookmark;
window.isBookmarked = isBookmarked;
window.logActivity = logActivity;
window.getBookmarks = getBookmarks;