import { useState } from "react";
import Dashboard      from "./Dashboard";
import POSScreen      from "./POSScreen";
//import ProductsPage   from "./ProductsPage";
import InventoryPage  from "./InventoryPage";
import CustomersPage  from "./CustomersPage";
import ReportsPage    from "./ReportsPage";
import ReceiptsPage   from "./ReceiptsPage";
import ProfilePage    from "./ProfilePage";
import { ThemeContext, AppContext } from "../components/AppContext";

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:           #F5F4F0;
    --surface:      #FFFFFF;
    --surface-2:    #F0EFE9;
    --border:       #E2E0DA;
    --text-1:       #1A1916;
    --text-2:       #6B6860;
    --text-3:       #9B9890;
    --accent:       #1A1916;
    --accent-fg:    #FFFFFF;
    --accent-soft:  #EEECEA;
    --danger:       #C0392B;
    --success:      #1A7A4A;
    --warning:      #A05C00;
    --sidebar-w:    240px;
    --sidebar-w-sm: 64px;
    --topbar-h:     60px;
    --font:         'DM Sans', sans-serif;
    --mono:         'DM Mono', monospace;
    --radius:       12px;
    --shadow:       0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.07);
    --shadow-sm:    0 1px 2px rgba(0,0,0,0.05);
    --tr:           200ms cubic-bezier(0.4,0,0.2,1);
  }

  [data-theme="dark"] {
    --bg:           #111110;
    --surface:      #1C1C1A;
    --surface-2:    #242422;
    --border:       #2E2E2B;
    --text-1:       #EEECEA;
    --text-2:       #8C8A84;
    --text-3:       #5A5955;
    --accent:       #EEECEA;
    --accent-fg:    #111110;
    --accent-soft:  #2A2A28;
    --danger:       #E05C4A;
    --success:      #2ECC71;
    --warning:      #F39C12;
    --shadow:       0 1px 3px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.4);
    --shadow-sm:    0 1px 2px rgba(0,0,0,0.2);
  }

  html, body, #root {
    height: 100%;
    font-family: var(--font);
    background: var(--bg);
    color: var(--text-1);
  }

  /* ── Shell ── */
  .shell {
    display: flex;
    height: 100vh;
    overflow: hidden;
    transition: background var(--tr);
  }

  /* ── Sidebar ── */
  .sidebar {
    width: var(--sidebar-w);
    height: 100vh;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    transition: width var(--tr), background var(--tr), border-color var(--tr);
    overflow: hidden;
    position: relative;
    z-index: 10;
  }

  .sidebar.collapsed { width: var(--sidebar-w-sm); }

  /* Brand */
  .sidebar-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 16px;
    height: var(--topbar-h);
    border-bottom: 1px solid var(--border);
    flex-shrink: 0;
    overflow: hidden;
    text-decoration: none;
  }

  .brand-logo {
    width: 32px;
    height: 32px;
    background: var(--accent);
    color: var(--accent-fg);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
    transition: background var(--tr);
  }

  .brand-text {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    white-space: nowrap;
  }

  .brand-title {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.3px;
    color: var(--text-1);
    line-height: 1.2;
  }

  .brand-sub {
    font-size: 10px;
    color: var(--text-3);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* Nav sections */
  .sidebar-nav {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 12px 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    scrollbar-width: none;
  }

  .sidebar-nav::-webkit-scrollbar { display: none; }

  .nav-section-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-3);
    padding: 8px 10px 4px;
    white-space: nowrap;
    overflow: hidden;
    transition: opacity var(--tr);
  }

  .sidebar.collapsed .nav-section-label { opacity: 0; }

  /* Nav item */
  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 10px;
    border-radius: 9px;
    cursor: pointer;
    border: none;
    background: transparent;
    width: 100%;
    text-align: left;
    font-family: var(--font);
    font-size: 13.5px;
    font-weight: 400;
    color: var(--text-2);
    transition: background var(--tr), color var(--tr);
    white-space: nowrap;
    overflow: hidden;
    position: relative;
  }

  .nav-item:hover {
    background: var(--surface-2);
    color: var(--text-1);
  }

  .nav-item.active {
    background: var(--accent-soft);
    color: var(--text-1);
    font-weight: 500;
  }

  [data-theme="dark"] .nav-item.active {
    background: var(--accent-soft);
  }

  .nav-item-icon {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 7px;
    flex-shrink: 0;
    font-size: 15px;
    transition: background var(--tr);
  }

  .nav-item.active .nav-item-icon {
    background: var(--accent);
    color: var(--accent-fg);
  }

  .nav-item-label { flex: 1; overflow: hidden; text-overflow: ellipsis; }

  .nav-item-badge {
    font-family: var(--mono);
    font-size: 10px;
    font-weight: 500;
    background: var(--danger);
    color: #fff;
    padding: 1px 6px;
    border-radius: 20px;
    flex-shrink: 0;
  }

  .nav-divider {
    height: 1px;
    background: var(--border);
    margin: 6px 4px;
    flex-shrink: 0;
  }

  /* Sidebar footer */
  .sidebar-footer {
    border-top: 1px solid var(--border);
    padding: 12px 8px;
    flex-shrink: 0;
    overflow: hidden;
  }

  .user-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 9px;
    cursor: pointer;
    transition: background var(--tr);
    overflow: hidden;
  }

  .user-card:hover { background: var(--surface-2); }

  .user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--accent);
    color: var(--accent-fg);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    flex-shrink: 0;
  }

  .user-info { overflow: hidden; flex: 1; }

  .user-name {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-1);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .user-role {
    font-size: 11px;
    color: var(--text-3);
    white-space: nowrap;
  }

  /* Collapse toggle */
  .collapse-btn {
    position: absolute;
    bottom: 90px;
    right: -13px;
    width: 26px;
    height: 26px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--text-2);
    font-size: 12px;
    transition: background var(--tr), transform var(--tr);
    z-index: 20;
    box-shadow: var(--shadow-sm);
  }

  .collapse-btn:hover { background: var(--surface-2); }
  .sidebar.collapsed .collapse-btn { transform: rotate(180deg); }

  /* ── Main area ── */
  .main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
  }

  /* Topbar */
  .topbar {
    height: var(--topbar-h);
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    flex-shrink: 0;
    gap: 16px;
    transition: background var(--tr), border-color var(--tr);
  }

  .topbar-left { display: flex; flex-direction: column; gap: 1px; }

  .topbar-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-1);
    letter-spacing: -0.2px;
  }

  .topbar-breadcrumb {
    font-size: 11px;
    color: var(--text-3);
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .icon-btn {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    border: 1px solid var(--border);
    background: transparent;
    cursor: pointer;
    color: var(--text-2);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background var(--tr), color var(--tr);
    font-size: 15px;
    position: relative;
    font-family: var(--font);
  }

  .icon-btn:hover { background: var(--surface-2); color: var(--text-1); }

  .notif-dot {
    position: absolute;
    top: 7px; right: 7px;
    width: 7px; height: 7px;
    background: var(--danger);
    border-radius: 50%;
    border: 1.5px solid var(--surface);
  }

  /* Page content */
  .page-content {
    flex: 1;
    overflow-y: auto;
    padding: 28px 28px;
    background: var(--bg);
    transition: background var(--tr);
  }

  /* Placeholder page cards */
  .page-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 400px;
    gap: 14px;
    color: var(--text-3);
    text-align: center;
    animation: fadeIn 0.3s ease;
  }

  .placeholder-icon {
    font-size: 40px;
    opacity: 0.5;
  }

  .placeholder-title {
    font-size: 18px;
    font-weight: 500;
    color: var(--text-2);
  }

  .placeholder-sub {
    font-size: 13px;
    color: var(--text-3);
    max-width: 280px;
    line-height: 1.6;
  }

  .placeholder-badge {
    font-size: 11px;
    padding: 4px 12px;
    border: 1px dashed var(--border);
    border-radius: 20px;
    color: var(--text-3);
    font-family: var(--mono);
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Mobile overlay */
  .sidebar-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.4);
    z-index: 9;
    backdrop-filter: blur(2px);
  }

  @media (max-width: 768px) {
    .sidebar {
      position: fixed;
      top: 0; left: 0;
      height: 100vh;
      transform: translateX(-100%);
      transition: transform var(--tr), width var(--tr);
      width: var(--sidebar-w) !important;
      z-index: 100;
    }
    .sidebar.mobile-open { transform: translateX(0); }
    .sidebar-overlay.visible { display: block; }
    .collapse-btn { display: none; }
    .mobile-menu-btn { display: flex !important; }
  }

  .mobile-menu-btn {
    display: none;
    width: 36px; height: 36px;
    border-radius: 9px;
    border: 1px solid var(--border);
    background: transparent;
    cursor: pointer;
    color: var(--text-2);
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-family: var(--font);
  }
