# SecureAuth — Login Authentication System

A client-side authentication system with registration, login validation, hashed passwords, and a protected dashboard.

## Screenshots

### Login
![Login page](screenshots/login.png)

### Register
![Register page](screenshots/register.png)

### Dashboard
![Dashboard page](screenshots/dashboard.png)

## Approach

**Front-end only** — HTML / CSS / JavaScript with `localStorage`  
Passwords are hashed with **SHA-256 + unique salt** via the Web Crypto API (never stored in plain text).

## Features

- Registration page (username, email, password)
- Password rules: minimum 8 characters + at least 1 number
- Duplicate username/email detection with clear errors
- Login page with username **or** email
- Generic error for wrong credentials (does not reveal which field is wrong)
- Protected dashboard — redirects to login if no session
- Logout clears the session and returns to login
- Empty-field validation on both forms
- Confirm password check on registration

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (`localStorage`, Web Crypto API)

## How to Run

Open `index.html` in any modern browser.

> Tip: Use a local server if preferred (`npx serve .`), but a direct file open works for this client-side app.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Login |
| `register.html` | Registration |
| `dashboard.html` | Protected area (requires session) |

## File Structure

```
WebDev-L2-LoginAuth/
├── index.html
├── register.html
├── dashboard.html
├── css/
│   └── style.css
├── js/
│   ├── auth.js
│   ├── login.js
│   ├── register.js
│   └── dashboard.js
├── screenshots/
└── README.md
```

## Demo Flow

1. Open `register.html` → create an account  
2. Login via `index.html`  
3. Land on `dashboard.html`  
4. Click **Logout** → session cleared, back to login  
5. Try opening `dashboard.html` directly while logged out → redirected to login
