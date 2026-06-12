/* =============================================
   EduBridge – resources.js
   Resource browsing, search, filter, bookmarks
   ============================================= */

let allResources = [];
let currentView = 'grid';

// --- LOAD RESOURCES ---
async function loadResources() {
  try {
    const resp = await fetch('data/resources.json');
    const data = await resp.json();
    allResources = data;
  } catch {
    // Use inline fallback if fetch fails (e.g. opened as file://)
    allResources = FALLBACK_RESOURCES;
  }
  // Merge user uploads
  const uploaded = JSON.parse(localStorage.getItem('uploadedResources') || '[]');
  allResources = [...allResources, ...uploaded];

  // Expose globally for dashboard
  window._resources = allResources;

  renderResources(allResources);
}

// --- RENDER RESOURCES ---
function renderResources(resources) {
  const grid  = document.getElementById('resourcesGrid');
  const empty = document.getElementById('emptySearch');
  const count = document.getElementById('resultsCount');
  if (!grid) return;

  count.textContent = `Showing ${resources.length} resource${resources.length !== 1 ? 's' : ''}`;

  if (!resources.length) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = resources.map(r => {
    const bookmarked = isBookmarked(r.id);
    const listClass  = currentView === 'list' ? 'list-view' : '';
    return `
    <div class="resource-card ${listClass}" onclick="openModal(${r.id})">
      <div class="resource-icon">${typeIcon(r.type)}</div>
      <div class="resource-meta">
        <div class="resource-title">${r.title}</div>
        <div class="resource-info">
          <span class="tag subject">${r.subject}</span>
          <span class="tag type">${r.type}</span>
          <span class="tag grade">${r.grade}</span>
        </div>
      </div>
      <div class="resource-footer">
        <div class="resource-stats">
          <span>📥 ${r.downloads ?? 0}</span>
          <span>🔖 ${r.bookmarks ?? 0}</span>
        </div>
        <div class="resource-actions" onclick="event.stopPropagation()">
          <button class="icon-btn ${bookmarked ? 'bookmarked' : ''}"
                  id="bm-${r.id}"
                  title="Bookmark"
                  onclick="handleBookmark(${r.id})">
            ${bookmarked ? '🔖' : '🏳'}
          </button>
          <button class="icon-btn" title="Download" onclick="handleDownload(${r.id})">📥</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// --- FILTER ---
function filterResources() {
  const query   = document.getElementById('searchInput').value.toLowerCase().trim();
  const subject = document.getElementById('subjectFilter').value;
  const type    = document.getElementById('typeFilter').value;
  const grade   = document.getElementById('gradeFilter').value;

  const filtered = allResources.filter(r => {
    const matchQ = !query || r.title.toLowerCase().includes(query) ||
                   r.subject.toLowerCase().includes(query) ||
                   (r.description || '').toLowerCase().includes(query) ||
                   (r.tags || '').toLowerCase().includes(query);
    const matchS = !subject || r.subject === subject;
    const matchT = !type    || r.type === type;
    const matchG = !grade   || r.grade === grade;
    return matchQ && matchS && matchT && matchG;
  });
  renderResources(filtered);
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('subjectFilter').value = '';
  document.getElementById('typeFilter').value = '';
  document.getElementById('gradeFilter').value = '';
  renderResources(allResources);
}

// --- VIEW TOGGLE ---
function setView(view) {
  currentView = view;
  document.getElementById('gridViewBtn').classList.toggle('active', view === 'grid');
  document.getElementById('listViewBtn').classList.toggle('active', view === 'list');
  const grid = document.getElementById('resourcesGrid');
  if (grid) grid.className = view === 'list' ? 'resources-grid list-view' : 'resources-grid';

  // Re-render cards with correct class
  const current = document.querySelectorAll('.resource-card');
  current.forEach(c => {
    if (view === 'list') c.classList.add('list-view');
    else c.classList.remove('list-view');
  });
}

// --- BOOKMARK ---
function handleBookmark(id) {
  const resource = allResources.find(r => r.id === id);
  if (!resource) return;
  const nowBookmarked = toggleBookmark(resource);
  const btn = document.getElementById(`bm-${id}`);
  if (btn) {
    btn.textContent = nowBookmarked ? '🔖' : '🏳';
    btn.classList.toggle('bookmarked', nowBookmarked);
  }
  logActivity('bookmark', resource.title);
}

// --- DOWNLOAD ---
function handleDownload(id) {
  const resource = allResources.find(r => r.id === id);
  if (!resource) return;
  resource.downloads = (resource.downloads || 0) + 1;

  const user = getCurrentUser();
  if (user) {
    user.downloads = (user.downloads || 0) + 1;
    localStorage.setItem('currentUser', JSON.stringify(user));
  }
  logActivity('download', resource.title);
  showToast(`📥 "${resource.title}" downloaded!`, 'success');
  renderResources(getCurrentFilteredResources());
}

function getCurrentFilteredResources() {
  const query   = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const subject = document.getElementById('subjectFilter')?.value || '';
  const type    = document.getElementById('typeFilter')?.value || '';
  const grade   = document.getElementById('gradeFilter')?.value || '';
  return allResources.filter(r => {
    const matchQ = !query || r.title.toLowerCase().includes(query);
    const matchS = !subject || r.subject === subject;
    const matchT = !type    || r.type === type;
    const matchG = !grade   || r.grade === grade;
    return matchQ && matchS && matchT && matchG;
  });
}

// --- MODAL ---
function openModal(id) {
  const resource = allResources.find(r => r.id === id);
  if (!resource) return;
  logActivity('view', resource.title);

  document.getElementById('modalContent').innerHTML = `
    <div style="text-align:center; margin-bottom:20px;">
      <div style="font-size:3rem; margin-bottom:12px;">${typeIcon(resource.type)}</div>
      <h2 style="font-size:1.3rem; margin-bottom:8px;">${resource.title}</h2>
      <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-bottom:14px;">
        <span class="tag subject">${resource.subject}</span>
        <span class="tag type">${resource.type}</span>
        <span class="tag grade">${resource.grade}</span>
      </div>
    </div>
    ${resource.description ? `<p style="color:var(--text-mid); font-size:0.9rem; margin-bottom:20px; line-height:1.6;">${resource.description}</p>` : ''}
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px;">
      <div style="background:var(--bg); border-radius:8px; padding:12px; text-align:center;">
        <div style="font-size:1.4rem; font-weight:800; color:var(--brand-purple);">${resource.downloads ?? 0}</div>
        <div style="font-size:0.78rem; color:var(--text-light);">Downloads</div>
      </div>
      <div style="background:var(--bg); border-radius:8px; padding:12px; text-align:center;">
        <div style="font-size:1.4rem; font-weight:800; color:var(--brand-purple);">${resource.bookmarks ?? 0}</div>
        <div style="font-size:0.78rem; color:var(--text-light);">Bookmarks</div>
      </div>
    </div>
    ${resource.uploadedBy ? `<p style="font-size:0.82rem; color:var(--text-light); margin-bottom:16px;">Uploaded by: ${resource.uploadedBy} · ${resource.uploadDate || ''}</p>` : ''}
    <div style="display:flex; gap:10px;">
      <button class="btn-primary btn-full" onclick="handleDownload(${resource.id}); closeModal()">📥 Download</button>
      <button class="btn-outline" onclick="handleBookmark(${resource.id})" style="white-space:nowrap;">
        ${isBookmarked(resource.id) ? '🔖 Saved' : '🏳 Save'}
      </button>
    </div>
  `;
  document.getElementById('resourceModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('resourceModal').style.display = 'none';
}

// Close on overlay click
document.getElementById('resourceModal')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('resourceModal')) closeModal();
});

// --- TYPE ICON HELPER ---
function typeIcon(type) {
  const icons = { PDF: '📕', Video: '🎬', Notes: '📝', Practice: '📋', Presentation: '📙' };
  return icons[type] || '📄';
}

// --- FALLBACK DATA (if JSON fetch fails) ---
const FALLBACK_RESOURCES = [
  { id: 1, title: 'Class 10 Mathematics – Complete Chapter Notes', subject: 'Mathematics', type: 'Notes', grade: '9-10', downloads: 340, bookmarks: 88, description: 'Comprehensive chapter-by-chapter notes covering all Class 10 Math topics including Algebra, Geometry, Trigonometry, and Statistics.', tags: 'algebra geometry trigonometry class 10' },
  { id: 2, title: 'NCERT Science Class 9 – Full Study Guide', subject: 'Science', type: 'PDF', grade: '9-10', downloads: 510, bookmarks: 142, description: 'Full NCERT-aligned study guide for Class 9 Science covering Physics, Chemistry, and Biology.', tags: 'ncert science class 9' },
  { id: 3, title: 'Introduction to Python Programming', subject: 'Programming', type: 'PDF', grade: '11-12', downloads: 920, bookmarks: 260, description: 'Beginner-friendly introduction to Python covering variables, loops, functions, and file handling.', tags: 'python programming beginner' },
  { id: 4, title: 'English Grammar – Parts of Speech & Tenses', subject: 'English', type: 'Notes', grade: '6-8', downloads: 280, bookmarks: 65, description: 'Detailed notes on English grammar including nouns, verbs, adjectives, adverbs, and all tenses.', tags: 'grammar tenses english' },
  { id: 5, title: 'World History – Ancient Civilizations', subject: 'History', type: 'PDF', grade: '9-10', downloads: 190, bookmarks: 44, description: 'Study material on ancient civilizations including Egypt, Greece, Rome, and the Indus Valley.', tags: 'history ancient civilizations' },
  { id: 6, title: 'Class 12 Physics – Electrostatics & Magnetism', subject: 'Physics', type: 'Notes', grade: '11-12', downloads: 455, bookmarks: 110, description: 'Detailed notes on Electrostatics, Current Electricity, and Magnetic Effects for Class 12.', tags: 'physics electrostatics class 12' },
  { id: 7, title: 'Organic Chemistry – Reactions & Mechanisms', subject: 'Chemistry', type: 'PDF', grade: '11-12', downloads: 370, bookmarks: 98, description: 'Comprehensive overview of organic reactions including addition, substitution, and elimination.', tags: 'organic chemistry reactions' },
  { id: 8, title: 'Human Body Systems – Biology Class 9', subject: 'Biology', type: 'Notes', grade: '9-10', downloads: 240, bookmarks: 58, description: 'Notes on all major human body systems: digestive, circulatory, nervous, and respiratory.', tags: 'biology human body systems' },
  { id: 9, title: 'Data Structures & Algorithms – CS Guide', subject: 'Programming', type: 'PDF', grade: 'UG', downloads: 680, bookmarks: 195, description: 'Complete guide to DSA covering arrays, linked lists, trees, graphs, sorting, and searching algorithms.', tags: 'dsa data structures algorithms' },
  { id: 10, title: 'Class 8 Geography – Natural Resources', subject: 'Geography', type: 'Notes', grade: '6-8', downloads: 165, bookmarks: 38, description: 'Study material on natural resources including land, water, forests, and minerals.', tags: 'geography natural resources class 8' },
  { id: 11, title: 'Quadratic Equations – Practice Paper Set 1', subject: 'Mathematics', type: 'Practice', grade: '9-10', downloads: 420, bookmarks: 102, description: 'Practice paper with 50 questions on quadratic equations with solutions and answer key.', tags: 'quadratic equations practice math' },
  { id: 12, title: 'JavaScript for Beginners – Video Series Guide', subject: 'Programming', type: 'Video', grade: 'UG', downloads: 750, bookmarks: 230, description: 'Companion guide for JavaScript beginners covering DOM, events, fetch API, and ES6 features.', tags: 'javascript web development beginner' },
];

// --- INIT ---
window.addEventListener('DOMContentLoaded', loadResources);
window.filterResources = filterResources;
window.clearFilters    = clearFilters;
window.setView         = setView;
window.openModal       = openModal;
window.closeModal      = closeModal;
window.handleBookmark  = handleBookmark;
window.handleDownload  = handleDownload;