`;

/* ─────────────────────────────────────────
   ICONS
───────────────────────────────────────── */
const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d={d} />
  </svg>
);

const Icons = {
  dashboard:   "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  pos:         "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M9 7h6 M9 11h6 M9 15h4",
 // products:    "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
  inventory:   "M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",
  customers:   "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  reports:     "M18 20V10 M12 20V4 M6 20v-6",
  receipts:    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
  profile:     "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  logout:      "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
  sun:         "M12 1v2 M12 21v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M1 12h2 M21 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42 M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
  moon:        "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
  bell:        "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0",
  search:      "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  chevronLeft: "M15 18l-6-6 6-6",
  menu:        "M3 12h18 M3 6h18 M3 18h18",
  chevRight:   "M9 18l6-6-6-6",
};

/* ─────────────────────────────────────────
   NAV CONFIG  (role-gated)
───────────────────────────────────────── */
const NAV = [
  {
    section: "Main",
    items: [
      { id: "dashboard", label: "Dashboard",    icon: "dashboard", roles: ["Admin","Manager"] },
      { id: "pos",       label: "Sales",   icon: "pos",       roles: ["Admin","Manager","Cashier"], badge: null },
    ],
  },
  {
    section: "Management",
    items: [
      //{ id: "products",  label: "Products",     icon: "products",  roles: ["Admin","Manager"] },
      { id: "inventory", label: "Inventory",    icon: "inventory", roles: ["Admin","Manager"] },
      { id: "customers", label: "Customers",    icon: "customers", roles: ["Admin","Manager","Cashier"] },
    ],
  },
  {
    section: "Reports",
    items: [
      { id: "reports",   label: "Sales Reports",icon: "reports",   roles: ["Admin","Manager"] },
      { id: "receipts",  label: "Receipts",     icon: "receipts",  roles: ["Admin","Manager","Cashier"] },
    ],
  },
];

const PAGE_META = {
  dashboard: { title: "Dashboard",     breadcrumb: "Home / Dashboard",     icon: "📊" },
  pos:       { title: "Sales",    breadcrumb: "Home / POS",            icon: "🖥️" },
  //products:  { title: "Products",      breadcrumb: "Management / Products", icon: "📦" },
  inventory: { title: "Inventory",     breadcrumb: "Management / Inventory",icon: "🗃️" },
  customers: { title: "Customers",     breadcrumb: "Management / Customers",icon: "👥" },
  reports:   { title: "Sales Reports", breadcrumb: "Reports / Sales",       icon: "📈" },
  receipts:  { title: "Receipts",      breadcrumb: "Reports / Receipts",    icon: "🧾" },
  profile:   { title: "My Profile",    breadcrumb: "Account / Profile",     icon: "👤" },
};

/* ─────────────────────────────────────────
   PLACEHOLDER PAGE
───────────────────────────────────────── */
function PlaceholderPage({ id }) {
  const meta = PAGE_META[id] || { title: id, icon: "🔧" };
  return (
    <div className="page-placeholder">
      <div className="placeholder-icon">{meta.icon}</div>
      <div className="placeholder-title">{meta.title}</div>
      <div className="placeholder-sub">
        This screen is coming up next. The layout and navigation are ready — just need to plug in the content.
      </div>
      <div className="placeholder-badge">/{id}</div>
    </div>
  );
}

/* ─────────────────────────────────────────
   LAYOUT  (the main export)
───────────────────────────────────────── */
export default function Layout({
  user = { name: "Alex Mensah", role: "Admin", initials: "AM" },
  activePage: externalPage,
  onNavigate,
  onLogout,
  children,
  // Shared data from App.jsx
  products = [],
  transactions = [],
  customers = [],
  setProducts,
  setCustomers,
  onSaleComplete,
}) {
  const [dark, setDark]         = useState(false);

  const [showNotif, setShowNotif]   = useState(false);
  const [readNotifIds, setReadNotifIds] = useState(new Set());

  // Build notifications dynamically from real data
  const buildNotifications = () => {
    const notifs = [];

    // Low-stock alerts from live product data (threshold: 5 units)
    products
      .filter(p => p.stock > 0 && p.stock <= 5)
      .forEach((p, i) => {
        notifs.push({
          id: `low-${p.id}`,
          icon: "⚠️", bg: "#FFFBEB",
          title: "Low stock alert",
          sub: `${p.name} — only ${p.stock} unit${p.stock === 1 ? "" : "s"} left`,
          time: "Now",
        });
      });

    // Out-of-stock alerts
    products
      .filter(p => p.stock === 0)
      .forEach(p => {
        notifs.push({
          id: `out-${p.id}`,
          icon: "🚫", bg: "#FEF2F2",
          title: "Out of stock",
          sub: `${p.name} — no units remaining`,
          time: "Now",
        });
      });

    // Recent sale notifications (last 5 transactions)
    transactions.slice(0, 5).forEach(t => {
      notifs.push({
        id: `txn-${t.id}`,
        icon: "🧾", bg: "#EFF6FF",
        title: "New sale completed",
        sub: `${t.id} · GH₵${t.amount.toFixed(2)} via ${t.method === "cash" ? "Cash" : "MoMo"}`,
        time: t.time,
      });
    });

    // New customer notifications (last 3)
    customers.slice(0, 3).forEach(c => {
      notifs.push({
        id: `cust-${c.id}`,
        icon: "👤", bg: "#FDF4FF",
        title: "New customer",
        sub: `${c.name} added to customers`,
        time: c.joinDate,
      });
    });

    return notifs.map(n => ({ ...n, unread: !readNotifIds.has(n.id) }));
  };

  const notifications = buildNotifications();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePage, setActivePage] = useState(externalPage || "dashboard");

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () =>
    setReadNotifIds(new Set(notifications.map(n => n.id)));
  const markOneRead = (id) =>
    setReadNotifIds(prev => new Set([...prev, id]));

  const navigate = (id) => {
    setActivePage(id);
    setMobileOpen(false);
    if (onNavigate) onNavigate(id);
  };

  const meta = PAGE_META[activePage] || { title: activePage, breadcrumb: activePage };
  const visibleNav = NAV.map(s => ({
    ...s,
    items: s.items.filter(i => i.roles.includes(user.role)),
  })).filter(s => s.items.length > 0);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <AppContext.Provider value={{ user, activePage, navigate }}>
        <style>{styles}</style>
        <div className="shell" data-theme={dark ? "dark" : "light"}>

          {/* Notification dropdown panel */}
          {showNotif && (
            <>
              <div
                style={{position:"fixed",inset:0,zIndex:399}}
                onClick={() => setShowNotif(false)}
              />
              <div className="notif-panel">
                <div className="notif-header">
                  <div className="notif-title">
                    Notifications
                    {unreadCount > 0 && (
                      <span className="notif-count-badge">{unreadCount}</span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button className="notif-mark-all" onClick={e => { e.stopPropagation(); markAllRead(); }}>
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="notif-list">
                  {notifications.length === 0 ? (
                    <div className="notif-empty">
                      <span style={{fontSize:32}}>🔔</span>
                      <span>You are all caught up!</span>
                    </div>
                  ) : notifications.map(n => (
                    <div key={n.id}
                      className={"notif-item" + (n.unread ? " unread" : "")}
                      onClick={() => markOneRead(n.id)}>
                      <div className="notif-icon" style={{background:n.bg, border:"1px solid var(--border)"}}>{n.icon}</div>
                      <div className="notif-info">
                        <div className="notif-item-title">{n.title}</div>
                        <div className="notif-item-sub">{n.sub}</div>
                        <div className="notif-item-time">🕐 {n.time}</div>
                      </div>
                      {n.unread && <div className="notif-unread-dot" />}
                    </div>
                  ))}
                </div>
                <div className="notif-footer" onClick={() => setShowNotif(false)}>
                  View all notifications →
                </div>
              </div>
            </>
          )}

          {/* Mobile overlay */}
          <div
            className={"sidebar-overlay" + (mobileOpen ? " visible" : "")}
            onClick={() => setMobileOpen(false)}
          />

          {/* ── SIDEBAR ── */}
          <aside className={"sidebar" + (collapsed ? " collapsed" : "") + (mobileOpen ? " mobile-open" : "")}>

            {/* Brand */}
            <div className="sidebar-brand">
              <div className="brand-logo">🏪</div>
              <div className="brand-text">
                <span className="brand-title">Ben's Mini Mart</span>
                <span className="brand-sub"></span>
              </div>
            </div>

            {/* Nav */}
            <nav className="sidebar-nav">
              {visibleNav.map((section, si) => (
                <div key={section.section}>
                  {si > 0 && <div className="nav-divider" />}
                  <div className="nav-section-label">{section.section}</div>
                  {section.items.map(item => (
                    <button
                      key={item.id}
                      className={"nav-item" + (activePage === item.id ? " active" : "")}
                      onClick={() => navigate(item.id)}
                      title={collapsed ? item.label : undefined}
                    >
                      <span className="nav-item-icon">
                        <Icon d={Icons[item.icon]} />
                      </span>
                      <span className="nav-item-label">{item.label}</span>
                      {item.badge && <span className="nav-item-badge">{item.badge}</span>}
                    </button>
                  ))}
                </div>
              ))}

              {/* Account section */}
              <div className="nav-divider" style={{ marginTop: "auto" }} />
              <div className="nav-section-label">Account</div>
              <button
                className={"nav-item" + (activePage === "profile" ? " active" : "")}
                onClick={() => navigate("profile")}
                title={collapsed ? "Profile" : undefined}
              >
                <span className="nav-item-icon"><Icon d={Icons.profile} /></span>
                <span className="nav-item-label">Profile</span>
              </button>
              <button
                className="nav-item"
                onClick={() => onLogout && onLogout()}
                title={collapsed ? "Logout" : undefined}
              >
                <span className="nav-item-icon"><Icon d={Icons.logout} /></span>
                <span className="nav-item-label">Logout</span>
              </button>
            </nav>

            {/* User card */}
            <div className="sidebar-footer">
              <div className="user-card">
                <div className="user-avatar">{user.initials}</div>
                <div className="user-info">
                  <div className="user-name">{user.name}</div>
                  <div className="user-role">{user.role}</div>
                </div>
              </div>
            </div>

            {/* Collapse toggle (desktop) */}
            <button className="collapse-btn" onClick={() => setCollapsed(c => !c)}>
              <Icon d={Icons.chevronLeft} size={12} />
            </button>
          </aside>

          {/* ── MAIN ── */}
          <div className="main">

            {/* Topbar */}
            <header className="topbar">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {/* Mobile menu btn */}
                <button className="mobile-menu-btn icon-btn" onClick={() => setMobileOpen(o => !o)}>
                  <Icon d={Icons.menu} />
                </button>
                <div className="topbar-left">
                  <span className="topbar-title">{meta.title}</span>
                  <span className="topbar-breadcrumb">{meta.breadcrumb}</span>
                </div>
              </div>

              <div className="topbar-actions">

                {/* Notifications */}
                <button className="icon-btn" title="Notifications"
                  onClick={() => setShowNotif(n => !n)}>
                  <Icon d={Icons.bell} />
                  {unreadCount > 0 && <span className="notif-dot" />}
                </button>
                {/* Theme toggle */}
                <button className="icon-btn" onClick={() => setDark(d => !d)} title="Toggle theme">
                  <Icon d={dark ? Icons.sun : Icons.moon} />
                </button>
              </div>
            </header>

            {/* Page content */}
            <main className="page-content" key={activePage}>
              {children ? children
                : activePage === 'dashboard' ? <Dashboard user={user} onNavigate={navigate} transactions={transactions} products={products} />
                : activePage === 'pos'       ? <POSScreen user={user} products={products} onSaleComplete={onSaleComplete} />
                //: activePage === 'products'  ? <ProductsPage products={products} setProducts={setProducts} />
                : activePage === 'inventory' ? <InventoryPage products={products} setProducts={setProducts} />
                : activePage === 'customers' ? <CustomersPage customers={customers} setCustomers={setCustomers} />
                : activePage === 'reports'   ? <ReportsPage transactions={transactions} />
                : activePage === 'receipts'  ? <ReceiptsPage transactions={transactions} />
                : activePage === 'profile'   ? <ProfilePage user={user} onLogout={onLogout} />
                : <PlaceholderPage id={activePage} />}
            </main>
          </div>

        </div>
      </AppContext.Provider>
    </ThemeContext.Provider>
  );
}