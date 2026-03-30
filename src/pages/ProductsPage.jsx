import { useState, useRef } from "react";

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const styles = `
  .pm-wrap {
    display: flex;
    flex-direction: column;
    gap: 20px;
    animation: pmFadeIn 0.3s ease;
  }

  @keyframes pmFadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Top bar ── */
  .pm-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  .pm-topbar-left h2 {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.3px;
    color: var(--text-1);
    margin-bottom: 2px;
  }

  .pm-topbar-left p {
    font-size: 13px;
    color: var(--text-3);
  }

  .pm-topbar-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .btn-primary {
    padding: 9px 18px;
    background: var(--accent);
    color: var(--accent-fg);
    border: none;
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 7px;
    transition: opacity var(--tr);
    white-space: nowrap;
  }
  .btn-primary:hover { opacity: 0.85; }

  .btn-secondary {
    padding: 9px 16px;
    background: var(--surface);
    color: var(--text-2);
    border: 1px solid var(--border);
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 7px;
    transition: background var(--tr), color var(--tr);
    white-space: nowrap;
  }
  .btn-secondary:hover { background: var(--surface-2); color: var(--text-1); }

  /* ── Stats row ── */
  .pm-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
  }
  @media (max-width: 900px) { .pm-stats { grid-template-columns: repeat(2,1fr); } }
  @media (max-width: 500px) { .pm-stats { grid-template-columns: 1fr; } }

  .pm-stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .pm-stat-icon {
    width: 36px; height: 36px;
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; flex-shrink: 0;
  }

  .pm-stat-info { flex: 1; min-width: 0; }
  .pm-stat-val  { font-family: var(--mono); font-size: 20px; font-weight: 600; color: var(--text-1); }
  .pm-stat-lbl  { font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.06em; margin-top: 1px; }

  /* ── Inline form panel ── */
  .pm-form-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    animation: formSlide 0.25s ease;
  }

  @keyframes formSlide {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .pm-form-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    background: var(--surface-2);
  }

  .pm-form-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-1);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .pm-form-body {
    padding: 20px;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
  }
  @media (max-width: 900px) { .pm-form-body { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 600px) { .pm-form-body { grid-template-columns: 1fr; } }

  .pm-form-body .field-full { grid-column: 1 / -1; }

  .pm-field { display: flex; flex-direction: column; gap: 5px; }

  .pm-field label {
    font-size: 11px;
    font-weight: 500;
    color: var(--text-2);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .pm-input-wrap { position: relative; display: flex; align-items: center; }
  .pm-input-icon { position: absolute; left: 12px; color: var(--text-3); pointer-events: none; display: flex; }

  .pm-input, .pm-select, .pm-textarea {
    width: 100%;
    padding: 10px 12px 10px 36px;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13.5px;
    color: var(--text-1);
    outline: none;
    transition: border-color var(--tr), box-shadow var(--tr);
    -webkit-appearance: none;
  }
  .pm-input.no-icon, .pm-select.no-icon { padding-left: 12px; }
  .pm-textarea { padding: 10px 12px; resize: vertical; min-height: 72px; font-family: var(--font); }
  .pm-input::placeholder, .pm-textarea::placeholder { color: var(--text-3); }
  .pm-input:focus, .pm-select:focus, .pm-textarea:focus {
    border-color: var(--text-1);
    background: var(--surface);
    box-shadow: 0 0 0 3px rgba(26,25,22,0.06);
  }
  [data-theme="dark"] .pm-input:focus,
  [data-theme="dark"] .pm-select:focus,
  [data-theme="dark"] .pm-textarea:focus {
    box-shadow: 0 0 0 3px rgba(238,236,234,0.06);
  }
  .pm-input.err { border-color: var(--danger); }

  .pm-field-err { font-size: 11px; color: var(--danger); display: flex; align-items: center; gap: 4px; }

  /* Emoji picker row */
  .emoji-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px; }
  .emoji-btn {
    width: 34px; height: 34px; border-radius: 8px;
    border: 1.5px solid var(--border);
    background: var(--bg);
    font-size: 16px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all var(--tr);
  }
  .emoji-btn:hover { border-color: var(--text-3); background: var(--surface); }
  .emoji-btn.active { border-color: var(--accent); background: var(--surface); box-shadow: 0 0 0 2px rgba(26,25,22,0.1); }
  [data-theme="dark"] .emoji-btn.active { box-shadow: 0 0 0 2px rgba(238,236,234,0.1); }

  /* Form footer */
  .pm-form-footer {
    padding: 14px 20px;
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: var(--surface-2);
  }

  .pm-form-footer-right { display: flex; gap: 10px; }

  .btn-cancel-form {
    padding: 9px 16px;
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13px;
    color: var(--text-2);
    cursor: pointer;
    transition: background var(--tr);
  }
  .btn-cancel-form:hover { background: var(--bg); }

  .btn-save {
    padding: 9px 20px;
    background: var(--accent);
    color: var(--accent-fg);
    border: none;
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    display: flex; align-items: center; gap: 7px;
    transition: opacity var(--tr);
  }
  .btn-save:hover { opacity: 0.85; }

  /* ── Filters bar ── */
  .pm-filters {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .pm-search-wrap {
    flex: 1;
    min-width: 200px;
    position: relative;
    display: flex;
    align-items: center;
  }
  .pm-search-icon { position: absolute; left: 12px; color: var(--text-3); pointer-events: none; display: flex; }
  .pm-search-input {
    width: 100%;
    padding: 9px 12px 9px 36px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13.5px;
    color: var(--text-1);
    outline: none;
    transition: border-color var(--tr);
  }
  .pm-search-input::placeholder { color: var(--text-3); }
  .pm-search-input:focus { border-color: var(--text-1); }

  .pm-filter-select {
    padding: 9px 12px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13px;
    color: var(--text-2);
    outline: none;
    cursor: pointer;
    transition: border-color var(--tr);
    -webkit-appearance: none;
    min-width: 130px;
  }
  .pm-filter-select:focus { border-color: var(--text-1); }

  .pm-results-count {
    font-size: 12px;
    color: var(--text-3);
    white-space: nowrap;
    font-family: var(--mono);
  }

  /* ── Table ── */
  .pm-table-wrap {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
  }

  .pm-table {
    width: 100%;
    border-collapse: collapse;
  }

  .pm-table thead tr {
    background: var(--surface-2);
    border-bottom: 1px solid var(--border);
  }

  .pm-table th {
    padding: 11px 16px;
    text-align: left;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-3);
    text-transform: uppercase;
    letter-spacing: 0.07em;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition: color var(--tr);
  }
  .pm-table th:hover { color: var(--text-1); }
  .pm-table th.sorted { color: var(--text-1); }

  .pm-table th .sort-icon { margin-left: 4px; opacity: 0.4; font-size: 10px; }
  .pm-table th.sorted .sort-icon { opacity: 1; }

  .pm-table tbody tr {
    border-bottom: 1px solid var(--border);
    transition: background var(--tr);
    animation: rowIn 0.2s ease both;
  }

  @keyframes rowIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .pm-table tbody tr:last-child { border-bottom: none; }
  .pm-table tbody tr:hover { background: var(--bg); }
  .pm-table tbody tr.editing-row { background: var(--surface-2); }

  .pm-table td {
    padding: 12px 16px;
    font-size: 13.5px;
    color: var(--text-1);
    vertical-align: middle;
  }

  /* Product cell */
  .prod-cell { display: flex; align-items: center; gap: 10px; }
  .prod-emoji-box {
    width: 36px; height: 36px; border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; flex-shrink: 0;
  }
  .prod-cell-info { min-width: 0; }
  .prod-cell-name { font-weight: 500; color: var(--text-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 180px; }
  .prod-cell-id   { font-family: var(--mono); font-size: 11px; color: var(--text-3); margin-top: 1px; }

  /* Category badge */
  .cat-badge {
    display: inline-flex;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 500;
    background: var(--surface-2);
    color: var(--text-2);
    border: 1px solid var(--border);
    white-space: nowrap;
  }

  /* Price cell */
  .price-cell { font-family: var(--mono); font-weight: 600; }

  /* Stock badge */
  .stock-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 10px;
    border-radius: 20px;
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 500;
  }
  .stock-badge.normal  { background: rgba(26,122,74,0.08);  color: var(--success); }
  .stock-badge.low     { background: rgba(160,92,0,0.1);    color: var(--warning); }
  .stock-badge.out     { background: rgba(192,57,43,0.08);  color: var(--danger); }
  [data-theme="dark"] .stock-badge.normal { background: rgba(46,204,113,0.1); }
  [data-theme="dark"] .stock-badge.low    { background: rgba(243,156,18,0.1); }
  [data-theme="dark"] .stock-badge.out    { background: rgba(224,92,74,0.1); }

  /* Barcode cell */
  .barcode-cell {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .barcode-value {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--text-2);
    letter-spacing: 0.05em;
  }

  .barcode-visual {
    display: flex;
    align-items: flex-end;
    gap: 1px;
    height: 22px;
    cursor: pointer;
    opacity: 0.6;
    transition: opacity var(--tr);
  }
  .barcode-visual:hover { opacity: 1; }

  .barcode-bar {
    width: 2px;
    background: var(--text-1);
    border-radius: 1px;
  }

  /* Action buttons */
  .pm-actions { display: flex; align-items: center; gap: 6px; }

  .action-btn {
    width: 30px; height: 30px;
    border-radius: 7px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text-2);
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all var(--tr);
    font-size: 13px;
  }
  .action-btn:hover { background: var(--surface-2); color: var(--text-1); border-color: var(--text-3); }
  .action-btn.danger:hover { background: rgba(192,57,43,0.08); color: var(--danger); border-color: rgba(192,57,43,0.3); }
  .action-btn.edit-active { background: var(--accent); color: var(--accent-fg); border-color: var(--accent); }

  /* Empty state */
  .pm-empty {
    text-align: center;
    padding: 52px 20px;
    color: var(--text-3);
  }
  .pm-empty-icon { font-size: 36px; opacity: 0.4; margin-bottom: 10px; }
  .pm-empty-text { font-size: 14px; color: var(--text-2); margin-bottom: 4px; }
  .pm-empty-sub  { font-size: 12px; color: var(--text-3); }

  /* ── Delete confirm modal ── */
  .pm-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.4);
    backdrop-filter: blur(3px);
    z-index: 200;
    display: flex; align-items: center; justify-content: center;
    animation: pmFadeIn 0.2s ease;
  }

  .pm-confirm-modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    width: 100%; max-width: 400px;
    margin: 20px;
    overflow: hidden;
    box-shadow: 0 8px 40px rgba(0,0,0,0.18);
    animation: modalPop 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }

  @keyframes modalPop {
    from { opacity: 0; transform: scale(0.95) translateY(10px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  .pm-confirm-header {
    padding: 20px 20px 16px;
    display: flex; align-items: center; gap: 12px;
  }

  .pm-confirm-danger-icon {
    width: 40px; height: 40px; border-radius: 10px;
    background: rgba(192,57,43,0.1);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    color: var(--danger);
  }

  .pm-confirm-title { font-size: 15px; font-weight: 600; color: var(--text-1); margin-bottom: 3px; }
  .pm-confirm-sub   { font-size: 13px; color: var(--text-2); line-height: 1.5; }

  .pm-confirm-product {
    margin: 0 20px 16px;
    padding: 12px 14px;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 9px;
    display: flex; align-items: center; gap: 10px;
  }

  .pm-confirm-footer {
    padding: 14px 20px;
    border-top: 1px solid var(--border);
    display: flex; gap: 10px; justify-content: flex-end;
    background: var(--surface-2);
  }

  .btn-delete-confirm {
    padding: 9px 18px;
    background: var(--danger);
    color: #fff;
    border: none;
    border-radius: 9px;
    font-family: var(--font);
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    display: flex; align-items: center; gap: 7px;
    transition: opacity var(--tr);
  }
  .btn-delete-confirm:hover { opacity: 0.88; }

  /* ── Barcode modal ── */
  .pm-barcode-modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    width: 100%; max-width: 340px;
    margin: 20px;
    overflow: hidden;
    box-shadow: 0 8px 40px rgba(0,0,0,0.18);
    animation: modalPop 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }

  .pm-barcode-modal-header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }

  .pm-barcode-modal-body {
    padding: 24px 20px;
    display: flex; flex-direction: column; align-items: center; gap: 16px;
  }

  .pm-barcode-full {
    display: flex;
    align-items: flex-end;
    gap: 1.5px;
    height: 64px;
  }

  .pm-barcode-num {
    font-family: var(--mono);
    font-size: 14px;
    font-weight: 500;
    color: var(--text-1);
    letter-spacing: 0.1em;
  }

  .pm-barcode-product-name {
    font-size: 13px;
    color: var(--text-2);
    text-align: center;
  }

  .pm-barcode-modal-footer {
    padding: 14px 20px;
    border-top: 1px solid var(--border);
    display: flex; gap: 10px;
    background: var(--surface-2);
  }

  /* Toast */
  .pm-toast {
    position: fixed;
    bottom: 24px; right: 24px;
    background: var(--text-1);
    color: var(--accent-fg);
    padding: 11px 18px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    display: flex; align-items: center; gap: 8px;
    z-index: 300;
    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    animation: toastIn 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes toastIn {
    from { opacity: 0; transform: translateY(10px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

/* ─────────────────────────────────────────
   INITIAL DATA
───────────────────────────────────────── */
const INITIAL_PRODUCTS = [
  { id:1,  name:"Milo 400g",         category:"Beverages", price:18.50, stock:24, barcode:"8001234001", emoji:"🥤", bg:"#EFF6FF", supplier:"Nestle GH",    description:"Chocolate malt drink" },
  { id:2,  name:"Nescafé 200g",      category:"Beverages", price:22.00, stock:3,  barcode:"8001234002", emoji:"☕", bg:"#FFF7ED", supplier:"Nestle GH",    description:"Instant coffee" },
  { id:3,  name:"Cowbell Milk",      category:"Dairy",     price:4.50,  stock:40, barcode:"8001234003", emoji:"🥛", bg:"#F0FDF4", supplier:"Promasidor",   description:"Powdered milk sachet" },
  { id:4,  name:"Peak Milk 170g",    category:"Dairy",     price:6.00,  stock:15, barcode:"8001234004", emoji:"🥛", bg:"#FDF4FF", supplier:"FrieslandCamp",description:"Evaporated milk" },
  { id:5,  name:"Blue Band 500g",    category:"Dairy",     price:14.00, stock:11, barcode:"8001234005", emoji:"🧈", bg:"#FFFBEB", supplier:"Unilever GH",  description:"Margarine spread" },
  { id:6,  name:"Indomie Chicken",   category:"Noodles",   price:3.50,  stock:60, barcode:"8001234006", emoji:"🍜", bg:"#FFF7ED", supplier:"De United",    description:"Instant noodles chicken" },
  { id:7,  name:"Sunlight Soap",     category:"Household", price:5.00,  stock:30, barcode:"8001234007", emoji:"🧼", bg:"#F0FDF4", supplier:"Unilever GH",  description:"Dishwashing liquid" },
  { id:8,  name:"Omo Detergent 1kg", category:"Household", price:28.00, stock:6,  barcode:"8001234008", emoji:"🧺", bg:"#FEF2F2", supplier:"Unilever GH",  description:"Washing powder" },
  { id:9,  name:"Golden Pen Bread",  category:"Bakery",    price:8.00,  stock:20, barcode:"8001234009", emoji:"🍞", bg:"#FFFBEB", supplier:"Golden Pen",   description:"Sliced white bread" },
  { id:10, name:"Rice 1kg",          category:"Grains",    price:12.00, stock:50, barcode:"8001234010", emoji:"🍚", bg:"#F9FAFB", supplier:"Local Market", description:"Long grain white rice" },
  { id:11, name:"Palm Oil 1L",       category:"Cooking",   price:22.00, stock:18, barcode:"8001234011", emoji:"🫙", bg:"#FFF7ED", supplier:"Local Market", description:"Pure palm oil" },
  { id:12, name:"Sugar 1kg",         category:"Baking",    price:8.50,  stock:35, barcode:"8001234012", emoji:"🍬", bg:"#FDF4FF", supplier:"Akosombo Ind.", description:"Refined white sugar" },
];

const CATEGORIES = ["Beverages","Dairy","Noodles","Household","Bakery","Grains","Cooking","Baking","Snacks","Canned"];
const EMOJIS     = ["🥤","☕","🥛","🧈","🍜","🧼","🧺","🍞","🍚","🫙","🍬","🍪","🥔","🐟","🍅","🌽","🎁","🧴","📦","🛒"];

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
  plus:    "M12 5v14 M5 12h14",
  search:  "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  edit:    "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  trash:   "M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
  barcode: "M4 7V4h3 M17 4h3v3 M4 17v3h3 M17 20h3v-3 M7 4v16 M17 4v16 M4 12h3 M17 12h3 M10 7v10 M14 7v10",
  check:   "M20 6L9 17l-5-5",
  x:       "M18 6L6 18 M6 6l12 12",
  alert:   "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
  tag:     "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z M7 7h.01",
  box:     "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
  dollar:  "M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  hash:    "M4 9h16 M4 15h16 M10 3L8 21 M16 3l-2 18",
  print:   "M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z",
  truck:   "M1 3h15v13H1z M16 8h4l3 3v5h-7V8z M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  sort:    "M3 6h18 M7 12h10 M10 18h4",
};

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */
const fmt     = n => `GH₵ ${Number(n).toFixed(2)}`;
const genId   = (products) => Math.max(0, ...products.map(p => p.id)) + 1;
const genBarcode = (id) => `800123${String(id).padStart(4, "0")}`;

/* Mini barcode visual */
function BarcodeVisual({ code, height = 22, onClick }) {
  const bars = code.split("").map((c, i) => ({
    w: i % 3 === 0 ? 3 : 2,
    h: height * (0.6 + (parseInt(c, 10) || 5) * 0.04),
  }));
  return (
    <div className="barcode-visual" onClick={onClick} title="Click to view full barcode">
      {bars.map((b, i) => (
        <div key={i} className="barcode-bar"
          style={{ width: b.w, height: b.h }} />
      ))}
    </div>
  );
}

/* Full barcode visual */
function FullBarcode({ code, height = 64 }) {
  const bars = (code + "0").split("").map((c, i) => ({
    w: i % 4 === 0 ? 4 : i % 2 === 0 ? 3 : 2,
    h: height * (0.5 + (parseInt(c, 10) || 5) * 0.05),
  }));
  return (
    <div className="pm-barcode-full">
      {bars.map((b, i) => (
        <div key={i} className="barcode-bar"
          style={{ width: b.w, height: b.h }} />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   EMPTY FORM
───────────────────────────────────────── */
const EMPTY_FORM = {
  name: "", category: "", price: "", stock: "",
  barcode: "", supplier: "", description: "", emoji: "📦", bg: "#F9FAFB",
};

/* ─────────────────────────────────────────
   PRODUCTS PAGE
───────────────────────────────────────── */
export default function ProductsPage() {
  const [products, setProducts]   = useState(INITIAL_PRODUCTS);
  const [search, setSearch]       = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterStock, setFilterStock] = useState("All");
  const [sortKey, setSortKey]     = useState("id");
  const [sortDir, setSortDir]     = useState("asc");
  const [showForm, setShowForm]   = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [barcodeTarget, setBarcodeTarget] = useState(null);
  const [toast, setToast]         = useState(null);

  const formRef = useRef(null);

  /* ── Toast ── */
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  /* ── Sort ── */
  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  /* ── Filtered + sorted list ── */
  const visible = products
    .filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.category.toLowerCase().includes(search.toLowerCase()) ||
                          p.barcode.includes(search) ||
                          p.supplier.toLowerCase().includes(search.toLowerCase());
      const matchCat    = filterCat === "All"    || p.category === filterCat;
      const matchStock  = filterStock === "All"  ||
                         (filterStock === "Low"  && p.stock > 0 && p.stock <= 10) ||
                         (filterStock === "Out"  && p.stock === 0) ||
                         (filterStock === "OK"   && p.stock > 10);
      return matchSearch && matchCat && matchStock;
    })
    .sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (typeof av === "string") av = av.toLowerCase();
      if (typeof bv === "string") bv = bv.toLowerCase();
      return sortDir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });

  /* ── Stats ── */
  const totalProducts  = products.length;
  const totalValue     = products.reduce((s, p) => s + p.price * p.stock, 0);
  const lowStockCount  = products.filter(p => p.stock > 0 && p.stock <= 10).length;
  const outStockCount  = products.filter(p => p.stock === 0).length;

  /* ── Form helpers ── */
  const updateForm = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setFormErrors(e => ({ ...e, [key]: "" }));
  };

  const validateForm = () => {
    const e = {};
    if (!form.name.trim())      e.name     = "Required";
    if (!form.category)         e.category = "Required";
    if (!form.price || isNaN(form.price) || +form.price <= 0) e.price = "Enter a valid price";
    if (!form.stock  || isNaN(form.stock) || +form.stock < 0) e.stock = "Enter a valid quantity";
    if (!form.barcode.trim())   e.barcode  = "Required";
    return e;
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormErrors({});
    setShowForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const openEditForm = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name, category: product.category,
      price: String(product.price), stock: String(product.stock),
      barcode: product.barcode, supplier: product.supplier || "",
      description: product.description || "",
      emoji: product.emoji, bg: product.bg,
    });
    setFormErrors({});
    setShowForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const handleSave = () => {
    const errs = validateForm();
    if (Object.keys(errs).length) { setFormErrors(errs); return; }

    if (editingId !== null) {
      setProducts(prev => prev.map(p => p.id === editingId
        ? { ...p, name: form.name, category: form.category,
            price: parseFloat(form.price), stock: parseInt(form.stock),
            barcode: form.barcode, supplier: form.supplier,
            description: form.description, emoji: form.emoji, bg: form.bg }
        : p
      ));
      showToast("✓ Product updated successfully");
    } else {
      const newId = genId(products);
      setProducts(prev => [...prev, {
        id: newId, name: form.name, category: form.category,
        price: parseFloat(form.price), stock: parseInt(form.stock),
        barcode: form.barcode || genBarcode(newId),
        supplier: form.supplier, description: form.description,
        emoji: form.emoji, bg: form.bg,
      }]);
      showToast("✓ Product added successfully");
    }

    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = () => {
    setProducts(prev => prev.filter(p => p.id !== deleteTarget.id));
    setDeleteTarget(null);
    if (editingId === deleteTarget?.id) { setShowForm(false); setEditingId(null); }
    showToast("🗑 Product deleted");
  };

  /* ── Sort header ── */
  const SortTh = ({ label, field }) => (
    <th className={sortKey === field ? "sorted" : ""} onClick={() => handleSort(field)}>
      {label}
      <span className="sort-icon">
        {sortKey === field ? (sortDir === "asc" ? "▲" : "▼") : "⇅"}
      </span>
    </th>
  );

  /* ── Stock badge ── */
  const StockBadge = ({ qty }) => {
    const cls = qty === 0 ? "out" : qty <= 10 ? "low" : "normal";
    const label = qty === 0 ? "Out of stock" : qty <= 10 ? `${qty} low` : qty;
    return <span className={`stock-badge ${cls}`}>{label}</span>;
  };

  return (
    <>
      <style>{styles}</style>
      <div className="pm-wrap">

        {/* ── Top bar ── */}
        <div className="pm-topbar">
          <div className="pm-topbar-left">
            <h2>Products</h2>
            <p>{products.length} products across {[...new Set(products.map(p => p.category))].length} categories</p>
          </div>
          <div className="pm-topbar-right">
            <button className="btn-primary" onClick={openAddForm}>
              <Ic d={ICONS.plus} /> Add Product
            </button>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="pm-stats">
          {[
            { icon:"📦", bg:"#EFF6FF", val: totalProducts,           lbl: "Total Products" },
            { icon:"💰", bg:"#F0FDF4", val: `GH₵ ${totalValue.toLocaleString("en-GH",{minimumFractionDigits:2,maximumFractionDigits:2})}`, lbl: "Inventory Value" },
            { icon:"⚠️", bg:"#FFFBEB", val: lowStockCount,            lbl: "Low Stock Items" },
            { icon:"🚫", bg:"#FEF2F2", val: outStockCount,            lbl: "Out of Stock" },
          ].map(s => (
            <div className="pm-stat-card" key={s.lbl}>
              <div className="pm-stat-icon" style={{ background: s.bg }}>{s.icon}</div>
              <div className="pm-stat-info">
                <div className="pm-stat-val">{s.val}</div>
                <div className="pm-stat-lbl">{s.lbl}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Inline form ── */}
        {showForm && (
          <div className="pm-form-panel" ref={formRef}>
            <div className="pm-form-header">
              <div className="pm-form-title">
                <Ic d={editingId ? ICONS.edit : ICONS.plus} />
                {editingId ? "Edit Product" : "Add New Product"}
              </div>
              <button className="action-btn" onClick={() => { setShowForm(false); setEditingId(null); }}>
                <Ic d={ICONS.x} />
              </button>
            </div>

            <div className="pm-form-body">

              {/* Product name */}
              <div className="pm-field">
                <label>Product name *</label>
                <div className="pm-input-wrap">
                  <span className="pm-input-icon"><Ic d={ICONS.tag} /></span>
                  <input className={`pm-input ${formErrors.name ? "err" : ""}`}
                    placeholder="e.g. Milo 400g"
                    value={form.name} onChange={e => updateForm("name", e.target.value)} />
                </div>
                {formErrors.name && <span className="pm-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.name}</span>}
              </div>

              {/* Category */}
              <div className="pm-field">
                <label>Category *</label>
                <div className="pm-input-wrap">
                  <span className="pm-input-icon"><Ic d={ICONS.sort} /></span>
                  <select className={`pm-select ${formErrors.category ? "err" : ""}`}
                    value={form.category} onChange={e => updateForm("category", e.target.value)}>
                    <option value="">Select category</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                {formErrors.category && <span className="pm-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.category}</span>}
              </div>

              {/* Supplier */}
              <div className="pm-field">
                <label>Supplier</label>
                <div className="pm-input-wrap">
                  <span className="pm-input-icon"><Ic d={ICONS.truck} /></span>
                  <input className="pm-input" placeholder="e.g. Nestle GH"
                    value={form.supplier} onChange={e => updateForm("supplier", e.target.value)} />
                </div>
              </div>

              {/* Price */}
              <div className="pm-field">
                <label>Price (GH₵) *</label>
                <div className="pm-input-wrap">
                  <span className="pm-input-icon"><Ic d={ICONS.dollar} /></span>
                  <input className={`pm-input ${formErrors.price ? "err" : ""}`}
                    type="number" min="0" step="0.01" placeholder="0.00"
                    value={form.price} onChange={e => updateForm("price", e.target.value)} />
                </div>
                {formErrors.price && <span className="pm-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.price}</span>}
              </div>

              {/* Stock */}
              <div className="pm-field">
                <label>Stock Quantity *</label>
                <div className="pm-input-wrap">
                  <span className="pm-input-icon"><Ic d={ICONS.box} /></span>
                  <input className={`pm-input ${formErrors.stock ? "err" : ""}`}
                    type="number" min="0" step="1" placeholder="0"
                    value={form.stock} onChange={e => updateForm("stock", e.target.value)} />
                </div>
                {formErrors.stock && <span className="pm-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.stock}</span>}
              </div>

              {/* Barcode */}
              <div className="pm-field">
                <label>Barcode *</label>
                <div className="pm-input-wrap">
                  <span className="pm-input-icon"><Ic d={ICONS.hash} /></span>
                  <input className={`pm-input ${formErrors.barcode ? "err" : ""}`}
                    placeholder="e.g. 8001234001"
                    value={form.barcode} onChange={e => updateForm("barcode", e.target.value)} />
                </div>
                {formErrors.barcode && <span className="pm-field-err"><Ic d={ICONS.alert} size={12}/>{formErrors.barcode}</span>}
              </div>

              {/* Description */}
              <div className="pm-field field-full">
                <label>Description</label>
                <textarea className="pm-textarea"
                  placeholder="Short product description (optional)"
                  value={form.description} onChange={e => updateForm("description", e.target.value)} />
              </div>

              {/* Emoji picker */}
              <div className="pm-field field-full">
                <label>Product icon</label>
                <div className="emoji-row">
                  {EMOJIS.map(em => (
                    <button key={em} type="button"
                      className={`emoji-btn ${form.emoji === em ? "active" : ""}`}
                      onClick={() => updateForm("emoji", em)}>
                      {em}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="pm-form-footer">
              <span style={{ fontSize:12, color:"var(--text-3)" }}>* Required fields</span>
              <div className="pm-form-footer-right">
                <button className="btn-cancel-form" onClick={() => { setShowForm(false); setEditingId(null); }}>
                  Cancel
                </button>
                <button className="btn-save" onClick={handleSave}>
                  <Ic d={ICONS.check} />
                  {editingId ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Filters ── */}
        <div className="pm-filters">
          <div className="pm-search-wrap">
            <span className="pm-search-icon"><Ic d={ICONS.search} /></span>
            <input className="pm-search-input"
              placeholder="Search by name, category, barcode or supplier…"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="pm-filter-select" value={filterCat}
            onChange={e => setFilterCat(e.target.value)}>
            <option value="All">All Categories</option>
            {[...new Set(products.map(p => p.category))].map(c =>
              <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="pm-filter-select" value={filterStock}
            onChange={e => setFilterStock(e.target.value)}>
            <option value="All">All Stock</option>
            <option value="OK">In Stock</option>
            <option value="Low">Low Stock</option>
            <option value="Out">Out of Stock</option>
          </select>
          <span className="pm-results-count">
            {visible.length} / {products.length}
          </span>
        </div>

        {/* ── Table ── */}
        <div className="pm-table-wrap">
          {visible.length === 0 ? (
            <div className="pm-empty">
              <div className="pm-empty-icon">📦</div>
              <div className="pm-empty-text">No products found</div>
              <div className="pm-empty-sub">Try adjusting your search or filters</div>
            </div>
          ) : (
            <table className="pm-table">
              <thead>
                <tr>
                  <SortTh label="Product"  field="name" />
                  <SortTh label="Category" field="category" />
                  <SortTh label="Price"    field="price" />
                  <SortTh label="Stock"    field="stock" />
                  <th>Barcode</th>
                  <SortTh label="Supplier" field="supplier" />
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((p, idx) => (
                  <tr key={p.id}
                    className={editingId === p.id ? "editing-row" : ""}
                    style={{ animationDelay: `${idx * 0.03}s` }}>

                    {/* Product */}
                    <td>
                      <div className="prod-cell">
                        <div className="prod-emoji-box" style={{ background: p.bg }}>
                          {p.emoji}
                        </div>
                        <div className="prod-cell-info">
                          <div className="prod-cell-name">{p.name}</div>
                          <div className="prod-cell-id">ID-{String(p.id).padStart(4,"0")}</div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td><span className="cat-badge">{p.category}</span></td>

                    {/* Price */}
                    <td><span className="price-cell">{fmt(p.price)}</span></td>

                    {/* Stock */}
                    <td><StockBadge qty={p.stock} /></td>

                    {/* Barcode */}
                    <td>
                      <div className="barcode-cell">
                        <span className="barcode-value">{p.barcode}</span>
                        <BarcodeVisual
                          code={p.barcode}
                          onClick={() => setBarcodeTarget(p)}
                        />
                      </div>
                    </td>

                    {/* Supplier */}
                    <td style={{ fontSize:13, color:"var(--text-2)" }}>{p.supplier || "—"}</td>

                    {/* Actions */}
                    <td>
                      <div className="pm-actions">
                        <button className={`action-btn ${editingId === p.id ? "edit-active" : ""}`}
                          title="Edit" onClick={() => openEditForm(p)}>
                          <Ic d={ICONS.edit} size={13} />
                        </button>
                        <button className="action-btn" title="View barcode"
                          onClick={() => setBarcodeTarget(p)}>
                          <Ic d={ICONS.barcode} size={13} />
                        </button>
                        <button className="action-btn danger" title="Delete"
                          onClick={() => setDeleteTarget(p)}>
                          <Ic d={ICONS.trash} size={13} />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>

      {/* ── Delete confirmation modal ── */}
      {deleteTarget && (
        <div className="pm-overlay" onClick={e => { if(e.target===e.currentTarget) setDeleteTarget(null); }}>
          <div className="pm-confirm-modal">
            <div className="pm-confirm-header">
              <div className="pm-confirm-danger-icon">
                <Ic d={ICONS.trash} size={18} />
              </div>
              <div>
                <div className="pm-confirm-title">Delete product?</div>
                <div className="pm-confirm-sub">This action cannot be undone.</div>
              </div>
            </div>
            <div className="pm-confirm-product">
              <div style={{ width:36, height:36, borderRadius:8, background:deleteTarget.bg,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>
                {deleteTarget.emoji}
              </div>
              <div>
                <div style={{ fontSize:14, fontWeight:600, color:"var(--text-1)" }}>{deleteTarget.name}</div>
                <div style={{ fontSize:12, color:"var(--text-3)", marginTop:2 }}>
                  {deleteTarget.category} · {fmt(deleteTarget.price)} · Stock: {deleteTarget.stock}
                </div>
              </div>
            </div>
            <div className="pm-confirm-footer">
              <button className="btn-cancel-form" onClick={() => setDeleteTarget(null)}>Cancel</button>
              <button className="btn-delete-confirm" onClick={handleDelete}>
                <Ic d={ICONS.trash} size={13} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Barcode modal ── */}
      {barcodeTarget && (
        <div className="pm-overlay" onClick={e => { if(e.target===e.currentTarget) setBarcodeTarget(null); }}>
          <div className="pm-barcode-modal">
            <div className="pm-barcode-modal-header">
              <span style={{ fontSize:14, fontWeight:600, color:"var(--text-1)" }}>Barcode</span>
              <button className="action-btn" onClick={() => setBarcodeTarget(null)}>
                <Ic d={ICONS.x} size={13} />
              </button>
            </div>
            <div className="pm-barcode-modal-body">
              <FullBarcode code={barcodeTarget.barcode} />
              <div className="pm-barcode-num">{barcodeTarget.barcode}</div>
              <div className="pm-barcode-product-name">
                {barcodeTarget.emoji} {barcodeTarget.name}
              </div>
            </div>
            <div className="pm-barcode-modal-footer">
              <button className="btn-secondary" style={{ flex:1 }} onClick={() => window.print()}>
                <Ic d={ICONS.print} /> Print
              </button>
              <button className="btn-primary" style={{ flex:1 }} onClick={() => setBarcodeTarget(null)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toast ── */}
      {toast && (
        <div className="pm-toast">
          {toast}
        </div>
      )}
    </>
  );
}