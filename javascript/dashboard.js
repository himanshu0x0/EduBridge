/* =============================================
   EduBridge – dashboard.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser();

  // --- Welcome ---
  if (user) {
    document.getElementById('userName').textContent = user.name.split(' ')[0];
    document.getElementById('welcomeTitle').innerHTML =
      `Welcome back, <span id="userName">${user.name.split(' ')[0]}</span>!`;
  }

  // --- Stats ---
  const bookmarks = getBookmarks();
  const activity  = JSON.parse(localStorage.getItem('activity') || '[]');
  const downloads = activity.filter(a => a.action === 'download').length;

  document.getElementById('downloadCount').textContent = user?.downloads ?? downloads;
  document.getElementById('bookmarkCount').textContent = bookmarks.length;
  document.getElementById('uploadCount').textContent   = user?.uploads ?? 0;

  // Streak (simple: increment if hasn't visited today)
  const today = new Date().toDateString();
  const lastVisit = localStorage.getItem('lastVisit');
  let streak = parseInt(localStorage.getItem('streak') || '1');
  if (lastVisit !== today) {
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    if (lastVisit === yesterday.toDateString()) streak++;
    else if (lastVisit !== today) streak = 1;
    localStorage.setItem('lastVisit', today);
    localStorage.setItem('streak', streak);
  }
  document.getElementById('streakCount').textContent = streak;

  // --- Recent Activity ---
  renderActivity(activity);

  // --- Bookmarks ---
  renderBookmarks(bookmarks);

  // --- Recommended ---
  renderRecommended();
});

function renderActivity(activity) {
  const container = document.getElementById('recentActivity');
  if (!container) return;
  if (!activity.length) return; // keep empty state
  const icons = { download: '📥', bookmark: '🔖', upload: '⬆️', view: '👁' };
  container.innerHTML = activity.slice(0, 6).map(a => `
    <div class="activity-item">
      <span class="activity-icon">${icons[a.action] || '📄'}</span>
      <div class="activity-text">
        <strong>${a.title}</strong>
        <small>${a.action.charAt(0).toUpperCase() + a.action.slice(1)} · ${a.time}</small>
      </div>
    </div>
  `).join('');
}

function renderBookmarks(bookmarks) {
  const container = document.getElementById('bookmarksList');
  if (!container) return;
  if (!bookmarks.length) return; // keep empty state
  container.innerHTML = bookmarks.slice(0, 6).map(b => `
    <div class="bookmark-item">
      <span>${typeIcon(b.type)}</span>
      <div>
        <div class="bm-title">${b.title}</div>
        <div class="bm-meta">${b.subject} · ${b.type}</div>
      </div>
      <span class="bookmark-remove" onclick="removeBookmark(${b.id})">✕</span>
    </div>
  `).join('');
}

function renderRecommended() {
  const container = document.getElementById('recommendedGrid');
  if (!container) return;
  const allResources = getAllResources();
  const prefs = JSON.parse(localStorage.getItem('preferences') || '[]');
  let pool = prefs.length ? allResources.filter(r => prefs.includes(r.subject)) : allResources;
  if (!pool.length) pool = allResources;
  const sample = pool.sort(() => Math.random() - 0.5).slice(0, 6);
  container.innerHTML = sample.map(r => `
    <div class="rec-card" onclick="window.location.href='resources.html'">
      <span class="rec-card-type">${r.type}</span>
      <h4>${r.title}</h4>
      <p>${r.subject} · ${r.grade}</p>
    </div>
  `).join('');
}

function clearBookmarks() {
  if (confirm('Clear all bookmarks?')) {
    localStorage.setItem('bookmarks', '[]');
    document.getElementById('bookmarksList').innerHTML = `
      <div class="empty-state"><span>🔖</span><p>No bookmarks yet.</p></div>`;
    document.getElementById('bookmarkCount').textContent = '0';
  }
}

function removeBookmark(id) {
  const bm = getBookmarks().filter(b => b.id !== id);
  localStorage.setItem('bookmarks', JSON.stringify(bm));
  renderBookmarks(bm);
  document.getElementById('bookmarkCount').textContent = bm.length;
}

function typeIcon(type) {
  const icons = { PDF: '📕', Video: '🎬', Notes: '📝', Practice: '📋', Presentation: '📙' };
  return icons[type] || '📄';
}

function getAllResources() {
  return window._resources || [];
}

window.clearBookmarks = clearBookmarks;
window.removeBookmark = removeBookmark;