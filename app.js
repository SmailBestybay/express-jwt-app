// app.js
require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const app = express();

const port = process.env.PORT || 3000;
const jwtSecret =
  process.env.JWT_SECRET || "your-secret-key-change-in-production";
const jwtLifetimeSeconds = parseInt(
  process.env.JWT_LIFETIME_SECONDS || "86400",
  10
);

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).send("<h1>No token provided</h1>");
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).send("<h1>Invalid or expired token</h1>");
  }
};

// GET / - Check if user already has valid JWT, otherwise show login form
app.get("/", (req, res) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (token) {
    try {
      const decoded = jwt.verify(token, jwtSecret);
      res.send(`
        <h1>Already Authenticated</h1>
        <p>Welcome back, ${decoded.username}!</p>
        <p>You are already logged in with a valid JWT token.</p>
        <p>Token expires at: ${new Date(
          decoded.exp * 1000
        ).toLocaleString()}</p>
        <a href="/logout">Logout</a>
      `);
      return;
    } catch (err) {
      // Token is invalid, show login form
    }
  }

  // No valid token, show login form
  res.send(`
    <h1>Login</h1>
    <form action="/login" method="POST">
        <label for="username">Username:</label>
        <input type="text" id="username" name="username"><br><br>
        <label for="password">Password:</label>
        <input type="password" id="password" name="password"><br><br>
        <input type="submit" value="Login">
    </form>
  `);
});

// POST /login - Authenticate and issue JWT
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "testuser" && password === "testpass") {
    // Create JWT token
    const token = jwt.sign({ username: username, userId: 1 }, jwtSecret, {
      expiresIn: jwtLifetimeSeconds,
    });

    // Set token in HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: jwtLifetimeSeconds * 1000,
    });

    res.send(`
      <h1>Welcome, ${username}!</h1>
      <p>You have been successfully authenticated.</p>
      <p>JWT token has been set in your cookies.</p>
      <p>Token expires in ${jwtLifetimeSeconds} second(s).</p>
      <a href="/logout">Logout</a>
    `);
  } else {
    res.status(401).send("<h1>Invalid credentials.</h1>");
  }
});

// Protected route example
app.get("/protected", verifyToken, (req, res) => {
  res.send(`
    <h1>Protected Route</h1>
    <p>Hello, ${req.user.username}!</p>
    <p>This route requires a valid JWT token.</p>
    <a href="/logout">Logout</a>
  `);
});

// Logout route
app.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.send(`
    <h1>Logged Out</h1>
    <p>You have been logged out successfully.</p>
    <a href="/">Login again</a>
  `);
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
  console.log(`JWT lifetime: ${jwtLifetimeSeconds} second(s)`);
});
