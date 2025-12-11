# JWT Authentication Test App

A simple Express.js application designed for practicing Playwright test automation with JWT authentication.

## Features

- JWT-based authentication
- Configurable JWT lifetime via environment variables
- Cookie-based token storage (HTTP-only cookies)
- GET `/` endpoint that checks for existing valid JWT tokens
- Protected routes example
- Easy local setup

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   
   The app uses a `.env` file for configuration. A default `.env` file is provided with:
   - `JWT_SECRET`: Secret key for signing JWT tokens
   - `JWT_LIFETIME_SECONDS`: Token expiration time in seconds (default: 86400, which is 24 hours)
   - `PORT`: Server port (default: 3000)

   You can modify these values in the `.env` file as needed.

3. **Start the application:**
   ```bash
   npm start
   ```

   The app will be available at `http://localhost:3000`

## API Endpoints

### GET `/`
- If the user has a valid JWT token (in cookies or Authorization header), displays an authenticated message
- If no valid token exists, displays the login form

### POST `/login`
Authenticates the user and issues a JWT token.

**Credentials:**
- Username: `testuser`
- Password: `testpass`

**Response:**
- Sets JWT token in HTTP-only cookie
- Returns success message with token expiration info

### GET `/protected`
A protected route that requires a valid JWT token. Returns user information if authenticated.

### GET `/logout`
Clears the authentication cookie and logs the user out.

## JWT Token Storage

The JWT token is stored in an HTTP-only cookie named `token`. This provides:
- Security (prevents XSS attacks)
- Automatic inclusion in subsequent requests
- Easy testing with Playwright's cookie storage

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `JWT_SECRET` | Secret key for signing JWT tokens | `your-secret-key-change-in-production` |
| `JWT_LIFETIME_SECONDS` | Token expiration time in seconds | `86400` (24 hours) |
| `PORT` | Server port | `3000` |

## Testing with Playwright

This app is designed for Playwright test automation. Here are some key points:

1. **Cookie Storage**: After login, the JWT token is stored in cookies. Playwright can save and reuse these cookies across test sessions.

2. **Token Validation**: The GET `/` and GET `/protected` endpoints check for existing valid tokens, making it easy to test authentication state.

## Development

To modify the JWT lifetime, edit the `.env` file:

```env
JWT_LIFETIME_SECONDS=3600  # Token expires in 3600 seconds (1 hour)
```

After changing environment variables, restart the application.

## Security Notes

- The cookie is set with `httpOnly: true` to prevent XSS attacks
- This app is for testing purposes only and not intended for production use

