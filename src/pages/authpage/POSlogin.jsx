// ─────────────────────────────────────────────────────────────
// POSLogin.jsx — Sign In Page
//
// This is the first screen users see when they open SwiftPOS.
// It lets Admins, Managers and Cashiers log in with a username
// and password. On success it calls the onLogin prop so App.jsx
// can switch to the main dashboard layout.
// ─────────────────────────────────────────────────────────────

import { useState } from "react";

// ── Styles ────────────────────────────────────────────────────
// All CSS is written as a plain string and injected via a
// <style> tag. This keeps everything in one file for simplicity.
const styles = `
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* CSS custom properties (variables) for colours and fonts.
     Changing a value here updates it everywhere it is used. */
  :root {
    --white:         #FFFFFF;
    --bg:            #F4F6F8;
    --border:        #D1D5DB;
    --text:          #111827;
    --text-muted:    #6B7280;
    --primary:       #1D4ED8;
    --primary-hover: #1A44C2;
    --danger:        #DC2626;
    --radius:        8px;
    --font:          'Segoe UI', Arial, sans-serif;
  }

  body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
  }

  /* Centre the card both vertically and horizontally */
  .login-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  /* The white card that contains the form */
  .login-card {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 40px 36px;
    width: 100%;
    max-width: 420px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  }

  /* Logo and app name at the top */
  .login-brand {
    text-align: center;
    margin-bottom: 28px;
  }

  .login-logo {
    width: 56px;
    height: 56px;
    background: var(--primary);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    margin: 0 auto 12px;
  }

  .login-brand h1 {
    font-size: 22px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 4px;
  }

  .login-brand p {
    font-size: 14px;
    color: var(--text-muted);
  }

  /* Three role buttons side by side.
     flex: 1 on each child makes them share the width equally. */
  .role-selector {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  .role-btn {
    flex: 1;
    padding: 9px 0;
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    background: var(--white);
    font-family: var(--font);
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.15s;
  }

  .role-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  /* The selected role gets a solid blue fill */
  .role-btn.active {
    background: var(--primary);
    border-color: var(--primary);
    color: var(--white);
    font-weight: 600;
  }

  /* Form stacks fields vertically with gap between them */
  .form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field label {
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
  }

  /* Wrapper lets us overlay the eye button inside the input */
  .input-wrap {
    position: relative;
  }

  .input-wrap input {
    width: 100%;
    padding: 11px 14px;
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    font-family: var(--font);
    font-size: 14px;
    color: var(--text);
    background: var(--white);
    outline: none;
    transition: border-color 0.15s;
  }

  /* Blue border highlight when the input is focused */
  .input-wrap input:focus {
    border-color: var(--primary);
  }

  /* Red border when a validation error exists */
  .input-wrap input.error {
    border-color: var(--danger);
  }

  /* Eye button sits inside the password input on the right */
  .toggle-pw {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
    color: var(--text-muted);
    padding: 0;
    line-height: 1;
  }

  /* Small red message shown below a field on error */
  .field-error {
    font-size: 12px;
    color: var(--danger);
  }

  /* Remember me row */
  .remember-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--text-muted);
    cursor: pointer;
  }

  .remember-row input[type="checkbox"] {
    width: 15px;
    height: 15px;
    accent-color: var(--primary);
    cursor: pointer;
  }

  /* Red banner displayed when login credentials are wrong */
  .error-banner {
    padding: 11px 14px;
    background: #FEF2F2;
    border: 1px solid #FECACA;
    border-radius: var(--radius);
    font-size: 13px;
    color: var(--danger);
  }

  /* Full-width primary blue submit button */
  .btn-submit {
    width: 100%;
    padding: 12px;
    background: var(--primary);
    color: var(--white);
    border: none;
    border-radius: var(--radius);
    font-family: var(--font);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s;
    margin-top: 4px;
  }

  .btn-submit:hover:not(:disabled) {
    background: var(--primary-hover);
  }

  /* Disabled state shown while the login request is in progress */
  .btn-submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* Horizontal line with "or" text in the middle */
  .divider {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    color: var(--text-muted);
    margin: 8px 0;
  }

  .divider::before,
  .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* "Don't have an account?" row */
  .switch-row {
    text-align: center;
    font-size: 13px;
    color: var(--text-muted);
  }

  .switch-link {
    color: var(--primary);
    font-weight: 600;
    background: none;
    border: none;
    cursor: pointer;
    font-family: var(--font);
    font-size: 13px;
    padding: 0;
    text-decoration: underline;
  }

  .login-footer {
    text-align: center;
    margin-top: 24px;
    font-size: 11px;
    color: var(--text-muted);
  }
`;

// ── Demo credentials ──────────────────────────────────────────
// In a real application these would be stored in a database
// and checked on the server. For this project we hardcode them.
const DEMO_USERS = {
  Admin:   { username: "admin",   password: "admin123"   },
  Manager: { username: "manager", password: "manager123" },
  Cashier: { username: "cashier", password: "cashier123" },
};

