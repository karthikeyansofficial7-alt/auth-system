# 🔓 VaultGuard - Full-Stack Authentication & Identity System

A secure, production-ready, and visually gorgeous **Full-Stack Authentication and Signup System** built using the industry-standard **MERN (React + Node.js/Express)** architecture. 

Designed specifically as a capstone portfolio piece for a **BCA graduation showcase**, this system demonstrates robust security engineering, modern state architecture, and visual design excellence (glassmorphic aesthetic, responsive sizing, and system-integrated dark/light themes).

---

## 🚀 Key Highlights & Portfolio Wins

*   **🔒 Production-Grade Hashing & Salting**: Secure user credential hashing using `bcryptjs` with a robust salt strength of `12 rounds` on the backend database layer.
*   **🔑 Stateless JWT Sessions**: Complete cryptographically signed **JSON Web Tokens** issued on successful registration or login, stored client-side in `localStorage`, and validated via token extraction middleware.
*   **📂 Hybrid Database Fallback Engine**: Connects to **MongoDB** if a connection string is active. If not, it **automatically falls back** to a local file system JSON database (`server/data/users.json`). Portfolios reviewers can boot and evaluate the full application instantly without database setup overhead!
*   **⚡ Real-Time Password Complexity Tracker**: Responsive front-end password strength meter assessing character count, uppercase existence, digits, and special symbols dynamically as the user types.
*   **🎨 Stunning Glassmorphic UI**: Engineered in Tailwind CSS v4 featuring fully fluid layouts, hover micro-animations, customizable SVG vector icon frames, and seamless dark-mode toggling.

---

## 🛠️ Technology Stack Breakdown

| Layer | Technology | Primary Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 19 (Vite) | High-performance virtual DOM reactivity & client state |
| **Styling** | Tailwind CSS v4 | Class-driven modular design & responsive variables |
| **Router** | React Router v7 | Protected route guardians & navigational redirects |
| **Icons** | Lucide React | Modern, lightweight vector icons |
| **Backend** | Node.js + Express | RESTful API routing, JWT parsing, & request control |
| **Auth** | JSON Web Tokens | Client-side stateless authentication headers |
| **Security** | Bcryptjs | Non-reversible cryptographic database hashing |
| **Database** | MongoDB + Mongoose | Dual database storage with local JSON-file fallback |

---

## 📁 System Folder Directory Tree

```
auth-system/
├── client/                     # Frontend Vite React App
│   ├── src/
│   │   ├── components/         # Reusable Custom UI Components
│   │   │   ├── Button.jsx      # Animated action buttons with loaders
│   │   │   ├── Input.jsx       # Validation-ready fields with toggles
│   │   │   ├── Navbar.jsx      # Sticky navbar with visual theme switches
│   │   │   └── Toast.jsx       # Alert systems with time-outs
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Central state & API request client
│   │   ├── pages/              # Portal page routers
│   │   │   ├── Login.jsx       # Dynamic card login screen
│   │   │   ├── Signup.jsx      # Password tracker registration screen
│   │   │   └── Dashboard.jsx   # Telemetry & profile dashboard
│   │   ├── App.jsx             # Route interception guardians
│   │   ├── main.jsx            # DOM compiler mounting node
│   │   └── index.css           # Tailwind v4 directives & style variables
│   ├── vite.config.js          # Tailwind compilation bundler config
│   └── package.json            # Client dependency records
│
├── server/                     # Backend Node.js Express server
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT verification middleware
│   ├── models/
│   │   └── User.js             # Dual Mongoose schema & JSON DB driver
│   ├── routes/
│   │   └── auth.js             # Express signup & authentication routes
│   ├── data/
│   │   └── users.json          # Local database fallback file (Auto-created)
│   ├── server.js               # Express application initializations
│   ├── .env                    # System environmental variables
│   └── package.json            # Server package configurations
```

---

## ⚙️ Local Development & Launch Setup

Ensure you have [Node.js](https://nodejs.org/) (v16 or higher) installed on your system.

### Step 1: Boot Up the Backend API Server
1. Navigate into the backend subdirectory:
   ```bash
   cd server
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Set up the Environmental Keys. A pre-configured `.env` is already supplied inside `server/`. You can edit it or leave the `MONGO_URI` blank to let the system automatically mount on the local JSON file database:
   ```env
   PORT=5000
   MONGO_URI=your_optional_mongodb_connection_string
   JWT_SECRET=portfolio_auth_secret_key_xyz125
   ```
4. Start the server in hot-reload development mode:
   ```bash
   npm run dev
   ```
   *The server console will print:*
   `🔓 Auth System Backend running on port: 5000`
   `💡 DATABASE WARNING: No MONGO_URI provided...` (Or database successfully connected details)

---

### Step 2: Boot Up the Frontend Client
1. In a new terminal window, navigate into the client subdirectory:
   ```bash
   cd client
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Boot the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the address shown in the terminal (typically `http://localhost:5173`).

---

## 🛡️ Security Architectural Patterns

### 1. Hashing & Database Isolation
On account creation, credentials undergo cryptography inside `server/routes/auth.js`.
```javascript
const salt = await bcrypt.genSalt(12);
const hashedPassword = await bcrypt.hash(password, salt);
```
Plaintext passwords **never** enter the databases (neither MongoDB nor `users.json`). On validation, `bcrypt.compare` acts directly against the generated mathematical hash signature.

### 2. Guarded Routings (Route interceptors)
The client maintains a secure virtual environment. Attempting to enter `/dashboard` manually without a JWT triggers a security interception in `App.jsx`, immediately redirecting the route context:
```javascript
const ProtectedRoute = ({ children }) => {
  const { token, loading } = useAuth();
  if (loading) return <FullScreenSpinner />;
  return token ? children : <Navigate to="/login" replace />;
};
```

---

## 🎓 BCA Graduation Project Context

This project highlights a solid understanding of full-stack engineering, web design best practices, stateless sessions, and custom utility state managers. It is fully ready for upload to your personal **GitHub portfolio**!
