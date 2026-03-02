Login Form (Register Demo)

A minimal client-side form demo that saves input to session storage and restores it on reload.

Features
- Simple register/login-style form with name, email, gender, skills, and message
- Saves form data to `sessionStorage` on submit and restores it on page load

Usage
- Open [index.html](index.html) in a browser (or use Live Server).
- Fill the fields and click `Submit`; the data is stored in session storage.

Files
- index.html — form markup
- script.js — handles saving/restoring form data
- style.css — form styling

Notes
- Data is stored only in the browser's `sessionStorage` (cleared when the tab/window closes).
- Customize validation or persistence by editing `script.js`.