// Name and initials returned after a successful login
const USER_PROFILES = {
  Admin:   { name: "Alex Mensah", initials: "AM" },
  Manager: { name: "Mary Owusu",  initials: "MO" },
  Cashier: { name: "Kofi Asante", initials: "KA" },
};

const ROLES = ["Admin", "Manager", "Cashier"];

// ── Component ─────────────────────────────────────────────────
// Props:
//   onLogin      — function called with the user object on success
//   onGoToSignUp — function called when "Create account" is clicked
export default function POSLogin({ onLogin, onGoToSignUp }) {

  // ── State ─────────────────────────────────────────────────
  // useState creates a reactive variable. The first argument is
  // the initial value. Calling the setter triggers a re-render.
  const [role, setRole]               = useState("Cashier");
  const [username, setUsername]       = useState("");
  const [password, setPassword]       = useState("");
  const [showPw, setShowPw]           = useState(false);
  const [remember, setRemember]       = useState(false);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // ── Validation ────────────────────────────────────────────
  // Returns an errors object. If it is empty, the form is valid.
  const validate = () => {
    const errors = {};
    if (!username.trim()) errors.username = "Username is required";
    if (!password)        errors.password = "Password is required";
    return errors;
  };

  // ── Form submit handler ───────────────────────────────────
  // async/await is used here because we simulate a server delay
  // with setTimeout wrapped in a Promise.
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent the browser from refreshing

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setError("");
    setLoading(true);

    // Simulate a 1.2-second network request
    await new Promise(resolve => setTimeout(resolve, 1200));

    const demo = DEMO_USERS[role];

    if (username === demo.username && password === demo.password) {
      // Merge the role with the user profile and pass up to App.jsx
      onLogin && onLogin({ ...USER_PROFILES[role], role });
    } else {
      setError(
        `Incorrect credentials. Hint: ${demo.username} / ${demo.password}`
      );
    }

    setLoading(false);
  };

  // ── JSX (what gets rendered on screen) ───────────────────
  return (
    <>
      <style>{styles}</style>

      <div className="login-page">
        <div className="login-card">

          {/* Brand / logo area */}
          <div className="login-brand">
            <div className="login-logo">🏪</div>
            <h1>Ben's Minimart</h1>
            <p>Sign in to your account</p>
          </div>

          {/* Role selector — choosing a role updates which
              demo credentials are expected */}
          <div className="role-selector">
            {ROLES.map(r => (
              <button
                key={r}
                className={`role-btn ${role === r ? "active" : ""}`}
                onClick={() => {
                  setRole(r);
                  setError("");
                  setFieldErrors({});
                }}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Login form — noValidate disables browser validation
              so our custom validation runs instead */}
          <form className="form" onSubmit={handleSubmit} noValidate>

            {/* Error banner for wrong credentials */}
            {error && (
              <div className="error-banner">{error}</div>
            )}

            {/* Username */}
            <div className="field">
              <label htmlFor="username">Username</label>
              <div className="input-wrap">
                <input
                  id="username"
                  type="text"
                  placeholder={`e.g. ${DEMO_USERS[role].username}`}
                  value={username}
                  onChange={e => {
                    setUsername(e.target.value);
                    setFieldErrors(prev => ({ ...prev, username: "" }));
                  }}
                  className={fieldErrors.username ? "error" : ""}
                  autoComplete="username"
                />
              </div>
              {fieldErrors.username && (
                <span className="field-error">{fieldErrors.username}</span>
              )}
            </div>

            {/* Password — type toggles between "password" and "text" */}
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    setFieldErrors(prev => ({ ...prev, password: "" }));
                  }}
                  className={fieldErrors.password ? "error" : ""}
                  autoComplete="current-password"
                  style={{ paddingRight: "40px" }}
                />
                <button
                  type="button"
                  className="toggle-pw"
                  onClick={() => setShowPw(s => !s)}
                >
                  {showPw ? "🙈" : "👁️"}
                </button>
              </div>
              {fieldErrors.password && (
                <span className="field-error">{fieldErrors.password}</span>
              )}
            </div>

            {/* Remember me */}
            <label className="remember-row">
              <input
                type="checkbox"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
              />
              Remember me
            </label>

            {/* Submit button */}
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? "Signing in…" : `Sign in as ${role}`}
            </button>

          </form>

          <div className="divider" style={{ marginTop: 20 }}>or</div>

          {/* Navigate to the sign-up page */}
          <div className="switch-row">
            Don't have an account?{" "}
            <button className="switch-link" onClick={onGoToSignUp}>
              Create account
            </button>
          </div>

          <div className="login-footer">
            Ben's Minimart
          </div>

        </div>
      </div>
    </>
  );
}