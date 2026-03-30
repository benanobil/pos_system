import { useState } from "react";
import { useTheme } from "../components/AppContext";

const styles = `
  .prof-wrap {
    display: flex; flex-direction: column; gap: 22px;
    animation: profFade 0.3s ease; max-width: 900px;
  }
  @keyframes profFade {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Hero */
  .prof-hero { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; overflow: hidden; }
  .prof-hero-band { height: 100px; position: relative; overflow: hidden; }
  .prof-hero-band::before {
    content: ''; position: absolute; inset: 0;
    background: repeating-linear-gradient(-45deg,transparent,transparent 30px,rgba(255,255,255,0.04) 30px,rgba(255,255,255,0.04) 31px);
  }
  .prof-hero-body {
    padding: 0 28px 24px; display: flex; align-items: flex-end;
    justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-top: -28px;
  }
  .prof-hero-left { display: flex; align-items: flex-end; gap: 18px; }
  .prof-avatar-wrap { position: relative; }
  .prof-avatar {
    width: 72px; height: 72px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; font-weight: 700; color: #fff;
    border: 4px solid var(--surface); position: relative; z-index: 1; flex-shrink: 0;
  }
  .prof-avatar-edit {
    position: absolute; bottom: 2px; right: 2px;
    width: 22px; height: 22px; border-radius: 50%;
    background: var(--accent); color: var(--accent-fg);
    border: 2px solid var(--surface);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; z-index: 2; transition: opacity var(--tr);
  }
  .prof-avatar-edit:hover { opacity: 0.8; }
  .prof-hero-info { padding-bottom: 4px; }
  .prof-hero-name { font-size: 20px; font-weight: 700; color: var(--text-1); letter-spacing: -0.4px; margin-bottom: 4px; }
  .prof-hero-meta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .prof-role-badge {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 3px 10px; border-radius: 20px;
    font-size: 11px; font-weight: 600; border: 1px solid;
  }
  .role-admin   { background: rgba(124,58,237,0.08); color:#6D28D9; border-color:rgba(124,58,237,0.2); }
  .role-manager { background: rgba(37,99,235,0.08);  color:#1D4ED8; border-color:rgba(37,99,235,0.2); }
  .role-cashier { background: rgba(26,122,74,0.08);  color:var(--success); border-color:rgba(26,122,74,0.2); }
  [data-theme="dark"] .role-admin   { background:rgba(167,139,250,0.12); color:#A78BFA; }
  [data-theme="dark"] .role-manager { background:rgba(96,165,250,0.12);  color:#60A5FA; }
  [data-theme="dark"] .role-cashier { background:rgba(46,204,113,0.12);  color:#2ECC71; }
  .prof-hero-sub { font-size: 12px; color: var(--text-3); }
  .prof-hero-stats { display: flex; gap: 24px; flex-wrap: wrap; padding-bottom: 4px; }
  .prof-hero-stat { text-align: center; }
  .prof-hero-stat-val { font-family:var(--mono); font-size:18px; font-weight:700; color:var(--text-1); line-height:1; }
  .prof-hero-stat-lbl { font-size:10px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.06em; margin-top:3px; }

  /* Tabs */
  .prof-tabs {
    display:flex; gap:4px; background:var(--surface);
    border:1px solid var(--border); border-radius:10px;
    padding:3px; width:fit-content;
  }
  .prof-tab {
    padding:8px 16px; border-radius:8px; border:none;
    font-family:var(--font); font-size:13px; font-weight:500;
    color:var(--text-2); background:transparent; cursor:pointer;
    transition:all var(--tr); white-space:nowrap;
    display:flex; align-items:center; gap:6px;
  }
  .prof-tab:hover { color:var(--text-1); }
  .prof-tab.active { background:var(--accent); color:var(--accent-fg); }

  /* Card */
  .prof-card { background:var(--surface); border:1px solid var(--border); border-radius:14px; overflow:hidden; animation:profFade 0.25s ease; }
  .prof-card-header {
    padding:16px 22px; border-bottom:1px solid var(--border);
    background:var(--surface-2); display:flex; align-items:center; justify-content:space-between;
  }
  .prof-card-title { font-size:14px; font-weight:600; color:var(--text-1); display:flex; align-items:center; gap:8px; }
  .prof-card-body { padding:22px; display:flex; flex-direction:column; gap:18px; }

  /* Form */
  .prof-form-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  @media(max-width:600px) { .prof-form-grid { grid-template-columns:1fr; } }
  .prof-field-full { grid-column:1/-1; }
  .prof-field { display:flex; flex-direction:column; gap:5px; }
  .prof-label { font-size:11px; font-weight:500; color:var(--text-2); text-transform:uppercase; letter-spacing:0.05em; }
  .prof-input-wrap { position:relative; display:flex; align-items:center; }
  .prof-input-icon { position:absolute; left:13px; color:var(--text-3); pointer-events:none; display:flex; }
  .prof-input, .prof-select {
    width:100%; padding:11px 13px 11px 38px;
    background:var(--bg); border:1px solid var(--border);
    border-radius:9px; font-family:var(--font); font-size:13.5px;
    color:var(--text-1); outline:none;
    transition:border-color var(--tr), box-shadow var(--tr); -webkit-appearance:none;
  }
  .prof-input.no-icon { padding-left:13px; }
  .prof-input::placeholder { color:var(--text-3); }
  .prof-input:focus, .prof-select:focus {
    border-color:var(--text-1); box-shadow:0 0 0 3px rgba(26,25,22,0.06);
  }
  [data-theme="dark"] .prof-input:focus { box-shadow:0 0 0 3px rgba(238,236,234,0.06); }
  .prof-input:disabled { opacity:0.5; cursor:not-allowed; }
  .prof-input.err { border-color:var(--danger); }
  .prof-input-hint { font-size:11px; color:var(--text-3); margin-top:2px; }
  .prof-field-err  { font-size:11px; color:var(--danger); display:flex; align-items:center; gap:4px; }

  /* Password strength */
  .pw-bars { display:flex; gap:4px; margin-top:4px; }
  .pw-bar  { flex:1; height:3px; border-radius:2px; background:var(--border); transition:background 0.3s; }
  .pw-bar.weak   { background:var(--danger); }
  .pw-bar.fair   { background:var(--warning); }
  .pw-bar.strong { background:var(--success); }
  .pw-lbl        { font-size:11px; color:var(--text-3); margin-top:2px; }
  .pw-lbl.weak   { color:var(--danger); }
  .pw-lbl.fair   { color:var(--warning); }
  .pw-lbl.strong { color:var(--success); }

  /* Card footer */
  .prof-card-footer {
    padding:14px 22px; border-top:1px solid var(--border);
    display:flex; align-items:center; justify-content:space-between;
    background:var(--surface-2); flex-wrap:wrap; gap:10px;
  }
  .btn-save {
    padding:10px 22px; background:var(--accent); color:var(--accent-fg);
    border:none; border-radius:9px; font-family:var(--font);
    font-size:13px; font-weight:600; cursor:pointer;
    display:flex; align-items:center; gap:7px; transition:opacity var(--tr);
  }
  .btn-save:hover { opacity:0.85; }
  .btn-cancel-prof {
    padding:10px 16px; background:transparent; border:1px solid var(--border);
    border-radius:9px; font-family:var(--font); font-size:13px;
    color:var(--text-2); cursor:pointer; transition:background var(--tr);
  }
  .btn-cancel-prof:hover { background:var(--bg); }

  /* Preferences */
  .pref-list { display:flex; flex-direction:column; }
  .pref-row {
    display:flex; align-items:center; justify-content:space-between;
    padding:15px 22px; border-bottom:1px solid var(--border); transition:background var(--tr);
  }
  .pref-row:last-child { border-bottom:none; }
  .pref-row:hover { background:var(--bg); }
  .pref-left { display:flex; align-items:center; gap:12px; }
  .pref-icon { width:36px; height:36px; border-radius:9px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:17px; }
  .pref-title { font-size:13.5px; font-weight:500; color:var(--text-1); }
  .pref-sub   { font-size:12px; color:var(--text-3); margin-top:2px; }

  /* Toggle */
  .toggle-wrap { position:relative; width:40px; height:22px; flex-shrink:0; }
  .toggle-wrap input { opacity:0; width:0; height:0; position:absolute; }
  .toggle-track { position:absolute; inset:0; border-radius:11px; background:var(--border); cursor:pointer; transition:background 0.2s; }
  .toggle-wrap input:checked + .toggle-track { background:var(--accent); }
  .toggle-thumb { position:absolute; top:3px; left:3px; width:16px; height:16px; border-radius:50%; background:#fff; transition:transform 0.2s; pointer-events:none; }
  .toggle-wrap input:checked ~ .toggle-thumb { transform:translateX(18px); }

  .pref-select {
    padding:7px 12px; background:var(--bg); border:1px solid var(--border);
    border-radius:8px; font-family:var(--font); font-size:12.5px; color:var(--text-1);
    outline:none; cursor:pointer; -webkit-appearance:none; min-width:130px;
  }

  /* Activity */
  .activity-list { display:flex; flex-direction:column; }
  .activity-item {
    display:flex; align-items:flex-start; gap:12px;
    padding:13px 22px; border-bottom:1px solid var(--border); transition:background var(--tr);
  }
  .activity-item:last-child { border-bottom:none; }
  .activity-item:hover { background:var(--bg); }
  .act-dot { width:30px; height:30px; border-radius:8px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:14px; margin-top:1px; }
  .act-title { font-size:13px; font-weight:500; color:var(--text-1); }
  .act-meta  { font-size:11px; color:var(--text-3); margin-top:2px; }
  .act-time  { font-size:11px; color:var(--text-3); white-space:nowrap; font-family:var(--mono); flex-shrink:0; }

  /* Danger zone */
  .danger-zone { background:rgba(192,57,43,0.04); border:1px solid rgba(192,57,43,0.15); border-radius:14px; overflow:hidden; }
  .danger-header { padding:14px 22px; border-bottom:1px solid rgba(192,57,43,0.12); display:flex; align-items:center; gap:8px; font-size:13px; font-weight:600; color:var(--danger); }
  .danger-item { display:flex; align-items:center; justify-content:space-between; padding:16px 22px; border-bottom:1px solid rgba(192,57,43,0.08); flex-wrap:wrap; gap:12px; }
  .danger-item:last-child { border-bottom:none; }
  .danger-item-title { font-size:13.5px; font-weight:500; color:var(--text-1); margin-bottom:3px; }
  .danger-item-sub   { font-size:12px; color:var(--text-3); }
  .btn-danger {
    padding:9px 16px; background:transparent; border:1px solid var(--danger); color:var(--danger);
    border-radius:9px; font-family:var(--font); font-size:13px; font-weight:500;
    cursor:pointer; transition:background var(--tr),color var(--tr); white-space:nowrap;
    display:flex; align-items:center; gap:6px;
  }
  .btn-danger:hover { background:var(--danger); color:#fff; }

  /* Toast */
  .prof-toast {
    position:fixed; bottom:24px; right:24px;
    background:var(--text-1); color:var(--accent-fg);
    padding:10px 18px; border-radius:10px; font-size:13px; font-weight:500;
    display:flex; align-items:center; gap:8px; z-index:300;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    animation:toastPop 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes toastPop {
    from { opacity:0; transform:translateY(10px) scale(0.95); }
    to   { opacity:1; transform:translateY(0) scale(1); }
  }
`;

