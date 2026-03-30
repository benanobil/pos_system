// ─────────────────────────────────────────────────────────────
// POSSignUp.jsx — Registration Page
//
// This is the registration screen for Ben's minimart POS system.
// New users can create an account by choosing a role and filling
// in their details. On success it shows a confirmation message
// and allows them to sign in.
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
    --success:       #059669;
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
  .signup-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  /* The white card that contains the form */
  .signup-card {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 40px 36px;
    width: 100%;
    max-width: 480px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  }

  /* Logo and app name at the top */
  .signup-brand {
    text-align: center;
    margin-bottom: 28px;
  }

  .signup-logo {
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

  .signup-brand h1 {
    font-size: 22px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 4px;
  }

  .signup-brand p {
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

  /* Two columns for first name and last name */
  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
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

  /* Wrapper lets us overlay the eye button inside password inputs */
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

  /* Green border when field is valid and filled */
  .input-wrap input.valid {
    border-color: var(--success);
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

  /* Small hint text shown below a field */
  .field-hint {
    font-size: 12px;
    color: var(--text-muted);
  }

  /* Password strength indicator */
  .pw-strength {
    display: flex;
    gap: 4px;
    margin-top: 4px;
  }

  .pw-bar {
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: var(--border);
    transition: background 0.3s;
  }

  /* Colours for password strength bars */
  .pw-bar.weak { background: var(--danger); }
  .pw-bar.fair { background: #F59E0B; }
  .pw-bar.strong { background: var(--success); }

  /* Green success banner for account created */
  .success-banner {
    padding: 14px 16px;
    background: #ECFDF5;
    border: 1px solid #A7F3D0;
    border-radius: var(--radius);
    font-size: 14px;
    color: var(--success);
    text-align: center;
    font-weight: 500;
  }

  /* Red error banner displayed when something goes wrong */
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

  /* Disabled state shown while the registration request is in progress */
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

  /* "Already have an account?" row */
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

  .signup-footer {
    text-align: center;
    margin-top: 24px;
    font-size: 11px;
    color: var(--text-muted);
  }

  /* Responsive - on small screens make the card narrower */
  @media (max-width: 640px) {
    .signup-card {
      padding: 32px 24px;
    }
    .form-row {
      grid-template-columns: 1fr;
    }
  }
`;

// ── Available roles ───────────────────────────────────────────
const ROLES = ["Admin", "Manager", "Cashier"];

// ── Component ─────────────────────────────────────────────────
// Props:
//   onGoToLogin — function called when "Sign in" link is clicked
//   onSignUp    — function called with the user object on success
export default function POSSignUp({ onGoToLogin, onSignUp }) {

  // ── State ─────────────────────────────────────────────────
  // useState creates a reactive variable. When you call the
  // setter function (e.g., setRole), React re-renders the
  // component with the new value.

  const [role, setRole]           = useState("Cashier");  // Selected role
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [username, setUsername]   = useState("");
  const [store, setStore]         = useState("");
  const [password, setPassword]   = useState("");
  const [confirm, setConfirm]     = useState("");
  const [showPw, setShowPw]       = useState(false);      // Toggle password visibility
  const [showCf, setShowCf]       = useState(false);      // Toggle confirm password visibility
  const [loading, setLoading]     = useState(false);      // Loading state during submission
  const [success, setSuccess]     = useState(false);      // Shows success message after signup
  const [error, setError]         = useState("");         // Global error message
  const [fieldErrors, setFieldErrors] = useState({});     // Individual field errors

  // ── Password Strength Calculator ──────────────────────────
  // This function checks the password and returns a score from 0-4
  // based on length, uppercase letters, numbers, and special characters
  const getPwStrength = (pw) => {
    if (!pw) return { score: 0, label: "", bars: [] };
    
    let score = 0;
    if (pw.length >= 8)           score++;  // At least 8 characters
    if (/[A-Z]/.test(pw))         score++;  // Has uppercase letter
    if (/[0-9]/.test(pw))         score++;  // Has number
    if (/[^A-Za-z0-9]/.test(pw))  score++;  // Has special character

    // Return different labels and bar configurations based on score
    if (score <= 1) return { score, label: "Weak password", bars: ["weak"] };
    if (score <= 2) return { score, label: "Fair password", bars: ["fair", "fair"] };
    return { score, label: "Strong password", bars: ["strong", "strong", "strong"] };
  };

  const strength = getPwStrength(password);

  // ── Validation ────────────────────────────────────────────
  // Returns an errors object. If it is empty, the form is valid.
  const validate = () => {
    const errors = {};
    
    if (!firstName.trim()) 
      errors.firstName = "First name is required";
    
    if (!lastName.trim())  
      errors.lastName = "Last name is required";
    
    if (!email.trim()) 
      errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) 
      errors.email = "Invalid email address";
    
    if (!phone.trim()) 
      errors.phone = "Phone number is required";
    
    if (!username.trim()) 
      errors.username = "Username is required";
    else if (username.length < 3) 
      errors.username = "Username must be at least 3 characters";
    
    if (!store.trim()) 
      errors.store = "Store name is required";
    
    if (!password) 
      errors.password = "Password is required";
    else if (password.length < 6) 
      errors.password = "Password must be at least 6 characters";
    
    if (!confirm) 
      errors.confirm = "Please confirm your password";
    else if (confirm !== password) 
      errors.confirm = "Passwords do not match";
    
    return errors;
  };

  // ── Form submit handler ───────────────────────────────────
  // async/await is used here because we simulate a server delay
  // with setTimeout wrapped in a Promise.
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the browser from refreshing the page

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return; // Stop if there are validation errors
    }

    setFieldErrors({});
    setError("");
    setLoading(true);

    // Simulate a 1.5-second network request to create the account
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Create the user object with all the collected information
    const user = {
      name: `${firstName} ${lastName}`,
      initials: `${firstName[0]}${lastName[0]}`.toUpperCase(),
      role,
      username,
      email,
      phone,
      store,
    };

    setLoading(false);
    setSuccess(true);

    // After 2 seconds, navigate to login if onSignUp function was provided
    if (onSignUp) {
      setTimeout(() => onSignUp(user), 2000);
    }
  };

  // ── Success Screen ────────────────────────────────────────
  // After successful registration, show a success message
  if (success) {
    return (
      <>
        <style>{styles}</style>
        <div className="signup-page">
          <div className="signup-card">
            <div className="signup-brand">
              <div className="signup-logo">🏪</div>
              <h1>Ben's minimart</h1>
              <p>Account created successfully!</p>
            </div>

            <div className="success-banner">
              ✓ Welcome, {firstName}! Your {role} account is ready.
            </div>

            <div style={{ 
              marginTop: 24, 
              padding: 16, 
              background: "#F9FAFB", 
              borderRadius: 8,
              fontSize: 13,
              color: "var(--text-muted)"
            }}>
              <div><strong>Username:</strong> {username}</div>
              <div style={{ marginTop: 6 }}><strong>Role:</strong> {role}</div>
              <div style={{ marginTop: 6 }}><strong>Store:</strong> {store}</div>
            </div>

            <button 
              className="btn-submit" 
              onClick={onGoToLogin}
              style={{ marginTop: 20 }}
            >
              Go to Sign In →
            </button>

            <div className="signup-footer">
              Ben's Minimart
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── JSX (what gets rendered on screen) ───────────────────
  return (
    <>
      <style>{styles}</style>

      <div className="signup-page">
        <div className="signup-card">

          {/* Brand / logo area */}
          <div className="signup-brand">
            <div className="signup-logo">🏪</div>
            <h1>Ben's minimart</h1>
            <p>Create your account</p>
          </div>

          {/* Role selector — choosing a role determines user permissions */}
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

          {/* Registration form — noValidate disables browser validation
              so our custom validation runs instead */}
          <form className="form" onSubmit={handleSubmit} noValidate>

            {/* Error banner for general errors */}
            {error && (
              <div className="error-banner">{error}</div>
            )}

            {/* First name and Last name — side by side */}
            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First name</label>
                <div className="input-wrap">
                  <input
                    id="firstName"
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={e => {
                      setFirstName(e.target.value);
                      // Clear error when user starts typing
                      setFieldErrors(prev => ({ ...prev, firstName: "" }));
                    }}
                    className={
                      fieldErrors.firstName ? "error" : 
                      firstName ? "valid" : ""
                    }
                  />
                </div>
                {fieldErrors.firstName && (
                  <span className="field-error">{fieldErrors.firstName}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="lastName">Last name</label>
                <div className="input-wrap">
                  <input
                    id="lastName"
                    type="text"
                    placeholder="Last name"
                    value={lastName}
                    onChange={e => {
                      setLastName(e.target.value);
                      setFieldErrors(prev => ({ ...prev, lastName: "" }));
                    }}
                    className={
                      fieldErrors.lastName ? "error" : 
                      lastName ? "valid" : ""
                    }
                  />
                </div>
                {fieldErrors.lastName && (
                  <span className="field-error">{fieldErrors.lastName}</span>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className="input-wrap">
                <input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    setFieldErrors(prev => ({ ...prev, email: "" }));
                  }}
                  className={
                    fieldErrors.email ? "error" : 
                    email && /\S+@\S+\.\S+/.test(email) ? "valid" : ""
                  }
                  autoComplete="email"
                />
              </div>
              {fieldErrors.email && (
                <span className="field-error">{fieldErrors.email}</span>
              )}
            </div>

            {/* Phone */}
            <div className="field">
              <label htmlFor="phone">Phone number</label>
              <div className="input-wrap">
                <input
                  id="phone"
                  type="tel"
                  placeholder="e.g. 024 000 0000"
                  value={phone}
                  onChange={e => {
                    setPhone(e.target.value);
                    setFieldErrors(prev => ({ ...prev, phone: "" }));
                  }}
                  className={
                    fieldErrors.phone ? "error" : 
                    phone ? "valid" : ""
                  }
                  autoComplete="tel"
                />
              </div>
              {fieldErrors.phone && (
                <span className="field-error">{fieldErrors.phone}</span>
              )}
            </div>

            {/* Username */}
            <div className="field">
              <label htmlFor="username">Username</label>
              <div className="input-wrap">
                <input
                  id="username"
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={e => {
                    // Convert to lowercase and remove spaces automatically
                    setUsername(e.target.value.toLowerCase().replace(/\s/g, ""));
                    setFieldErrors(prev => ({ ...prev, username: "" }));
                  }}
                  className={
                    fieldErrors.username ? "error" : 
                    username && username.length >= 3 ? "valid" : ""
                  }
                  autoComplete="username"
                />
              </div>
              {fieldErrors.username 
                ? <span className="field-error">{fieldErrors.username}</span>
                : <span className="field-hint">Lowercase letters and numbers only</span>
              }
            </div>

            {/* Store name */}
            <div className="field">
              <label htmlFor="store">Store / Branch name</label>
              <div className="input-wrap">
                <input
                  id="store"
                  type="text"
                  placeholder="e.g. Accra Central Branch"
                  value={store}
                  onChange={e => {
                    setStore(e.target.value);
                    setFieldErrors(prev => ({ ...prev, store: "" }));
                  }}
                  className={
                    fieldErrors.store ? "error" : 
                    store ? "valid" : ""
                  }
                />
              </div>
              {fieldErrors.store && (
                <span className="field-error">{fieldErrors.store}</span>
              )}
            </div>

            {/* Password — type toggles between "password" and "text" */}
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    setFieldErrors(prev => ({ ...prev, password: "" }));
                  }}
                  className={fieldErrors.password ? "error" : ""}
                  autoComplete="new-password"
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
              
              {/* Password strength indicator - only shown when typing */}
              {password && strength.bars.length > 0 && (
                <div className="pw-strength">
                  {/* Create 3 bars, color them based on strength */}
                  {[0, 1, 2].map(i => (
                    <div 
                      key={i} 
                      className={`pw-bar ${strength.bars[i] || ""}`}
                    />
                  ))}
                </div>
              )}
              
              {fieldErrors.password 
                ? <span className="field-error">{fieldErrors.password}</span>
                : password && <span className="field-hint">{strength.label}</span>
              }
            </div>

            {/* Confirm password */}
            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <div className="input-wrap">
                <input
                  id="confirm"
                  type={showCf ? "text" : "password"}
                  placeholder="Repeat your password"
                  value={confirm}
                  onChange={e => {
                    setConfirm(e.target.value);
                    setFieldErrors(prev => ({ ...prev, confirm: "" }));
                  }}
                  className={
                    fieldErrors.confirm ? "error" : 
                    confirm && confirm === password ? "valid" : ""
                  }
                  autoComplete="new-password"
                  style={{ paddingRight: "40px" }}
                />
                <button
                  type="button"
                  className="toggle-pw"
                  onClick={() => setShowCf(s => !s)}
                >
                  {showCf ? "🙈" : "👁️"}
                </button>
              </div>
              {fieldErrors.confirm && (
                <span className="field-error">{fieldErrors.confirm}</span>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? "Creating account…" : `Create ${role} account`}
            </button>

          </form>

          <div className="divider" style={{ marginTop: 20 }}>or</div>

          {/* Navigate to the sign-in page */}
          <div className="switch-row">
            Already have an account?{" "}
            <button className="switch-link" onClick={onGoToLogin}>
              Sign in
            </button>
          </div>

          <div className="signup-footer">
            Ben's Minimart
          </div>

        </div>
      </div>
    </>
  );
}
