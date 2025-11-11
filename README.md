# Pet Adoption Finder (Responsive Website, Desktop & Mobile)
This is a complete, responsive website for the Pet Adoption Finder project. It includes:
- Home (search/filter)
- Pet listing & details (modal)
- Auth (mock login + Firebase-ready)
- Admin (add pets, mark adopted)
- Mobile-first Bootstrap 5 styles

Database options:
1) **Firebase Firestore (recommended)** — just paste your config in `assets/js/firebase.js`.
2) **Local mock mode** — uses `assets/data/mock-pets.json` and browser LocalStorage. Works offline without a backend.

## Quick Start (No Database - Mock Mode)
1. Unzip the folder.
2. Open the project in VS Code (optional).
3. Start a local server:
   - If you have Python 3: `python -m http.server 5500`
   - or install Node http-server: `npm i -g http-server && http-server -p 5500`
4. Visit: `http://localhost:5500/index.html`

## Switch to Firebase (Real Database)
1. Create a Firebase project (Console > Build > Firestore Database).
2. Enable **Authentication** (Email/Password) if you want real auth.
3. Copy your web app config from *Project Settings > General > Your apps*.
4. Paste it into `assets/js/firebase.js` where indicated.
5. In `assets/js/pets.js` set `USE_FIREBASE = true`.
6. Reload `http://localhost:5500/index.html`.

## Pages
- `index.html` — Home + catalog
- `admin.html` — Admin dashboard (add/update pets)
- `login.html` — Sign in/out (mock + Firebase-ready)

## Mobile & Desktop
- Uses Bootstrap grid, cards, offcanvas filters, and modals.
- Tested visually for common mobile widths (iPhone X, Galaxy A51).

## GitHub
1. `git init`
2. `git add .`
3. `git commit -m "Initial commit: Pet Adoption Finder website"`
4. Create a repo on GitHub and follow push instructions.

## Notes
- This is a **front-end** only implementation with optional Firebase integration.
- If your assignment *requires Angular specifically*, use this site as a design reference and I (ChatGPT) can provide an Angular scaffold that mirrors this UI.