/* Icons */
const Ic = ({ d, size = 15 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d={d} />
  </svg>
);

const I = {
  user:    "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  lock:    "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z M7 11V7a5 5 0 0 1 10 0v4",
  settings:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  activity:"M22 12h-4l-3 9L9 3l-3 9H2",
  alert:   "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
  check:   "M20 6L9 17l-5-5",
  eye:     "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  eyeOff:  "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94 M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19 M1 1l22 22",
  mail:    "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
  phone:   "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
  store:   "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  shield:  "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  logout:  "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
  trash:   "M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
};

const ROLE_COLOR = { Admin:"#7C3AED", Manager:"#1D4ED8", Cashier:"#1A6B4A" };
const ROLE_CLASS = { Admin:"role-admin", Manager:"role-manager", Cashier:"role-cashier" };
const ROLE_ICON  = { Admin:"🛡️", Manager:"📊", Cashier:"🖥️" };

const ACTIVITY = [
  { icon:"🖥️", bg:"#EFF6FF", title:"Processed sale TXN-0041", meta:"POS · GH₵ 124.50",         time:"2 min ago"    },
  { icon:"🖥️", bg:"#EFF6FF", title:"Processed sale TXN-0040", meta:"POS · GH₵ 89.00",          time:"20 min ago"   },
  { icon:"📦", bg:"#F0FDF4", title:"Updated product stock",    meta:"Inventory · Milo 400g +12", time:"1 hr ago"     },
  { icon:"🔑", bg:"#FDF4FF", title:"Signed in",                meta:"Login · Kumasi Central",    time:"Today, 6:40am"},
  { icon:"🖥️", bg:"#EFF6FF", title:"Processed sale TXN-0035", meta:"POS · GH₵ 312.00",         time:"Yesterday"    },
  { icon:"👤", bg:"#FFFBEB", title:"Added new customer",       meta:"Customers · Abena Osei",    time:"2 days ago"   },
  { icon:"📦", bg:"#F0FDF4", title:"Restocked inventory",      meta:"Inventory · +24 units",     time:"3 days ago"   },
  { icon:"🔑", bg:"#FDF4FF", title:"Signed in",                meta:"Login · Kumasi Central",    time:"3 days ago"   },
];

const getPwStrength = pw => {
  if (!pw) return { score:0, label:"", cls:"" };
  let s = 0;
  if (pw.length >= 8)          s++;
  if (/[A-Z]/.test(pw))        s++;
  if (/[0-9]/.test(pw))        s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (s<=1) return { score:s, label:"Weak",   cls:"weak"   };
  if (s<=2) return { score:s, label:"Fair",   cls:"fair"   };
  return          { score:s, label:"Strong", cls:"strong" };
};

export default function ProfilePage({ user, onLogout }) {
  const name     = user?.name     || "Alex Mensah";
  const role     = user?.role     || "Admin";
  const initials = user?.initials || "AM";
  const color    = ROLE_COLOR[role] || "#1A6B4A";

  const { dark, setDark } = useTheme();
  const [tab, setTab] = useState("personal");

  const [personal, setPersonal] = useState({
    firstName: name.split(" ")[0] || "Alex",
    lastName:  name.split(" ")[1] || "Mensah",
    email:     "alex.mensah@swiftpos.gh",
    phone:     "0241234567",
    store:     "Kumasi Central Branch",
    username:  (name.split(" ")[0] || "alex").toLowerCase(),
  });
  const [pErr, setPErr] = useState({});

  const [pw, setPw]     = useState({ current:"", newPw:"", confirm:"" });
  const [showPw, setShowPw] = useState({ current:false, newPw:false, confirm:false });
  const [pwErr, setPwErr]   = useState({});

  const [prefs, setPrefs] = useState({
    darkMode:false, notifications:true, sound:false,
    autoLogout:true, language:"en", currency:"GHS", printer:"default",
  });

  const [toast, setToast] = useState(null);
  const T = msg => { setToast(msg); setTimeout(()=>setToast(null), 2500); };

  const upd = (setter,errSetter) => (k,v) => {
    setter(p=>({...p,[k]:v}));
    if(errSetter) errSetter(p=>({...p,[k]:""}));
  };
  const updP  = upd(setPersonal, setPErr);
  const updPw = upd(setPw, setPwErr);

  const savePersonal = () => {
    const e = {};
    if (!personal.firstName.trim()) e.firstName = "Required";
    if (!personal.lastName.trim())  e.lastName  = "Required";
    if (!personal.email.trim())     e.email     = "Required";
    else if (!/\S+@\S+\.\S+/.test(personal.email)) e.email = "Invalid email";
    if (!personal.phone.trim())     e.phone     = "Required";
    if (Object.keys(e).length) { setPErr(e); return; }
    setPErr({}); T("✓ Profile updated successfully");
  };

  const savePw = () => {
    const e = {};
    if (!pw.current)         e.current = "Enter your current password";
    if (!pw.newPw)           e.newPw   = "Required";
    else if (pw.newPw.length < 6) e.newPw = "At least 6 characters";
    if (!pw.confirm)         e.confirm = "Required";
    else if (pw.confirm !== pw.newPw) e.confirm = "Passwords do not match";
    if (Object.keys(e).length) { setPwErr(e); return; }
    setPwErr({}); setPw({current:"",newPw:"",confirm:""}); T("✓ Password changed");
  };

  const strength = getPwStrength(pw.newPw);

  const EyeBtn = ({ field }) => (
    <button type="button"
      style={{position:"absolute",right:12,background:"none",border:"none",cursor:"pointer",color:"var(--text-3)",display:"flex",padding:4}}
      onClick={() => setShowPw(p=>({...p,[field]:!p[field]}))}>
      <Ic d={showPw[field] ? I.eyeOff : I.eye} />
    </button>
  );

  const TABS = [
    { id:"personal", label:"Personal",   icon:I.user     },
    { id:"security", label:"Security",   icon:I.lock     },
    { id:"prefs",    label:"Preferences",icon:I.settings },
    { id:"activity", label:"Activity",   icon:I.activity },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="prof-wrap">

        {/* Hero */}
        <div className="prof-hero">
          <div className="prof-hero-band" style={{ background:color }} />
          <div className="prof-hero-body">
            <div className="prof-hero-left">
              <div className="prof-avatar-wrap">
                <div className="prof-avatar" style={{ background:color }}>{initials}</div>
                <div className="prof-avatar-edit" onClick={()=>T("📷 Photo upload coming soon")}>
                  <Ic d={I.check} size={10}/>
                </div>
              </div>
              <div className="prof-hero-info">
                <div className="prof-hero-name">{personal.firstName} {personal.lastName}</div>
                <div className="prof-hero-meta">
                  <span className={`prof-role-badge ${ROLE_CLASS[role]}`}>
                    {ROLE_ICON[role]} {role}
                  </span>
                  <span className="prof-hero-sub">{personal.store}</span>
                </div>
              </div>
            </div>
            <div className="prof-hero-stats">
              {[{val:"84",lbl:"Sales Today"},{val:"1,240",lbl:"Total Sales"},{val:"34",lbl:"Days Active"}].map(s=>(
                <div className="prof-hero-stat" key={s.lbl}>
                  <div className="prof-hero-stat-val">{s.val}</div>
                  <div className="prof-hero-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="prof-tabs">
          {TABS.map(t=>(
            <button key={t.id}
              className={`prof-tab ${tab===t.id?"active":""}`}
              onClick={()=>setTab(t.id)}>
              <Ic d={t.icon} size={14}/>{t.label}
            </button>
          ))}
        </div>

        {/* ── PERSONAL ── */}
        {tab==="personal" && (
          <div className="prof-card">
            <div className="prof-card-header">
              <div className="prof-card-title"><Ic d={I.user}/>Personal Information</div>
            </div>
            <div className="prof-card-body">
              <div className="prof-form-grid">
                {[
                  { key:"firstName", label:"First Name *", icon:I.user,  placeholder:"First name",        err:pErr.firstName },
                  { key:"lastName",  label:"Last Name *",  icon:I.user,  placeholder:"Last name",         err:pErr.lastName  },
                  { key:"email",     label:"Email *",      icon:I.mail,  placeholder:"you@example.com",   err:pErr.email, type:"email" },
                  { key:"phone",     label:"Phone *",      icon:I.phone, placeholder:"0241234567",        err:pErr.phone, type:"tel"   },
                  { key:"username",  label:"Username",     icon:I.shield,placeholder:"username",          hint:"Used to sign in to SwiftPOS" },
                  { key:"store",     label:"Store / Branch",icon:I.store,placeholder:"Branch name" },
                ].map(f=>(
                  <div className="prof-field" key={f.key}>
                    <span className="prof-label">{f.label}</span>
                    <div className="prof-input-wrap">
                      <span className="prof-input-icon"><Ic d={f.icon}/></span>
                      <input className={`prof-input ${f.err?"err":""}`}
                        type={f.type||"text"} placeholder={f.placeholder}
                        value={personal[f.key]}
                        onChange={e=>updP(f.key, f.key==="username" ? e.target.value.toLowerCase() : e.target.value)} />
                    </div>
                    {f.err  && <span className="prof-field-err"><Ic d={I.alert} size={12}/>{f.err}</span>}
                    {f.hint && <span className="prof-input-hint">{f.hint}</span>}
                  </div>
                ))}
                <div className="prof-field prof-field-full">
                  <span className="prof-label">Role</span>
                  <div className="prof-input-wrap">
                    <span className="prof-input-icon"><Ic d={I.shield}/></span>
                    <input className="prof-input" value={role} disabled />
                  </div>
                  <span className="prof-input-hint">Role can only be changed by an Administrator</span>
                </div>
              </div>
            </div>
            <div className="prof-card-footer">
              <span style={{fontSize:12,color:"var(--text-3)"}}>* Required fields</span>
              <div style={{display:"flex",gap:10}}>
                <button className="btn-cancel-prof" onClick={()=>setPErr({})}>Reset</button>
                <button className="btn-save" onClick={savePersonal}>
                  <Ic d={I.check}/> Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── SECURITY ── */}
        {tab==="security" && (
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div className="prof-card">
              <div className="prof-card-header">
                <div className="prof-card-title"><Ic d={I.lock}/> Change Password</div>
              </div>
              <div className="prof-card-body">
                <div className="prof-form-grid">
                  {/* Current */}
                  <div className="prof-field prof-field-full">
                    <span className="prof-label">Current Password</span>
                    <div className="prof-input-wrap">
                      <span className="prof-input-icon"><Ic d={I.lock}/></span>
                      <input className={`prof-input ${pwErr.current?"err":""}`}
                        type={showPw.current?"text":"password"}
                        placeholder="Enter current password"
                        value={pw.current} onChange={e=>updPw("current",e.target.value)} />
                      <EyeBtn field="current"/>
                    </div>
                    {pwErr.current && <span className="prof-field-err"><Ic d={I.alert} size={12}/>{pwErr.current}</span>}
                  </div>
                  {/* New */}
                  <div className="prof-field">
                    <span className="prof-label">New Password</span>
                    <div className="prof-input-wrap">
                      <span className="prof-input-icon"><Ic d={I.lock}/></span>
                      <input className={`prof-input ${pwErr.newPw?"err":""}`}
                        type={showPw.newPw?"text":"password"}
                        placeholder="Create new password"
                        value={pw.newPw} onChange={e=>updPw("newPw",e.target.value)} />
                      <EyeBtn field="newPw"/>
                    </div>
                    {pw.newPw && (
                      <>
                        <div className="pw-bars">
                          {[0,1,2,3].map(i=><div key={i} className={`pw-bar ${i<strength.score?strength.cls:""}`}/>)}
                        </div>
                        <span className={`pw-lbl ${strength.cls}`}>{strength.label} password</span>
                      </>
                    )}
                    {pwErr.newPw && <span className="prof-field-err"><Ic d={I.alert} size={12}/>{pwErr.newPw}</span>}
                  </div>
                  {/* Confirm */}
                  <div className="prof-field">
                    <span className="prof-label">Confirm New Password</span>
                    <div className="prof-input-wrap">
                      <span className="prof-input-icon"><Ic d={I.lock}/></span>
                      <input className={`prof-input ${pwErr.confirm?"err":""}`}
                        type={showPw.confirm?"text":"password"}
                        placeholder="Repeat new password"
                        value={pw.confirm} onChange={e=>updPw("confirm",e.target.value)} />
                      <EyeBtn field="confirm"/>
                    </div>
                    {pwErr.confirm && <span className="prof-field-err"><Ic d={I.alert} size={12}/>{pwErr.confirm}</span>}
                  </div>
                </div>
              </div>
              <div className="prof-card-footer">
                <span style={{fontSize:12,color:"var(--text-3)"}}>Use 8+ characters with letters, numbers and symbols.</span>
                <button className="btn-save" onClick={savePw}>
                  <Ic d={I.check}/> Update Password
                </button>
              </div>
            </div>

            {/* Session */}
            <div className="prof-card">
              <div className="prof-card-header">
                <div className="prof-card-title"><Ic d={I.shield}/> Active Session</div>
              </div>
              <div style={{padding:"16px 22px",display:"flex",alignItems:"center",gap:14}}>
                <div style={{width:40,height:40,borderRadius:10,background:"var(--surface-2)",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>💻</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13.5,fontWeight:500,color:"var(--text-1)"}}>This device</div>
                  <div style={{fontSize:12,color:"var(--text-3)",marginTop:2}}>Kumasi Central · Chrome · Signed in today at 6:40 AM</div>
                </div>
                <span style={{fontSize:11,padding:"3px 10px",borderRadius:20,background:"rgba(26,122,74,0.08)",color:"var(--success)",fontWeight:500}}>Active</span>
              </div>
            </div>
          </div>
        )}

        {/* ── PREFERENCES ── */}
        {tab==="prefs" && (
          <div className="prof-card">
            <div className="prof-card-header">
              <div className="prof-card-title"><Ic d={I.settings}/> Preferences</div>
            </div>
            <div className="pref-list">
              {/* Toggles */}
              {[
                { key:"darkMode",     icon:"🌙", bg:"#1A1916", title:"Dark Mode",      sub:"Switch to a darker colour scheme", isTheme:true },
                { key:"notifications",icon:"🔔", bg:"#EFF6FF", title:"Notifications",  sub:"Alerts for low stock and sales milestones" },
                { key:"sound",        icon:"🔊", bg:"#FDF4FF", title:"Sound Alerts",   sub:"Play a sound when a sale completes" },
                { key:"autoLogout",   icon:"⏱️", bg:"#FEF2F2", title:"Auto Logout",    sub:"Sign out after 30 minutes of inactivity" },
              ].map(p=>(
                <div className="pref-row" key={p.key}>
                  <div className="pref-left">
                    <div className="pref-icon" style={{background:p.bg}}>{p.icon}</div>
                    <div><div className="pref-title">{p.title}</div><div className="pref-sub">{p.sub}</div></div>
                  </div>
                  <label className="toggle-wrap">
                    <input type="checkbox"
                      checked={p.isTheme ? dark : prefs[p.key]}
                      onChange={e => p.isTheme ? setDark(e.target.checked) : setPrefs(f=>({...f,[p.key]:e.target.checked}))}/>
                    <div className="toggle-track"/>
                    <div className="toggle-thumb"/>
                  </label>
                </div>
              ))}
              {/* Selects */}
              {[
                { key:"language", icon:"🌐", bg:"#F0FDF4", title:"Language", sub:"Interface display language",
                  options:[{v:"en",l:"English"},{v:"tw",l:"Twi"},{v:"fr",l:"French"}] },
                { key:"currency", icon:"💱", bg:"#FFFBEB", title:"Currency", sub:"Display currency for transactions",
                  options:[{v:"GHS",l:"GHS — Ghana Cedi"},{v:"USD",l:"USD — US Dollar"}] },
                { key:"printer",  icon:"🖨️", bg:"#F9FAFB", title:"Receipt Printer", sub:"Default printer for receipts",
                  options:[{v:"default",l:"System Default"},{v:"thermal",l:"Thermal Printer"},{v:"pdf",l:"Save as PDF"}] },
              ].map(p=>(
                <div className="pref-row" key={p.key}>
                  <div className="pref-left">
                    <div className="pref-icon" style={{background:p.bg}}>{p.icon}</div>
                    <div><div className="pref-title">{p.title}</div><div className="pref-sub">{p.sub}</div></div>
                  </div>
                  <select className="pref-select" value={prefs[p.key]} onChange={e=>setPrefs(f=>({...f,[p.key]:e.target.value}))}>
                    {p.options.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div className="prof-card-footer">
              <span style={{fontSize:12,color:"var(--text-3)"}}>Changes apply immediately.</span>
              <button className="btn-save" onClick={()=>T("✓ Preferences saved")}>
                <Ic d={I.check}/> Save Preferences
              </button>
            </div>
          </div>
        )}

        {/* ── ACTIVITY ── */}
        {tab==="activity" && (
          <div className="prof-card">
            <div className="prof-card-header">
              <div className="prof-card-title"><Ic d={I.activity}/> Recent Activity</div>
              <span style={{fontSize:12,color:"var(--text-3)",fontFamily:"var(--mono)"}}>{ACTIVITY.length} entries</span>
            </div>
            <div className="activity-list">
              {ACTIVITY.map((a,i)=>(
                <div className="activity-item" key={i}>
                  <div className="act-dot" style={{background:a.bg}}>{a.icon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div className="act-title">{a.title}</div>
                    <div className="act-meta">{a.meta}</div>
                  </div>
                  <div className="act-time">{a.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Danger zone */}
        <div className="danger-zone">
          <div className="danger-header"><Ic d={I.alert} size={15}/> Danger Zone</div>
          <div className="danger-item">
            <div>
              <div className="danger-item-title">Sign out of all sessions</div>
              <div className="danger-item-sub">Log out of SwiftPOS on all devices.</div>
            </div>
            <button className="btn-danger" onClick={() => { onLogout && onLogout(); }}>
              <Ic d={I.logout} size={13}/> Sign Out All
            </button>
          </div>
          <div className="danger-item">
            <div>
              <div className="danger-item-title">Delete account</div>
              <div className="danger-item-sub">Permanently remove your account and all data. Cannot be undone.</div>
            </div>
            <button className="btn-danger" onClick={()=>T("⚠ Contact your Admin to delete the account")}>
              <Ic d={I.trash} size={13}/> Delete Account
            </button>
          </div>
        </div>

      </div>

      {toast && <div className="prof-toast">{toast}</div>}
    </>
  );
}