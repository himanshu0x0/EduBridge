# 🎓 EduBridge – Free Study Resources Platform

**SDG Capstone Project | Web Development**
**SDG Goal 4: Quality Education**

---

## 📌 Problem Statement

Millions of students worldwide — particularly in developing regions — lack access to quality educational materials. Many cannot afford textbooks, notes, or practice papers, which creates a severe gap in learning outcomes. The absence of a centralised, free, peer-shared resource platform means knowledge remains inaccessible to those who need it most.

**Who is affected:** Students from Grade 6 to Undergraduate level, especially in low-income households.

**Why it's serious:** Without quality study materials, students fall behind academically, reducing their chances of higher education and economic mobility.

**What if unsolved:** The global education gap widens, with millions locked out of opportunities due purely to lack of access to information.

---

## 🎯 Project Objective

EduBridge is a **free, web-based platform** that gives every student access to curated study materials. It allows community members to upload, browse, bookmark, and download educational resources — completely free of cost.

---

## 💡 Proposed Solution

EduBridge is a multi-page web application that:
- Provides a searchable library of free study resources
- Allows registered users to upload their own study materials
- Enables personalised dashboards to track activity and bookmarks
- Supports filtering by subject, grade, and resource type
- Works on all devices — desktop, tablet, and mobile

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔍 Smart Search & Filter | Search by keyword, filter by subject, grade, or resource type |
| 📚 Resource Library | 5,000+ free study materials across all subjects |
| ⬆️ Community Upload | Students and educators can upload notes and materials |
| 🔖 Bookmarks | Save favourite resources for quick access |
| 📊 Personal Dashboard | Track downloads, bookmarks, and activity |
| 👤 User Profiles | Manage profile, grade, preferences, and learning history |
| 📱 Responsive Design | Works on mobile, tablet, and desktop |
| 🔒 Secure Auth | Client-side login/register with localStorage session management |

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Layout** | CSS Flexbox, CSS Grid |
| **Fonts** | Google Fonts – Sora (display), Inter (body) |
| **Data** | JSON (resources.json) |
| **Storage** | LocalStorage (user sessions, bookmarks, activity) |
| **Icons** | Unicode Emoji |
| **Version Control** | Git / GitHub |

---

## 📁 Project Structure

```
EduBridge/
│
├── index.html          ← Landing page
├── login.html          ← Login page
├── register.html       ← Registration page
├── dashboard.html      ← User dashboard
├── resources.html      ← Resource library (browse/search/filter)
├── upload.html         ← Upload new resources
├── profile.html        ← User profile & settings
│
├── css/
│   ├── style.css       ← Global styles, tokens, landing page
│   ├── dashboard.css   ← Dashboard, sidebar, resource cards
│   └── auth.css        ← Login & register specific styles
│
├── js/
│   ├── app.js          ← Shared utilities (toast, bookmarks, sidebar)
│   ├── auth.js         ← Login & register logic
│   ├── dashboard.js    ← Dashboard data rendering
│   └── resources.js    ← Resource loading, search, filter, modal
│
├── assets/
│   ├── images/         ← Project images
│   └── icons/          ← Custom icons
│
├── data/
│   └── resources.json  ← Resource data (16 seed entries)
│
├── screenshots/        ← App screenshots for documentation
├── README.md           ← This file
└── documentation/
    └── Project_Report.pdf  ← Full project report
```

---

## 🚀 How to Run

### Option 1: Open directly
```bash
# Navigate to the project folder and open:
open index.html
```
> Note: For `resources.json` to load correctly, use a local server (see below).

### Option 2: Use VS Code Live Server
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. The app opens at `http://127.0.0.1:5500`

### Option 3: Python HTTP Server
```bash
cd EduBridge
python3 -m http.server 5500
# Open http://localhost:5500
```

---

## 🔐 Demo Credentials

| Email | Password |
|---|---|
| demo@edubridge.com | demo123 |

Or click **"Continue with Demo Account"** on the login page.

---

## 🌍 SDG Alignment

**Goal 4: Quality Education** — Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.

EduBridge directly contributes to:
- **Target 4.1** – Free and equitable quality education
- **Target 4.4** – Increase youth with relevant skills
- **Target 4.6** – Ensure literacy and numeracy for all youth

---

## 🔮 Future Scope

1. **Backend Integration** – Node.js/Express API with MongoDB for real data persistence
2. **File Storage** – AWS S3 or Firebase Storage for actual file uploads
3. **AI Recommendations** – Machine learning to recommend resources by learning patterns
4. **Video Lectures** – Embedded video player with progress tracking
5. **Discussion Forum** – Peer-to-peer Q&A and study groups
6. **Mobile App** – React Native mobile application
7. **Offline Support** – PWA with service workers for offline access
8. **Multilingual** – Support for Hindi, Tamil, Bengali, and other regional languages
9. **Certification** – Issue certificates for course completion
10. **Gamification** – Badges, leaderboards, and learning streaks

---

## 👤 Author

**Capstone Project – Web Development Program**
Lenovo | Bharat Cares
SDG_EduBridge_YourName.pdf

---

## 📄 License

This project is created for educational purposes as part of an SDG Capstone assignment.# EduBridge
