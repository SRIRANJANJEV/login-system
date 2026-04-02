# Login System

A secure, client-side login system with username and password authentication built with HTML, CSS, and JavaScript.

## Features

- **User Registration**: Create new accounts with username and password
- **Secure Login**: Password hashing for secure authentication
- **Session Management**: Persistent login sessions using localStorage
- **Dashboard**: Personalized user dashboard after login
- **Password Change**: Ability to change password from dashboard
- **Modern UI**: Clean, responsive design using Tailwind CSS

## Security Features

- Password hashing using a custom hash function
- Minimum password length requirement (6 characters)
- Session validation on protected pages
- Input validation and sanitization

## File Structure

```
login-system/
├── index.html          # Login page
├── register.html       # Registration page
├── dashboard.html      # User dashboard
├── script.js          # Core authentication logic
└── README.md          # Documentation
```

## How to Use

1. Open `index.html` in your web browser
2. Click "Register here" to create a new account
3. Fill in username and password (minimum 6 characters)
4. Login with your credentials
5. Access your personalized dashboard

## Technical Implementation

### Authentication Flow
1. User registration stores hashed passwords in localStorage
2. Login process compares hashed passwords
3. Successful login creates session data
4. Dashboard validates session before displaying content

### Password Security
- Passwords are hashed using a custom hash function
- Plain text passwords are never stored
- Hash comparison prevents password exposure

### Session Management
- Sessions stored in localStorage
- Automatic redirect to login if not authenticated
- Session data includes username and login timestamp

## Browser Compatibility

This system works in all modern browsers that support:
- ES6 JavaScript classes
- LocalStorage API
- CSS Grid and Flexbox
- Tailwind CSS (loaded via CDN)

## Limitations

- Client-side only (no server-side validation)
- Data stored in localStorage (cleared when browser data is cleared)
- Basic password hashing (not as secure as bcrypt/scrypt)
- No email verification or password reset functionality

## Future Enhancements

- Server-side authentication with Node.js/Express
- Database integration (MongoDB/PostgreSQL)
- Email verification system
- Password reset functionality
- Two-factor authentication
- OAuth integration (Google, GitHub, etc.)
