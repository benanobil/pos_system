import { useState } from "react";

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const styles = `
  .cust-wrap {
    display: flex;
    flex-direction: column;
    gap: 20px;
    animation: custFade 0.3s ease;
  }

  @keyframes custFade {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Top bar ── */
  .cust-topbar {
    display: flex; align-items: center;
    justify-content: space-between; flex-wrap: wrap; gap: 12px;
  }
  .cust-topbar-left h2 {
    font-size: 20px; font-weight: 600;
    letter-spacing: -0.3px; color: var(--text-1); margin-bottom: 2px;
  }
  .cust-topbar-left p { font-size: 13px; color: var(--text-3); }
  .cust-topbar-right  { display: flex; align-items: center; gap: 10px; }

  .btn-primary {
    padding: 9px 16px; background: var(--accent); color: var(--accent-fg);
    border: none; border-radius: 9px; font-family: var(--font);
    font-size: 13px; font-weight: 600; cursor: pointer;
    display: flex; align-items: center; gap: 7px;
    transition: opacity var(--tr); white-space: nowrap;
  }
  .btn-primary:hover { opacity: 0.85; }

  .btn-secondary {
    padding: 9px 14px; background: var(--surface); color: var(--text-2);
    border: 1px solid var(--border); border-radius: 9px;
    font-family: var(--font); font-size: 13px; font-weight: 500;
    cursor: pointer; display: flex; align-items: center; gap: 7px;
    transition: background var(--tr), color var(--tr);
  }
  .btn-secondary:hover { background: var(--surface-2); color: var(--text-1); }

  /* ── Stats ── */
  .cust-stats {
    display: grid; grid-template-columns: repeat(4,1fr); gap: 14px;
  }
  @media (max-width: 900px) { .cust-stats { grid-template-columns: repeat(2,1fr); } }
  @media (max-width: 500px) { .cust-stats { grid-template-columns: 1fr; } }

  .cust-stat {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 16px 18px;
    display: flex; align-items: center; gap: 14px;
    animation: statIn 0.4s ease both;
    transition: box-shadow var(--tr), transform var(--tr);
  }
  .cust-stat:hover { box-shadow: var(--shadow); transform: translateY(-1px); }
  .cust-stat:nth-child(1) { animation-delay: 0.05s; }
  .cust-stat:nth-child(2) { animation-delay: 0.10s; }
  .cust-stat:nth-child(3) { animation-delay: 0.15s; }
  .cust-stat:nth-child(4) { animation-delay: 0.20s; }

  @keyframes statIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .cust-stat-icon {
    width: 38px; height: 38px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 17px; flex-shrink: 0;
  }
  .cust-stat-info { flex: 1; min-width: 0; }
  .cust-stat-val  { font-family: var(--mono); font-size: 22px; font-weight: 600; color: var(--text-1); line-height: 1; }
  .cust-stat-lbl  { font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.06em; margin-top: 3px; }

  /* ── Main layout ── */
  .cust-main {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 18px;
    align-items: start;
  }
  @media (max-width: 1050px) { .cust-main { grid-template-columns: 1fr; } }

  /* ── Left: list ── */
  .cust-list-panel { display: flex; flex-direction: column; gap: 14px; }

  /* Filters */
  .cust-filters { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

  .cust-search-wrap {
    flex: 1; min-width: 200px;
    position: relative; display: flex; align-items: center;
  }
  .cust-search-icon { position: absolute; left: 12px; color: var(--text-3); pointer-events: none; display: flex; }
  .cust-search-input {
    width: 100%; padding: 9px 12px 9px 36px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 9px; font-family: var(--font); font-size: 13px;
    color: var(--text-1); outline: none; transition: border-color var(--tr);
  }
  .cust-search-input::placeholder { color: var(--text-3); }
  .cust-search-input:focus { border-color: var(--text-1); }

  .cust-filter-select {
    padding: 9px 12px; background: var(--surface);
    border: 1px solid var(--border); border-radius: 9px;
    font-family: var(--font); font-size: 12.5px; color: var(--text-2);
    outline: none; cursor: pointer; -webkit-appearance: none; min-width: 130px;
  }

  .cust-count { font-size: 12px; color: var(--text-3); font-family: var(--mono); white-space: nowrap; }

  /* Customer cards list */
  .cust-list {
    display: flex; flex-direction: column; gap: 8px;
  }

  .cust-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 14px 16px;
    display: flex; align-items: center; gap: 14px;
    cursor: pointer;
    transition: all var(--tr);
    animation: cardIn 0.3s ease both;
  }
  .cust-card:hover { border-color: var(--text-3); box-shadow: var(--shadow-sm); }
  .cust-card.active { border-color: var(--accent); background: var(--surface-2); }

  @keyframes cardIn {
    from { opacity: 0; transform: translateX(-6px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  /* Avatar */
  .cust-avatar {
    width: 44px; height: 44px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; font-weight: 700; color: #fff;
    flex-shrink: 0; position: relative;
  }

  .cust-avatar-online {
    position: absolute; bottom: 1px; right: 1px;
    width: 10px; height: 10px; border-radius: 50%;
    background: var(--success);
    border: 2px solid var(--surface);
  }

  .cust-card-info { flex: 1; min-width: 0; }
  .cust-card-name { font-size: 13.5px; font-weight: 600; color: var(--text-1); margin-bottom: 2px; }
  .cust-card-meta {
    display: flex; align-items: center; gap: 6px;
    font-size: 11px; color: var(--text-3);
  }
  .cust-meta-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--border); }

  .cust-card-right { text-align: right; flex-shrink: 0; }
  .cust-card-spent { font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--text-1); }
  .cust-card-visits { font-size: 11px; color: var(--text-3); margin-top: 2px; }

  .cust-loyalty-pill {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 8px; border-radius: 20px;
    font-size: 10px; font-weight: 600;
    margin-top: 4px;
  }
  .loyalty-gold     { background: rgba(202,138,4,0.12);  color: #92600A; }
  .loyalty-silver   { background: rgba(100,116,139,0.12); color: #475569; }
  .loyalty-bronze   { background: rgba(180,83,9,0.12);   color: #92400E; }
  .loyalty-standard { background: rgba(100,116,139,0.08); color: var(--text-3); }
  [data-theme="dark"] .loyalty-gold     { background: rgba(202,138,4,0.15); color: #F5C400; }
  [data-theme="dark"] .loyalty-silver   { background: rgba(148,163,184,0.15); color: #94A3B8; }
  [data-theme="dark"] .loyalty-bronze   { background: rgba(251,146,60,0.15); color: #FB923C; }
  [data-theme="dark"] .loyalty-standard { background: rgba(148,163,184,0.1); color: var(--text-3); }

  /* Empty */
  .cust-empty {
    text-align: center; padding: 52px 20px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; color: var(--text-3);
  }
  .cust-empty-icon { font-size: 36px; opacity: 0.4; margin-bottom: 10px; }

  /* ── Right: profile panel ── */
  .cust-profile-panel {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; overflow: hidden;
    position: sticky; top: 20px;
    animation: profileIn 0.3s ease;
  }

  @keyframes profileIn {
    from { opacity: 0; transform: translateX(10px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  /* Profile header band */
  .cust-profile-band {
    height: 72px; position: relative;
  }

  .cust-profile-avatar-wrap {
    position: absolute; bottom: -22px; left: 20px;
  }

  .cust-profile-avatar {
    width: 56px; height: 56px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; font-weight: 700; color: #fff;
    border: 3px solid var(--surface);
  }

  .cust-profile-body { padding: 28px 20px 16px; }

  .cust-profile-name { font-size: 17px; font-weight: 700; color: var(--text-1); letter-spacing: -0.3px; margin-bottom: 3px; }
  .cust-profile-id   { font-family: var(--mono); font-size: 11px; color: var(--text-3); margin-bottom: 10px; }

  .cust-profile-badges { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px; }

  .profile-badge {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 10px; border-radius: 20px;
    font-size: 11px; font-weight: 500;
    border: 1px solid var(--border);
    background: var(--bg); color: var(--text-2);
  }

  /* Contact info */
  .cust-profile-contact { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }

  .contact-row {
    display: flex; align-items: center; gap: 10px;
    font-size: 12.5px; color: var(--text-2);
  }
  .contact-icon { color: var(--text-3); display: flex; flex-shrink: 0; }
  .contact-val  { color: var(--text-1); }

  /* Divider */
  .cust-divider { height: 1px; background: var(--border); margin: 14px 0; }

  /* Loyalty section */
  .cust-loyalty-section { margin-bottom: 14px; }

  .cust-loyalty-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 10px;
  }

  .cust-loyalty-title { font-size: 12px; font-weight: 600; color: var(--text-1); text-transform: uppercase; letter-spacing: 0.06em; }

  .cust-points-big {
    font-family: var(--mono); font-size: 28px; font-weight: 700;
    color: var(--text-1); letter-spacing: -1px;
  }
  .cust-points-label { font-size: 11px; color: var(--text-3); margin-top: 1px; }

  .cust-points-bar-wrap {
    height: 6px; background: var(--border);
    border-radius: 3px; overflow: hidden; margin: 8px 0 4px;
  }
  .cust-points-bar { height: 100%; border-radius: 3px; background: var(--accent); transition: width 0.6s ease; }

  .cust-points-next { font-size: 11px; color: var(--text-3); display: flex; justify-content: space-between; }

  /* Stats grid */
  .cust-mini-stats {
    display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px;
  }

  .cust-mini-stat {
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 9px; padding: 10px 12px;
  }
  .cust-mini-val { font-family: var(--mono); font-size: 16px; font-weight: 700; color: var(--text-1); }
  .cust-mini-lbl { font-size: 10px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.05em; margin-top: 2px; }

  /* Purchase history */
  .cust-history-title { font-size: 12px; font-weight: 600; color: var(--text-1); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 10px; }

  .cust-history-list { display: flex; flex-direction: column; gap: 0; }

  .cust-history-item {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 0;
    border-bottom: 1px solid var(--border);
    transition: background var(--tr);
  }
  .cust-history-item:last-child { border-bottom: none; }

  .hist-txn-icon {
    width: 30px; height: 30px; border-radius: 8px; flex-shrink: 0;
    background: var(--surface-2);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
  }

  .hist-txn-info { flex: 1; min-width: 0; }
  .hist-txn-id   { font-family: var(--mono); font-size: 11px; color: var(--text-1); font-weight: 500; }
  .hist-txn-date { font-size: 10px; color: var(--text-3); margin-top: 1px; }

  .hist-txn-amount {
    font-family: var(--mono); font-size: 12px; font-weight: 600;
    color: var(--text-1); flex-shrink: 0;
  }

  .hist-txn-badge {
    font-size: 9px; font-weight: 600; padding: 2px 6px;
    border-radius: 20px; flex-shrink: 0;
    text-transform: uppercase; letter-spacing: 0.04em;
  }
  .hbadge-cash  { background: rgba(26,122,74,0.08);  color: var(--success); }
  .hbadge-momo  { background: rgba(37,99,235,0.08);  color: #2563EB; }
  [data-theme="dark"] .hbadge-cash { background: rgba(46,204,113,0.1); }
  [data-theme="dark"] .hbadge-momo { background: rgba(96,165,250,0.1); color: #60A5FA; }

  /* No selection */
  .cust-no-selection {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; padding: 52px 20px;
    text-align: center; color: var(--text-3);
  }
  .cust-no-sel-icon { font-size: 36px; opacity: 0.35; margin-bottom: 10px; }
  .cust-no-sel-text { font-size: 13px; color: var(--text-2); margin-bottom: 4px; }
  .cust-no-sel-sub  { font-size: 12px; color: var(--text-3); }

  /* ── Add/Edit customer modal ── */
  .cust-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.42); backdrop-filter: blur(3px);
    z-index: 200; display: flex; align-items: center; justify-content: center;
    animation: custFade 0.2s ease;
  }

  .cust-modal {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; width: 100%; max-width: 480px; margin: 20px;
    overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.18);
    animation: modalPop 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }

  @keyframes modalPop {
    from { opacity: 0; transform: scale(0.96) translateY(8px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  .cust-modal-header {
    padding: 16px 20px; border-bottom: 1px solid var(--border);
    background: var(--surface-2);
    display: flex; align-items: center; justify-content: space-between;
  }
  .cust-modal-title { font-size: 15px; font-weight: 600; color: var(--text-1); display: flex; align-items: center; gap: 8px; }

  .cust-modal-body { padding: 20px; display: flex; flex-direction: column; gap: 14px; }

  .cust-modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  .modal-field { display: flex; flex-direction: column; gap: 5px; }
  .modal-field.full { grid-column: 1 / -1; }
  .modal-label { font-size: 11px; font-weight: 500; color: var(--text-2); text-transform: uppercase; letter-spacing: 0.05em; }

  .modal-input-wrap { position: relative; display: flex; align-items: center; }
  .modal-input-icon { position: absolute; left: 12px; color: var(--text-3); pointer-events: none; display: flex; }

  .modal-input, .modal-select {
    width: 100%; padding: 10px 12px 10px 36px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 9px; font-family: var(--font); font-size: 13.5px;
    color: var(--text-1); outline: none;
    transition: border-color var(--tr), box-shadow var(--tr);
    -webkit-appearance: none;
  }
  .modal-input.no-icon { padding-left: 12px; }
  .modal-input::placeholder { color: var(--text-3); }
  .modal-input:focus, .modal-select:focus {
    border-color: var(--text-1);
    box-shadow: 0 0 0 3px rgba(26,25,22,0.06);
  }
  [data-theme="dark"] .modal-input:focus,
  [data-theme="dark"] .modal-select:focus {
    box-shadow: 0 0 0 3px rgba(238,236,234,0.06);
  }
  .modal-input.err { border-color: var(--danger); }
  .modal-field-err { font-size: 11px; color: var(--danger); display: flex; align-items: center; gap: 4px; }

  .cust-modal-footer {
    padding: 14px 20px; border-top: 1px solid var(--border);
    display: flex; gap: 10px; justify-content: flex-end;
    background: var(--surface-2);
  }

  .btn-cancel-modal {
    padding: 9px 16px; background: transparent;
    border: 1px solid var(--border); border-radius: 9px;
    font-family: var(--font); font-size: 13px; color: var(--text-2);
    cursor: pointer; transition: background var(--tr);
  }
  .btn-cancel-modal:hover { background: var(--bg); }

  /* ── Delete confirm ── */
  .cust-confirm-modal {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; width: 100%; max-width: 380px; margin: 20px;
    overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.18);
    animation: modalPop 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }

  .confirm-header {
    padding: 20px; display: flex; align-items: center; gap: 12px;
  }
  .confirm-danger-icon {
    width: 40px; height: 40px; border-radius: 10px;
    background: rgba(192,57,43,0.1); color: var(--danger);
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .confirm-title { font-size: 15px; font-weight: 600; color: var(--text-1); margin-bottom: 3px; }
  .confirm-sub   { font-size: 13px; color: var(--text-2); }

  .confirm-footer {
    padding: 14px 20px; border-top: 1px solid var(--border);
    display: flex; gap: 10px; justify-content: flex-end;
    background: var(--surface-2);
  }

  .btn-delete {
    padding: 9px 16px; background: var(--danger); color: #fff;
    border: none; border-radius: 9px; font-family: var(--font);
    font-size: 13px; font-weight: 600; cursor: pointer;
    display: flex; align-items: center; gap: 7px;
    transition: opacity var(--tr);
  }
  .btn-delete:hover { opacity: 0.88; }

  /* Toast */
  .cust-toast {
    position: fixed; bottom: 24px; right: 24px;
    background: var(--text-1); color: var(--accent-fg);
    padding: 10px 18px; border-radius: 10px;
    font-size: 13px; font-weight: 500;
    display: flex; align-items: center; gap: 8px;
    z-index: 300; box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    animation: toastPop 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes toastPop {
    from { opacity: 0; transform: translateY(10px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

const AVATAR_COLORS = [
  "#1A6B4A","#1D4ED8","#7C3AED","#BE185D",
  "#B45309","#0F766E","#C2410C","#1E40AF",
];

const TIER_NEXT = { standard: { label:"Bronze", pts: 200 }, bronze: { label:"Silver", pts: 500 }, silver: { label:"Gold", pts: 1000 }, gold: { label:"Gold ★", pts: 9999 } };

/* ─────────────────────────────────────────
   ICONS
───────────────────────────────────────── */
const Ic = ({ d, size = 15 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d={d} />
  </svg>
);

const ICONS = {
  search:  "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  plus:    "M12 5v14 M5 12h14",
  user:    "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  mail:    "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
  phone:   "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
  map:     "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  star:    "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  edit:    "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  trash:   "M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
  check:   "M20 6L9 17l-5-5",
  x:       "M18 6L6 18 M6 6l12 12",
  alert:   "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
  calendar:"M3 4h18v18H3z M16 2v4 M8 2v4 M3 10h18",
  receipt: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
};

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */
const fmt = n => `GH₵ ${Number(n).toFixed(2)}`;
const initials = c => `${c.firstName[0]}${c.lastName[0]}`.toUpperCase();
const fullName = c => `${c.firstName} ${c.lastName}`;
const genId = customers => `CST-${String(Math.max(0, ...customers.map(c => parseInt(c.id.split("-")[1]))) + 1).padStart(3, "0")}`;

const TIER_CONFIG = {
  gold:     { label:"Gold",     cls:"loyalty-gold",     icon:"🥇" },
  silver:   { label:"Silver",   cls:"loyalty-silver",   icon:"🥈" },
  bronze:   { label:"Bronze",   cls:"loyalty-bronze",   icon:"🥉" },
  standard: { label:"Standard", cls:"loyalty-standard", icon:"⭐" },
};

const getTier = pts => pts >= 1000 ? "gold" : pts >= 500 ? "silver" : pts >= 200 ? "bronze" : "standard";

const EMPTY_FORM = { firstName:"", lastName:"", phone:"", email:"", address:"" };

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function CustomersPage({ customers = [], setCustomers }) {
  const [search, setSearch]       = useState("");
  const [filterTier, setFilterTier] = useState("All");
  const [sortKey, setSortKey]     = useState("lastName");
  const [selectedId, setSelectedId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast]         = useState(null);

  const selected = customers.find(c => c.id === selectedId) ||
                   (customers.length > 0 ? customers[0] : null);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  /* ── Filter + sort ── */
  const visible = customers
    .filter(c => {
      const name = fullName(c).toLowerCase();
      const ms = name.includes(search.toLowerCase()) ||
                 (c.phone || "").includes(search) ||
                 (c.email || "").toLowerCase().includes(search.toLowerCase()) ||
                 c.id.toLowerCase().includes(search.toLowerCase());
      const mt = filterTier === "All" || c.tier === filterTier;
      return ms && mt;
    })
    .sort((a, b) => {
      if (sortKey === "spent")   return b.totalSpent - a.totalSpent;
      if (sortKey === "points")  return b.points - a.points;
      if (sortKey === "visits")  return b.visits - a.visits;
      if (sortKey === "recent")  return a.lastVisit.localeCompare(b.lastVisit);
      return fullName(a).localeCompare(fullName(b));
    });

  /* ── Stats ── */
  const totalSpent = customers.reduce((s, c) => s + c.totalSpent, 0);
  const goldCount  = customers.filter(c => c.tier === "gold").length;
  const avgVisits  = customers.length > 0
    ? Math.round(customers.reduce((s, c) => s + c.visits, 0) / customers.length)
    : 0;

  /* ── Form ── */
  const updateForm = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setFormErrors(e => ({ ...e, [key]: "" }));
  };

  const validateForm = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim())  e.lastName  = "Required";
    if (!form.phone.trim())     e.phone     = "Required";
    else if (form.phone.length < 10) e.phone = "Enter a valid phone number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    return e;
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormErrors({});
    setShowModal(true);
  };

  const openEdit = (c) => {
    setEditingId(c.id);
    setForm({ firstName: c.firstName, lastName: c.lastName, phone: c.phone, email: c.email, address: c.address });
    setFormErrors({});
    setShowModal(true);
  };

  const handleSave = () => {
    const errs = validateForm();
    if (Object.keys(errs).length) { setFormErrors(errs); return; }

    if (editingId) {
      setCustomers(prev => prev.map(c => c.id === editingId
        ? { ...c, ...form } : c));
      showToast("✓ Customer updated");
    } else {
      const color = AVATAR_COLORS[customers.length % AVATAR_COLORS.length];
      const newC = {
        id: genId(customers), ...form,
        joinDate: new Date().toLocaleDateString("en-GH", { month:"short", day:"numeric", year:"numeric" }),
        points: 0, tier: "standard",
        totalSpent: 0, visits: 0, lastVisit: "Never",
        color, history: [],
      };
      setCustomers(prev => [...prev, newC]);
      setSelectedId(newC.id);
      showToast("✓ Customer added");
    }
    setShowModal(false);
  };

  const handleDelete = () => {
    setCustomers(prev => prev.filter(c => c.id !== deleteTarget.id));
    if (selectedId === deleteTarget.id) setSelectedId(null);
    setDeleteTarget(null);
    showToast("🗑 Customer removed");
  };

  /* ── Points progress ── */
  const pointsProgress = (c) => {
    const next = TIER_NEXT[c.tier];
    if (c.tier === "gold") return 100;
    return Math.min((c.points / next.pts) * 100, 100);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="cust-wrap">

        {/* Top bar */}
        <div className="cust-topbar">
          <div className="cust-topbar-left">
            <h2>Customers</h2>
            <p>{customers.length} registered customers · loyalty programme active</p>
          </div>
          <div className="cust-topbar-right">
            <button className="btn-primary" onClick={openAdd}>
              <Ic d={ICONS.plus} /> Add Customer
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="cust-stats">
          {[
            { icon:"👥", bg:"#EFF6FF", val: customers.length,    lbl:"Total Customers" },
            { icon:"💰", bg:"#F0FDF4", val: `GH₵ ${(totalSpent/1000).toFixed(1)}k`, lbl:"Total Revenue" },
            { icon:"🥇", bg:"#FFFBEB", val: goldCount,            lbl:"Gold Members" },
            { icon:"🔄", bg:"#FDF4FF", val: avgVisits,            lbl:"Avg. Visits" },
          ].map(s => (
            <div className="cust-stat" key={s.lbl}>
              <div className="cust-stat-icon" style={{ background: s.bg }}>{s.icon}</div>
              <div className="cust-stat-info">
                <div className="cust-stat-val">{s.val}</div>
                <div className="cust-stat-lbl">{s.lbl}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main layout */}
        <div className="cust-main">

          {/* Left: customer list */}
          <div className="cust-list-panel">

            {/* Filters */}
            <div className="cust-filters">
              <div className="cust-search-wrap">
                <span className="cust-search-icon"><Ic d={ICONS.search} /></span>
                <input className="cust-search-input"
                  placeholder="Search name, phone, email or ID…"
                  value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <select className="cust-filter-select" value={filterTier}
                onChange={e => setFilterTier(e.target.value)}>
                <option value="All">All Tiers</option>
                <option value="gold">Gold</option>
                <option value="silver">Silver</option>
                <option value="bronze">Bronze</option>
                <option value="standard">Standard</option>
              </select>
              <select className="cust-filter-select" value={sortKey}
                onChange={e => setSortKey(e.target.value)}>
                <option value="lastName">Name A–Z</option>
                <option value="spent">Top Spenders</option>
                <option value="points">Most Points</option>
                <option value="visits">Most Visits</option>
              </select>
              <span className="cust-count">{visible.length}/{customers.length}</span>
            </div>

            {/* List */}
            {visible.length === 0 ? (
              <div className="cust-empty">
                <div className="cust-empty-icon">👥</div>
                <div style={{ fontSize:14, color:"var(--text-2)", marginBottom:6 }}>
                  {customers.length === 0
                    ? "No customers yet"
                    : "No customers match your search"}
                </div>
                <div style={{ fontSize:12, color:"var(--text-3)" }}>
                  {customers.length === 0
                    ? "Customers are created automatically when you enter a name on the POS screen."
                    : "Try adjusting your search or filter."}
                </div>
              </div>
            ) : (
              <div className="cust-list">
                {visible.map((c, idx) => {
                  const tier = TIER_CONFIG[c.tier];
                  return (
                    <div key={c.id}
                      className={`cust-card ${selectedId === c.id ? "active" : ""}`}
                      style={{ animationDelay: `${idx * 0.04}s` }}
                      onClick={() => setSelectedId(c.id)}>

                      {/* Avatar */}
                      <div className="cust-avatar" style={{ background: c.color }}>
                        {initials(c)}
                        {c.lastVisit === "Today" && <div className="cust-avatar-online" />}
                      </div>

                      {/* Info */}
                      <div className="cust-card-info">
                        <div className="cust-card-name">{fullName(c)}</div>
                        <div className="cust-card-meta">
                          <span>{c.id}</span>
                          <span className="cust-meta-dot" />
                          <span>{c.phone}</span>
                          <span className="cust-meta-dot" />
                          <span>{c.lastVisit}</span>
                        </div>
                        <span className={`cust-loyalty-pill ${tier.cls}`}>
                          {tier.icon} {tier.label}
                        </span>
                      </div>

                      {/* Right */}
                      <div className="cust-card-right">
                        <div className="cust-card-spent">{fmt(c.totalSpent)}</div>
                        <div className="cust-card-visits">{c.visits} visits</div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: profile panel */}
          {selected ? (
            <div className="cust-profile-panel" key={selected.id}>
              {/* Band */}
              <div className="cust-profile-band" style={{ background: selected.color }}>
                <div className="cust-profile-avatar-wrap">
                  <div className="cust-profile-avatar" style={{ background: selected.color }}>
                    {initials(selected)}
                  </div>
                </div>
                {/* Edit / Delete icons top right */}
                <div style={{ position:"absolute", top:10, right:14, display:"flex", gap:6 }}>
                  <button onClick={() => openEdit(selected)}
                    style={{ width:28,height:28,borderRadius:7,border:"1px solid rgba(255,255,255,0.3)",
                      background:"rgba(255,255,255,0.15)",color:"#fff",cursor:"pointer",
                      display:"flex",alignItems:"center",justifyContent:"center" }}>
                    <Ic d={ICONS.edit} size={13} />
                  </button>
                  <button onClick={() => setDeleteTarget(selected)}
                    style={{ width:28,height:28,borderRadius:7,border:"1px solid rgba(255,255,255,0.3)",
                      background:"rgba(255,255,255,0.15)",color:"#fff",cursor:"pointer",
                      display:"flex",alignItems:"center",justifyContent:"center" }}>
                    <Ic d={ICONS.trash} size={13} />
                  </button>
                </div>
              </div>

              <div className="cust-profile-body">
                <div className="cust-profile-name">{fullName(selected)}</div>
                <div className="cust-profile-id">{selected.id}</div>

                {/* Badges */}
                <div className="cust-profile-badges">
                  <span className={`cust-loyalty-pill ${TIER_CONFIG[selected.tier].cls}`}
                    style={{ padding:"4px 10px", fontSize:11 }}>
                    {TIER_CONFIG[selected.tier].icon} {TIER_CONFIG[selected.tier].label} Member
                  </span>
                  <span className="profile-badge">
                    <Ic d={ICONS.calendar} size={11} /> Since {selected.joinDate}
                  </span>
                </div>

                {/* Contact */}
                <div className="cust-profile-contact">
                  {[
                    { icon: ICONS.phone, val: selected.phone },
                    { icon: ICONS.mail,  val: selected.email || "—" },
                    { icon: ICONS.map,   val: selected.address || "—" },
                  ].map((r, i) => (
                    <div className="contact-row" key={i}>
                      <span className="contact-icon"><Ic d={r.icon} size={13} /></span>
                      <span className="contact-val">{r.val}</span>
                    </div>
                  ))}
                </div>

                <div className="cust-divider" />

                {/* Loyalty points */}
                <div className="cust-loyalty-section">
                  <div className="cust-loyalty-header">
                    <span className="cust-loyalty-title">Loyalty Points</span>
                    <span style={{ fontSize:11, color:"var(--text-3)" }}>
                      Next: {TIER_NEXT[selected.tier].label}
                    </span>
                  </div>
                  <div className="cust-points-big">{selected.points.toLocaleString()}</div>
                  <div className="cust-points-label">points earned</div>
                  <div className="cust-points-bar-wrap">
                    <div className="cust-points-bar" style={{ width:`${pointsProgress(selected)}%` }} />
                  </div>
                  <div className="cust-points-next">
                    <span>{selected.points} pts</span>
                    <span>{selected.tier === "gold" ? "Max tier reached 🎉" : `${TIER_NEXT[selected.tier].pts} pts`}</span>
                  </div>
                </div>

                <div className="cust-divider" />

                {/* Mini stats */}
                <div className="cust-mini-stats">
                  {[
                    { val: fmt(selected.totalSpent), lbl:"Total Spent" },
                    { val: selected.visits,           lbl:"Total Visits" },
                    { val: fmt(selected.totalSpent / Math.max(selected.visits,1)), lbl:"Avg. Basket" },
                    { val: selected.lastVisit,        lbl:"Last Visit" },
                  ].map(s => (
                    <div className="cust-mini-stat" key={s.lbl}>
                      <div className="cust-mini-val" style={{ fontSize: s.val.length > 8 ? 12 : 16 }}>{s.val}</div>
                      <div className="cust-mini-lbl">{s.lbl}</div>
                    </div>
                  ))}
                </div>

                <div className="cust-divider" />

                {/* Purchase history */}
                <div className="cust-history-title">Purchase History</div>
                <div className="cust-history-list">
                  {selected.history.length === 0 ? (
                    <div style={{ fontSize:12, color:"var(--text-3)", padding:"10px 0" }}>No purchases yet</div>
                  ) : selected.history.map(h => (
                    <div className="cust-history-item" key={h.txn}>
                      <div className="hist-txn-icon">🧾</div>
                      <div className="hist-txn-info">
                        <div className="hist-txn-id">{h.txn}</div>
                        <div className="hist-txn-date">{h.date}</div>
                      </div>
                      <span className={`hist-txn-badge hbadge-${h.method}`}>
                        {h.method === "momo" ? "MoMo" : "Cash"}
                      </span>
                      <div className="hist-txn-amount">{fmt(h.amount)}</div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          ) : (
            <div className="cust-no-selection">
              <div className="cust-no-sel-icon">👤</div>
              <div className="cust-no-sel-text">No customer selected</div>
              <div className="cust-no-sel-sub">Click a customer from the list to view their profile</div>
            </div>
          )}

        </div>
      </div>

      {/* ── Add/Edit modal ── */}
      {showModal && (
        <div className="cust-overlay" onClick={e=>{if(e.target===e.currentTarget)setShowModal(false);}}>
          <div className="cust-modal">
            <div className="cust-modal-header">
              <div className="cust-modal-title">
                <Ic d={editingId ? ICONS.edit : ICONS.plus} />
                {editingId ? "Edit Customer" : "Add New Customer"}
              </div>
              <button style={{ width:28,height:28,borderRadius:7,border:"1px solid var(--border)",
                background:"transparent",color:"var(--text-2)",cursor:"pointer",
                display:"flex",alignItems:"center",justifyContent:"center" }}
                onClick={() => setShowModal(false)}>
                <Ic d={ICONS.x} size={13} />
              </button>
            </div>
            <div className="cust-modal-body">
              <div className="cust-modal-grid">
                {/* First name */}
                <div className="modal-field">
                  <span className="modal-label">First Name *</span>
                  <div className="modal-input-wrap">
                    <span className="modal-input-icon"><Ic d={ICONS.user} /></span>
                    <input className={`modal-input ${formErrors.firstName?"err":""}`}
                      placeholder="e.g. Ama"
                      value={form.firstName} onChange={e=>updateForm("firstName",e.target.value)} />
                  </div>
                  {formErrors.firstName && <span className="modal-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.firstName}</span>}
                </div>

                {/* Last name */}
                <div className="modal-field">
                  <span className="modal-label">Last Name *</span>
                  <div className="modal-input-wrap">
                    <span className="modal-input-icon"><Ic d={ICONS.user} /></span>
                    <input className={`modal-input ${formErrors.lastName?"err":""}`}
                      placeholder="e.g. Boateng"
                      value={form.lastName} onChange={e=>updateForm("lastName",e.target.value)} />
                  </div>
                  {formErrors.lastName && <span className="modal-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.lastName}</span>}
                </div>

                {/* Phone */}
                <div className="modal-field">
                  <span className="modal-label">Phone *</span>
                  <div className="modal-input-wrap">
                    <span className="modal-input-icon"><Ic d={ICONS.phone} /></span>
                    <input className={`modal-input ${formErrors.phone?"err":""}`}
                      placeholder="e.g. 0241234567" type="tel"
                      value={form.phone} onChange={e=>updateForm("phone",e.target.value)} />
                  </div>
                  {formErrors.phone && <span className="modal-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.phone}</span>}
                </div>

                {/* Email */}
                <div className="modal-field">
                  <span className="modal-label">Email</span>
                  <div className="modal-input-wrap">
                    <span className="modal-input-icon"><Ic d={ICONS.mail} /></span>
                    <input className={`modal-input ${formErrors.email?"err":""}`}
                      placeholder="e.g. ama@gmail.com" type="email"
                      value={form.email} onChange={e=>updateForm("email",e.target.value)} />
                  </div>
                  {formErrors.email && <span className="modal-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.email}</span>}
                </div>

                {/* Address */}
                <div className="modal-field full">
                  <span className="modal-label">Address</span>
                  <div className="modal-input-wrap">
                    <span className="modal-input-icon"><Ic d={ICONS.map} /></span>
                    <input className="modal-input"
                      placeholder="e.g. Kumasi, Ashanti"
                      value={form.address} onChange={e=>updateForm("address",e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
            <div className="cust-modal-footer">
              <button className="btn-cancel-modal" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSave}>
                <Ic d={ICONS.check} />
                {editingId ? "Save Changes" : "Add Customer"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete confirm ── */}
      {deleteTarget && (
        <div className="cust-overlay" onClick={e=>{if(e.target===e.currentTarget)setDeleteTarget(null);}}>
          <div className="cust-confirm-modal">
            <div className="confirm-header">
              <div className="confirm-danger-icon"><Ic d={ICONS.trash} size={18}/></div>
              <div>
                <div className="confirm-title">Remove customer?</div>
                <div className="confirm-sub">
                  {fullName(deleteTarget)} and all their data will be permanently removed.
                </div>
              </div>
            </div>
            <div className="confirm-footer">
              <button className="btn-cancel-modal" onClick={()=>setDeleteTarget(null)}>Cancel</button>
              <button className="btn-delete" onClick={handleDelete}>
                <Ic d={ICONS.trash} size={13}/> Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <div className="cust-toast">{toast}</div>}
    </>
  );
}