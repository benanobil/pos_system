// ─────────────────────────────────────────────────────────────
// POSScreen.jsx — Point of Sale Screen
//
// Props received from Layout (which gets them from App.jsx):
//   products        — shared product list (stock updates reflect here)
//   onSaleComplete  — called after payment; updates Dashboard,
//                     Reports, Receipts, Inventory, Customers
//   user            — logged-in user object (for cashier name)
//
// FLOW:
//   Cashier adds products → cart builds up
//   Cashier clicks Checkout → payment modal opens
//   Cashier confirms payment → handleConfirmPayment() runs
//       → onSaleComplete(saleData) called → App.jsx updates all pages
//       → success modal shown → "New Sale" resets everything
// ─────────────────────────────────────────────────────────────

import { useState, useRef, useEffect, useCallback } from "react";

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const styles = `
  .pos-screen {
    display: flex;
    height: calc(100vh - 60px);
    overflow: hidden;
    margin: -28px;
    font-family: var(--font);
    animation: posIn 0.3s ease;
  }
  @keyframes posIn { from { opacity: 0; } to { opacity: 1; } }

  /* LEFT PANEL — Cart */
  .pos-cart-panel {
    width: 420px; flex-shrink: 0;
    display: flex; flex-direction: column;
    background: var(--surface);
    border-right: 1px solid var(--border);
    height: 100%;
  }
  .pos-cart-header {
    padding: 18px 20px 14px;
    border-bottom: 1px solid var(--border); flex-shrink: 0;
  }
  .pos-cart-title-row {
    display: flex; align-items: center;
    justify-content: space-between; margin-bottom: 4px;
  }
  .pos-cart-title {
    font-size: 15px; font-weight: 600; color: var(--text-1);
    letter-spacing: -0.2px; display: flex; align-items: center; gap: 8px;
  }
  .cart-count-badge {
    font-family: var(--mono); font-size: 11px; font-weight: 500;
    background: var(--accent); color: var(--accent-fg);
    padding: 2px 8px; border-radius: 20px;
    min-width: 24px; text-align: center;
  }
  .pos-txn-id { font-family: var(--mono); font-size: 11px; color: var(--text-3); }
  .pos-clear-btn {
    font-size: 12px; color: var(--danger); background: none; border: none;
    cursor: pointer; font-family: var(--font); padding: 4px 8px;
    border-radius: 6px; transition: background var(--tr);
  }
  .pos-clear-btn:hover { background: rgba(192,57,43,0.08); }
  .pos-customer-row {
    display: flex; align-items: center; gap: 8px; margin-top: 10px;
  }
  .pos-customer-input {
    flex: 1; padding: 8px 12px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 8px; font-family: var(--font); font-size: 13px;
    color: var(--text-1); outline: none; transition: border-color var(--tr);
  }
  .pos-customer-input::placeholder { color: var(--text-3); }
  .pos-customer-input:focus { border-color: var(--text-1); }

  /* Cart items — flex:1 fills remaining vertical space */
  .pos-cart-items {
    flex: 1; overflow-y: auto; padding: 8px 0;
    scrollbar-width: thin; scrollbar-color: var(--border) transparent;
  }
  .pos-empty-cart {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    height: 100%; gap: 10px; color: var(--text-3);
  }
  .pos-empty-text { font-size: 13px; color: var(--text-3); text-align: center; line-height: 1.5; }
  .cart-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 20px; border-bottom: 1px solid var(--border);
    transition: background var(--tr); animation: itemSlide 0.2s ease;
  }
  @keyframes itemSlide {
    from { opacity: 0; transform: translateX(-8px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  .cart-item:hover { background: var(--bg); }
  .cart-item:last-child { border-bottom: none; }
  .cart-item-emoji {
    width: 36px; height: 36px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; flex-shrink: 0;
  }
  .cart-item-info { flex: 1; min-width: 0; }
  .cart-item-name {
    font-size: 13px; font-weight: 500; color: var(--text-1);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .cart-item-price { font-family: var(--mono); font-size: 11px; color: var(--text-3); margin-top: 2px; }
  .cart-item-controls { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
  .qty-btn {
    width: 26px; height: 26px; border-radius: 6px;
    border: 1px solid var(--border); background: var(--surface);
    color: var(--text-1); font-size: 14px; font-weight: 500;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: background var(--tr), border-color var(--tr);
    line-height: 1; font-family: var(--mono);
  }
  .qty-btn:hover { background: var(--bg); border-color: var(--text-3); }
  .qty-btn.remove { color: var(--danger); border-color: rgba(192,57,43,0.3); }
  .qty-btn.remove:hover { background: rgba(192,57,43,0.06); }
  .qty-value { font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--text-1); min-width: 20px; text-align: center; }
  .cart-item-total { font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--text-1); min-width: 70px; text-align: right; flex-shrink: 0; }
  .cart-item-del {
    background: none; border: none; color: var(--text-3);
    cursor: pointer; padding: 4px; border-radius: 5px;
    display: flex; align-items: center; justify-content: center;
    transition: color var(--tr), background var(--tr); font-size: 14px;
  }
  .cart-item-del:hover { color: var(--danger); background: rgba(192,57,43,0.06); }

  /* Cart footer — always pinned at the bottom */
  .pos-cart-footer {
    border-top: 1px solid var(--border); flex-shrink: 0;
    padding: 16px 20px; display: flex; flex-direction: column; gap: 10px;
  }
  .pos-totals { display: flex; flex-direction: column; gap: 6px; }
  .totals-row { display: flex; justify-content: space-between; align-items: center; font-size: 13px; }
  .totals-label { color: var(--text-2); }
  .totals-value { font-family: var(--mono); color: var(--text-1); font-weight: 500; }
  .totals-divider { height: 1px; background: var(--border); margin: 4px 0; }
  .totals-grand-label { font-size: 15px; font-weight: 600; color: var(--text-1); }
  .totals-grand-value { font-family: var(--mono); font-size: 20px; font-weight: 600; color: var(--text-1); letter-spacing: -0.5px; }
  .discount-row { display: flex; align-items: center; gap: 8px; }
  .discount-input {
    flex: 1; padding: 8px 12px; background: var(--bg);
    border: 1px solid var(--border); border-radius: 8px;
    font-family: var(--mono); font-size: 13px; color: var(--text-1);
    outline: none; transition: border-color var(--tr);
  }
  .discount-input::placeholder { color: var(--text-3); font-family: var(--font); }
  .discount-input:focus { border-color: var(--text-1); }
  .discount-label { font-size: 12px; color: var(--text-2); white-space: nowrap; }
  .btn-checkout {
    width: 100%; padding: 14px; background: var(--accent); color: var(--accent-fg);
    border: none; border-radius: 10px; font-family: var(--font);
    font-size: 15px; font-weight: 600; cursor: pointer; letter-spacing: -0.2px;
    transition: opacity var(--tr), transform var(--tr);
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .btn-checkout:hover:not(:disabled) { opacity: 0.88; }
  .btn-checkout:active:not(:disabled) { transform: scale(0.99); }
  .btn-checkout:disabled { opacity: 0.4; cursor: not-allowed; }

  /* RIGHT PANEL — Products */
  .pos-products-panel {
    flex: 1; display: flex; flex-direction: column;
    background: var(--bg); overflow: hidden;
  }
  .pos-search-bar {
    padding: 16px 20px; background: var(--surface);
    border-bottom: 1px solid var(--border);
    display: flex; gap: 10px; align-items: center; flex-shrink: 0;
  }
  .pos-search-wrap { flex: 1; position: relative; display: flex; align-items: center; }
  .pos-search-input {
    width: 100%; padding: 10px 13px 10px 14px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 10px; font-family: var(--font); font-size: 14px;
    color: var(--text-1); outline: none;
    transition: border-color var(--tr), box-shadow var(--tr);
  }
  .pos-search-input::placeholder { color: var(--text-3); }
  .pos-search-input:focus { border-color: var(--text-1); box-shadow: 0 0 0 3px rgba(26,25,22,0.06); }
  .pos-search-clear {
    position: absolute; right: 10px; background: none; border: none;
    color: var(--text-3); cursor: pointer; padding: 4px;
    display: flex; border-radius: 4px; font-size: 14px; transition: color var(--tr);
  }
  .pos-search-clear:hover { color: var(--text-1); }
  .pos-barcode-btn {
    padding: 10px 14px; background: var(--surface);
    border: 1px solid var(--border); border-radius: 10px;
    font-family: var(--font); font-size: 12px; font-weight: 500;
    color: var(--text-2); cursor: pointer;
    display: flex; align-items: center; gap: 6px;
    transition: background var(--tr), color var(--tr), border-color var(--tr);
    white-space: nowrap;
  }
  .pos-barcode-btn:hover { background: var(--bg); color: var(--text-1); }
  .pos-barcode-btn.active { background: var(--accent); color: var(--accent-fg); border-color: var(--accent); }
  .pos-cats {
    display: flex; gap: 6px; padding: 12px 20px;
    overflow-x: auto; flex-shrink: 0; scrollbar-width: none;
    background: var(--surface); border-bottom: 1px solid var(--border);
  }
  .pos-cats::-webkit-scrollbar { display: none; }
  .cat-tab {
    padding: 6px 14px; border-radius: 20px; border: 1px solid var(--border);
    background: transparent; font-family: var(--font); font-size: 12px;
    font-weight: 500; color: var(--text-2); cursor: pointer;
    white-space: nowrap; transition: all var(--tr);
  }
  .cat-tab:hover { border-color: var(--text-3); color: var(--text-1); }
  .cat-tab.active { background: var(--accent); color: var(--accent-fg); border-color: var(--accent); }
  .barcode-banner {
    margin: 12px 20px 0; padding: 10px 14px;
    background: var(--surface); border: 1px dashed var(--border);
    border-radius: 10px; display: flex; align-items: center; gap: 10px;
    font-size: 13px; color: var(--text-2);
    animation: slideDown 0.2s ease; flex-shrink: 0;
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .barcode-field {
    flex: 1; border: none; background: transparent;
    font-family: var(--mono); font-size: 14px; color: var(--text-1); outline: none;
  }
  .barcode-field::placeholder { color: var(--text-3); font-family: var(--font); }

  /* Product grid — auto columns, min 150px wide */
  .pos-products-grid {
    flex: 1; overflow-y: auto; padding: 16px 20px;
    display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px; align-content: start;
    scrollbar-width: thin; scrollbar-color: var(--border) transparent;
  }
  .product-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 14px 12px; cursor: pointer;
    transition: all var(--tr); display: flex; flex-direction: column;
    gap: 8px; position: relative; overflow: hidden;
  }
  .product-card:hover { border-color: var(--text-3); transform: translateY(-1px); box-shadow: var(--shadow); }
  .product-card:active { transform: scale(0.98); }
  .product-card.out-of-stock { opacity: 0.45; cursor: not-allowed; }
  .product-card.out-of-stock:hover { transform: none; box-shadow: none; }
  .product-card-emoji {
    width: 42px; height: 42px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center; font-size: 22px;
  }
  .product-card-name  { font-size: 13px; font-weight: 500; color: var(--text-1); line-height: 1.3; }
  .product-card-cat   { font-size: 11px; color: var(--text-3); }
  .product-card-bottom {
    display: flex; align-items: center; justify-content: space-between; margin-top: auto;
  }
  .product-card-price { font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--text-1); }
  .product-card-stock { font-size: 10px; color: var(--text-3); font-family: var(--mono); }
  .product-card-stock.low { color: var(--warning, #A05C00); }
  .product-card-stock.out { color: var(--danger); }
  /* Quantity badge shown on product card when item is in cart */
  .product-add-indicator {
    position: absolute; top: 8px; right: 8px;
    width: 20px; height: 20px; background: var(--accent); color: var(--accent-fg);
    border-radius: 50%; font-size: 12px;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--mono); font-weight: 700;
    opacity: 0; transform: scale(0.6); transition: all 0.15s ease;
  }
  .product-card.in-cart .product-add-indicator { opacity: 1; transform: scale(1); }
  .pos-no-results { grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-3); font-size: 14px; }

  /* PAYMENT MODAL */
  .pos-modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.45);
    backdrop-filter: blur(3px); z-index: 200;
    display: flex; align-items: center; justify-content: center;
    animation: fadeOverlay 0.2s ease;
  }
  @keyframes fadeOverlay { from { opacity: 0; } to { opacity: 1; } }
  .pos-modal {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; width: 100%; max-width: 460px; margin: 20px;
    box-shadow: 0 8px 40px rgba(0,0,0,0.2);
    animation: modalUp 0.25s cubic-bezier(0.34,1.56,0.64,1); overflow: hidden;
  }
  @keyframes modalUp {
    from { opacity: 0; transform: translateY(20px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  .modal-header {
    padding: 20px 24px 16px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }
  .modal-title { font-size: 16px; font-weight: 600; color: var(--text-1); letter-spacing: -0.2px; }
  .modal-close {
    width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--border);
    background: transparent; color: var(--text-2); cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background var(--tr); font-size: 16px;
  }
  .modal-close:hover { background: var(--bg); }
  .modal-body { padding: 20px 24px; display: flex; flex-direction: column; gap: 18px; }
  .amount-due-card {
    background: var(--accent); color: var(--accent-fg);
    border-radius: 12px; padding: 18px 20px;
    display: flex; justify-content: space-between; align-items: center;
  }
  .amount-due-label { font-size: 13px; opacity: 0.65; }
  .amount-due-value { font-family: var(--mono); font-size: 28px; font-weight: 600; letter-spacing: -1px; }
  .payment-method-row { display: flex; gap: 10px; }
  .payment-method-btn {
    flex: 1; padding: 12px 10px; border-radius: 10px;
    border: 1.5px solid var(--border); background: var(--bg);
    font-family: var(--font); font-size: 13px; font-weight: 500;
    color: var(--text-2); cursor: pointer; transition: all var(--tr);
    display: flex; flex-direction: column; align-items: center; gap: 6px;
  }
  .payment-method-btn:hover { border-color: var(--text-3); color: var(--text-1); }
  .payment-method-btn.active { border-color: var(--accent); background: var(--surface); color: var(--text-1); }
  .payment-method-icon { font-size: 20px; }
  .payment-method-label { font-size: 12px; }
  .cash-section { display: flex; flex-direction: column; gap: 12px; }
  .cash-input-wrap { position: relative; display: flex; align-items: center; }
  .cash-prefix { position: absolute; left: 14px; font-family: var(--mono); font-size: 14px; color: var(--text-2); font-weight: 500; pointer-events: none; }
  .cash-input {
    width: 100%; padding: 13px 14px 13px 52px;
    background: var(--bg); border: 1px solid var(--border); border-radius: 10px;
    font-family: var(--mono); font-size: 20px; font-weight: 600; color: var(--text-1);
    outline: none; transition: border-color var(--tr), box-shadow var(--tr);
  }
  .cash-input:focus { border-color: var(--text-1); box-shadow: 0 0 0 3px rgba(26,25,22,0.06); }
  .quick-cash { display: flex; gap: 8px; flex-wrap: wrap; }
  .quick-cash-btn {
    padding: 6px 12px; border-radius: 8px; border: 1px solid var(--border);
    background: var(--surface); font-family: var(--mono); font-size: 12px;
    color: var(--text-2); cursor: pointer; transition: all var(--tr);
  }
  .quick-cash-btn:hover { background: var(--bg); color: var(--text-1); border-color: var(--text-3); }
  .quick-cash-btn.exact { border-color: var(--success); color: var(--success); }
  .change-display {
    padding: 12px 16px; background: rgba(26,122,74,0.08);
    border: 1px solid rgba(26,122,74,0.2); border-radius: 10px;
    display: flex; justify-content: space-between; align-items: center; font-size: 14px;
  }
  .change-label { color: var(--success); font-weight: 500; }
  .change-value { font-family: var(--mono); font-size: 18px; font-weight: 600; color: var(--success); }
  .insufficient-display {
    padding: 12px 16px; background: rgba(192,57,43,0.08);
    border: 1px solid rgba(192,57,43,0.2); border-radius: 10px;
    font-size: 13px; color: var(--danger); text-align: center;
  }
  .momo-section { display: flex; flex-direction: column; gap: 12px; }
  .momo-field { display: flex; flex-direction: column; gap: 5px; }
  .momo-label { font-size: 11px; font-weight: 500; color: var(--text-2); text-transform: uppercase; letter-spacing: 0.05em; }
  .momo-input {
    padding: 11px 14px; background: var(--bg); border: 1px solid var(--border);
    border-radius: 10px; font-family: var(--font); font-size: 14px; color: var(--text-1);
    outline: none; transition: border-color var(--tr); width: 100%;
  }
  .momo-input::placeholder { color: var(--text-3); }
  .momo-input:focus { border-color: var(--text-1); }
  .momo-networks { display: flex; gap: 8px; }
  .momo-network-btn {
    flex: 1; padding: 8px 6px; border-radius: 8px; border: 1.5px solid var(--border);
    background: var(--bg); font-family: var(--font); font-size: 11px; font-weight: 600;
    cursor: pointer; transition: all var(--tr); color: var(--text-2);
  }
  .momo-network-btn:hover { border-color: var(--text-3); }
  .momo-network-btn.active { border-width: 2px; }
  .momo-network-btn.mtn.active  { border-color: #F5C400; background: #FFFBEB; color: #92600A; }
  .momo-network-btn.voda.active { border-color: #E02020; background: #FFF0F0; color: #B01010; }
  .momo-network-btn.airt.active { border-color: #0070D2; background: #EFF6FF; color: #1040A0; }
  .modal-footer {
    padding: 16px 24px 20px; border-top: 1px solid var(--border); display: flex; gap: 10px;
  }
  .btn-cancel {
    padding: 12px 20px; background: transparent; border: 1px solid var(--border);
    border-radius: 10px; font-family: var(--font); font-size: 14px;
    color: var(--text-2); cursor: pointer; transition: background var(--tr);
  }
  .btn-cancel:hover { background: var(--bg); }
  .btn-confirm-pay {
    flex: 1; padding: 12px; background: var(--accent); color: var(--accent-fg);
    border: none; border-radius: 10px; font-family: var(--font);
    font-size: 14px; font-weight: 600; cursor: pointer; transition: opacity var(--tr);
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .btn-confirm-pay:hover:not(:disabled) { opacity: 0.88; }
  .btn-confirm-pay:disabled { opacity: 0.4; cursor: not-allowed; }

  /* SUCCESS MODAL */
  .success-modal {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; width: 100%; max-width: 380px; margin: 20px;
    padding: 36px 28px; text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 14px;
    animation: modalUp 0.3s cubic-bezier(0.34,1.56,0.64,1);
  }
  .success-check {
    width: 64px; height: 64px; border-radius: 50%;
    background: var(--success);
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; color: white;
    animation: popIn 0.35s cubic-bezier(0.34,1.56,0.64,1) 0.1s both;
  }
  @keyframes popIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .success-modal-title { font-size: 20px; font-weight: 600; color: var(--text-1); letter-spacing: -0.3px; }
  .success-modal-sub   { font-size: 13px; color: var(--text-2); line-height: 1.5; }
  .receipt-summary {
    width: 100%; background: var(--bg); border: 1px solid var(--border);
    border-radius: 10px; padding: 14px 16px;
    display: flex; flex-direction: column; gap: 6px; text-align: left;
  }
  .receipt-row { display: flex; justify-content: space-between; font-size: 13px; }
  .receipt-row-label { color: var(--text-2); }
  .receipt-row-value { font-family: var(--mono); font-weight: 500; color: var(--text-1); }
  .success-btns { display: flex; gap: 10px; width: 100%; margin-top: 4px; }
  .btn-print {
    flex: 1; padding: 11px; background: transparent;
    border: 1px solid var(--border); border-radius: 10px;
    font-family: var(--font); font-size: 13px;
    color: var(--text-2); cursor: pointer; transition: background var(--tr);
  }
  .btn-print:hover { background: var(--bg); }
  .btn-new-sale {
    flex: 1; padding: 11px; background: var(--accent); color: var(--accent-fg);
    border: none; border-radius: 10px; font-family: var(--font);
    font-size: 13px; font-weight: 600; cursor: pointer; transition: opacity var(--tr);
  }
  .btn-new-sale:hover { opacity: 0.88; }
  .spinner {
    width: 15px; height: 15px; border: 2px solid rgba(255,255,255,0.3);
    border-top-color: var(--accent-fg); border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
`;

// VAT rate applied to all Ghanaian transactions
const TAX_RATE = 0.125; // 12.5%

// Format a number as GH₵ currency
const fmt = (n) => `GH₵ ${Number(n).toFixed(2)}`;

// Generate a random transaction ID e.g. "TXN-4821"
const genTxnId = () => `TXN-${String(Math.floor(Math.random() * 9000) + 1000)}`;

// ── Component ─────────────────────────────────────────────────
// Props:
//   products        — shared array from App.jsx (live stock levels)
//   onSaleComplete  — callback to App.jsx; updates all other pages
//   user            — logged-in user (name used as cashier name)
export default function POSScreen({ products = [], onSaleComplete, user }) {

  // Derive category list from the shared products array.
  // new Set() removes duplicate category names automatically.
  const CATEGORIES = ["All", ...Array.from(
    new Set(products.map(p => p.category || p.cat).filter(Boolean))
  )];

  // ── Cart and UI state ──────────────────────────────────────
  const [cart, setCart]               = useState([]);
  const [search, setSearch]           = useState("");
  const [activeCat, setActiveCat]     = useState("All");
  const [discount, setDiscount]       = useState("");
  const [customer, setCustomer]       = useState("");
  const [barcodeMode, setBarcodeMode] = useState(false);
  const [barcodeVal, setBarcodeVal]   = useState("");

  // useState with a function — runs once to set the initial TXN ID
  const [txnId] = useState(genTxnId);

  // ── Payment modal state ────────────────────────────────────
  const [showPayModal, setShowPayModal] = useState(false);
  const [showSuccess, setShowSuccess]   = useState(false);
  const [payMethod, setPayMethod]       = useState("cash");
  const [cashGiven, setCashGiven]       = useState("");
  const [momoPhone, setMomoPhone]       = useState("");
  const [momoNetwork, setMomoNetwork]   = useState("mtn");
  const [paying, setPaying]             = useState(false);
  const [lastTxn, setLastTxn]           = useState(null);

  // useRef — direct reference to DOM input elements so we can
  // call .focus() on them programmatically
  const searchRef  = useRef(null);
  const barcodeRef = useRef(null);

  // Focus search input when the POS screen first loads
  useEffect(() => { searchRef.current?.focus(); }, []);

  // Focus barcode input whenever barcode mode is toggled on
  useEffect(() => {
    if (barcodeMode) barcodeRef.current?.focus();
  }, [barcodeMode]);

  // ── addToCart ─────────────────────────────────────────────
  // useCallback prevents this function from being recreated on
  // every render — good practice for functions passed to children.
  const addToCart = useCallback((product) => {
    if (product.stock === 0) return; // cannot add out-of-stock items
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        // Already in cart — just increase quantity
        if (existing.qty >= product.stock) return prev; // don't exceed stock
        return prev.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      // New item — append to cart
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  // Increase or decrease quantity; filter removes items with qty 0
  const updateQty  = (id, delta) => {
    setCart(prev =>
      prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
          .filter(i => i.qty > 0)
    );
  };
  const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const clearCart  = ()   => { setCart([]); setDiscount(""); setCustomer(""); };

  // ── Barcode handler ───────────────────────────────────────
  // Runs when the user presses Enter in the barcode input field.
  // Searches by: exact barcode → partial name → product ID
  const handleBarcode = (e) => {
    if (e.key !== "Enter") return;
    const val = barcodeVal.trim();
    const found = products.find(p =>
      p.barcode === val ||
      p.name.toLowerCase().includes(val.toLowerCase()) ||
      String(p.id) === val
    );
    if (found) {
      addToCart(found);
      setBarcodeVal("");
    } else {
      setBarcodeVal("Not found: " + val);
      setTimeout(() => setBarcodeVal(""), 1500);
    }
  };

  // ── Totals ─────────────────────────────────────────────────
  // .reduce() sums all line totals in the cart
  const subtotal    = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discountPct = Math.min(Math.max(parseFloat(discount) || 0, 0), 100);
  const discountAmt = subtotal * (discountPct / 100);
  const taxable     = subtotal - discountAmt;
  const tax         = taxable * TAX_RATE;
  const total       = taxable + tax;

  // ── Filtered products for the grid ────────────────────────
  const filtered = products.filter(p => {
    const cat        = p.category || p.cat || "";
    const matchCat   = activeCat === "All" || cat === activeCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        cat.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  // ── Payment validation ─────────────────────────────────────
  const cashNum = parseFloat(cashGiven) || 0;
  const change  = cashNum - total;
  const canPay  = cart.length > 0 && (
    payMethod === "cash" ? cashNum >= total :
    payMethod === "momo" ? momoPhone.length >= 10 : false
  );

  // ── handleConfirmPayment ──────────────────────────────────
  // KEY FUNCTION: this is where the sale is finalised.
  // It builds the saleData object and passes it to onSaleComplete
  // which lives in App.jsx and updates all the other pages.
  const handleConfirmPayment = async () => {
    setPaying(true);
    await new Promise(r => setTimeout(r, 1400)); // simulate server delay

    // Build the data object for the completed sale
    const saleData = {
      txnId,
      customer:   customer || "Walk-in",
      cashier:    user?.name || "Cashier",
      cart,                         // full item list with qty
      subtotal,
      tax,
      discount:   discountPct,
      total,
      method:     payMethod,
      cashGiven:  payMethod === "cash" ? cashNum : null,
      change:     payMethod === "cash" ? change : 0,
      momoPhone:  payMethod === "momo" ? momoPhone : null,
      network:    payMethod === "momo" ? momoNetwork.toUpperCase() : null,
    };

    // ── THIS IS THE KEY CALL ──
    // onSaleComplete comes from App.jsx.
    // Calling it updates: transactions, products (stock),
    // and customers — which refreshes Dashboard, Reports,
    // Receipts, Inventory and Customers pages automatically.
    onSaleComplete && onSaleComplete(saleData);

    // Save receipt data for the success modal
    setLastTxn(saleData);
    setPaying(false);
    setShowPayModal(false);
    setShowSuccess(true);
  };

  // Reset everything for the next transaction
  const handleNewSale = () => {
    setShowSuccess(false);
    clearCart();
    setCashGiven("");
    setMomoPhone("");
    searchRef.current?.focus();
  };

  // How many of a product are already in the cart
  const cartQty = (id) => cart.find(i => i.id === id)?.qty || 0;

  // ── RENDER ────────────────────────────────────────────────
  return (
    <>
      <style>{styles}</style>
      <div className="pos-screen">

        {/* ── LEFT: CART ── */}
        <div className="pos-cart-panel">
          <div className="pos-cart-header">
            <div className="pos-cart-title-row">
              <div className="pos-cart-title">
                Cart
                {/* Total items count in cart */}
                <span className="cart-count-badge">
                  {cart.reduce((s, i) => s + i.qty, 0)}
                </span>
              </div>
              <span className="pos-txn-id">{txnId}</span>
            </div>
            <div className="pos-customer-row">
              <input
                className="pos-customer-input"
                placeholder="Customer name (optional)"
                value={customer}
                onChange={e => setCustomer(e.target.value)}
              />
              {cart.length > 0 && (
                <button className="pos-clear-btn" onClick={clearCart}>Clear</button>
              )}
            </div>
          </div>

          {/* Cart items list */}
          <div className="pos-cart-items">
            {cart.length === 0 ? (
              <div className="pos-empty-cart">
                <div className="pos-empty-text">
                  Cart is empty<br />
                  <span style={{ fontSize: 12 }}>Search or click a product to add</span>
                </div>
              </div>
            ) : (
              cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-emoji" style={{ background: item.bg }}>
                    {item.emoji}
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">{fmt(item.price)} each</div>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn remove" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="qty-value">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, 1)}
                      disabled={item.qty >= item.stock}>+</button>
                  </div>
                  <div className="cart-item-total">{fmt(item.price * item.qty)}</div>
                  <button className="cart-item-del" onClick={() => removeItem(item.id)}>×</button>
                </div>
              ))
            )}
          </div>

          {/* Totals and checkout */}
          <div className="pos-cart-footer">
            <div className="pos-totals">
              <div className="totals-row">
                <span className="totals-label">Subtotal</span>
                <span className="totals-value">{fmt(subtotal)}</span>
              </div>
              <div className="discount-row">
                <span className="discount-label">Discount %</span>
                <input
                  className="discount-input"
                  type="number" min="0" max="100" placeholder="0"
                  value={discount}
                  onChange={e => setDiscount(e.target.value)}
                />
                {discountAmt > 0 && (
                  <span style={{ fontFamily:"var(--mono)", fontSize:12, color:"var(--success)", whiteSpace:"nowrap" }}>
                    −{fmt(discountAmt)}
                  </span>
                )}
              </div>
              <div className="totals-row">
                <span className="totals-label">VAT (12.5%)</span>
                <span className="totals-value">{fmt(tax)}</span>
              </div>
              <div className="totals-divider" />
              <div className="totals-row">
                <span className="totals-grand-label">Total</span>
                <span className="totals-grand-value">{fmt(total)}</span>
              </div>
            </div>
            <button
              className="btn-checkout"
              disabled={cart.length === 0}
              onClick={() => setShowPayModal(true)}
            >
              Checkout →
            </button>
          </div>
        </div>

        {/* ── RIGHT: PRODUCTS ── */}
        <div className="pos-products-panel">
          <div className="pos-search-bar">
            <div className="pos-search-wrap">
              <input
                ref={searchRef}
                className="pos-search-input"
                placeholder="Search products by name or category…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button className="pos-search-clear" onClick={() => setSearch("")}>×</button>
              )}
            </div>
            <button
              className={`pos-barcode-btn ${barcodeMode ? "active" : ""}`}
              onClick={() => setBarcodeMode(m => !m)}
            >
              {barcodeMode ? "⬛ Scanning…" : "Barcode"}
            </button>
          </div>

          {/* Category tabs */}
          <div className="pos-cats">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`cat-tab ${activeCat === cat ? "active" : ""}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Barcode scan input */}
          {barcodeMode && (
            <div className="barcode-banner">
              <span style={{ fontSize: 14 }}>⬛</span>
              <input
                ref={barcodeRef}
                className="barcode-field"
                placeholder="Scan or type barcode / product ID then press Enter…"
                value={barcodeVal}
                onChange={e => setBarcodeVal(e.target.value)}
                onKeyDown={handleBarcode}
              />
            </div>
          )}

          {/* Product grid */}
          <div className="pos-products-grid">
            {filtered.length === 0 ? (
              <div className="pos-no-results">No products found for "{search}"</div>
            ) : (
              filtered.map(product => {
                const qty   = cartQty(product.id);
                const isOut = product.stock === 0;
                const isLow = product.stock > 0 && product.stock <= 10;
                return (
                  <div
                    key={product.id}
                    className={`product-card ${isOut ? "out-of-stock" : ""} ${qty > 0 ? "in-cart" : ""}`}
                    onClick={() => addToCart(product)}
                  >
                    {qty > 0 && <div className="product-add-indicator">{qty}</div>}
                    <div className="product-card-emoji" style={{ background: product.bg }}>
                      {product.emoji}
                    </div>
                    <div className="product-card-name">{product.name}</div>
                    <div className="product-card-cat">{product.category || product.cat}</div>
                    <div className="product-card-bottom">
                      <div className="product-card-price">{fmt(product.price)}</div>
                      <div className={`product-card-stock ${isOut ? "out" : isLow ? "low" : ""}`}>
                        {isOut ? "Out" : isLow ? `${product.stock} left` : `${product.stock}`}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* ── PAYMENT MODAL ── */}
        {showPayModal && (
          <div className="pos-modal-overlay"
            onClick={e => { if (e.target === e.currentTarget) setShowPayModal(false); }}>
            <div className="pos-modal">
              <div className="modal-header">
                <span className="modal-title">Checkout</span>
                <button className="modal-close" onClick={() => setShowPayModal(false)}>×</button>
              </div>
              <div className="modal-body">
                {/* Total amount due */}
                <div className="amount-due-card">
                  <div>
                    <div className="amount-due-label">Amount Due</div>
                    <div style={{ fontSize: 11, opacity: 0.5, marginTop: 2 }}>
                      {cart.reduce((s, i) => s + i.qty, 0)} item(s) · VAT included
                    </div>
                  </div>
                  <div className="amount-due-value">{fmt(total)}</div>
                </div>

                {/* Payment method */}
                <div className="payment-method-row">
                  <button
                    className={`payment-method-btn ${payMethod === "cash" ? "active" : ""}`}
                    onClick={() => setPayMethod("cash")}>
                    <span className="payment-method-icon">💵</span>
                    <span className="payment-method-label">Cash</span>
                  </button>
                  <button
                    className={`payment-method-btn ${payMethod === "momo" ? "active" : ""}`}
                    onClick={() => setPayMethod("momo")}>
                    <span className="payment-method-icon">📱</span>
                    <span className="payment-method-label">Mobile Money</span>
                  </button>
                </div>

                {/* Cash inputs */}
                {payMethod === "cash" && (
                  <div className="cash-section">
                    <div className="cash-input-wrap">
                      <span className="cash-prefix">GH₵</span>
                      <input
                        className="cash-input" type="number" placeholder="0.00"
                        value={cashGiven} onChange={e => setCashGiven(e.target.value)} autoFocus
                      />
                    </div>
                    <div className="quick-cash">
                      {[20, 50, 100, 200, 500].map(amt => (
                        <button key={amt} className="quick-cash-btn"
                          onClick={() => setCashGiven(String(amt))}>GH₵{amt}</button>
                      ))}
                      <button className="quick-cash-btn exact"
                        onClick={() => setCashGiven(total.toFixed(2))}>Exact</button>
                    </div>
                    {cashNum > 0 && cashNum >= total && (
                      <div className="change-display">
                        <span className="change-label">Change</span>
                        <span className="change-value">{fmt(change)}</span>
                      </div>
                    )}
                    {cashNum > 0 && cashNum < total && (
                      <div className="insufficient-display">
                        Insufficient — short by {fmt(total - cashNum)}
                      </div>
                    )}
                  </div>
                )}

                {/* Mobile money inputs */}
                {payMethod === "momo" && (
                  <div className="momo-section">
                    <div className="momo-networks">
                      {[{id:"mtn",label:"MTN MoMo"},{id:"voda",label:"Vodafone"},{id:"airt",label:"AirtelTigo"}].map(n => (
                        <button key={n.id}
                          className={`momo-network-btn ${n.id} ${momoNetwork === n.id ? "active" : ""}`}
                          onClick={() => setMomoNetwork(n.id)}>{n.label}</button>
                      ))}
                    </div>
                    <div className="momo-field">
                      <span className="momo-label">Mobile Number</span>
                      <input className="momo-input" type="tel" placeholder="e.g. 024 000 0000"
                        value={momoPhone}
                        onChange={e => setMomoPhone(e.target.value.replace(/\D/g, ""))}
                        maxLength={10} autoFocus />
                    </div>
                    <div className="momo-field">
                      <span className="momo-label">Account Name</span>
                      <input className="momo-input" type="text" placeholder="Name on account (optional)" />
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button className="btn-cancel" onClick={() => setShowPayModal(false)}>Cancel</button>
                <button className="btn-confirm-pay"
                  disabled={!canPay || paying} onClick={handleConfirmPayment}>
                  {paying ? <><div className="spinner" /> Processing…</> : "Confirm Payment"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── SUCCESS MODAL ── */}
        {showSuccess && lastTxn && (
          <div className="pos-modal-overlay">
            <div className="success-modal">
              <div className="success-check">✓</div>
              <div className="success-modal-title">Payment Successful!</div>
              <div className="success-modal-sub">
                Transaction complete for {lastTxn.customer}
              </div>
              <div className="receipt-summary">
                {[
                  { label:"Transaction", value: lastTxn.txnId },
                  { label:"Items",       value: `${lastTxn.cart.length} item(s)` },
                  { label:"Total Paid",  value: fmt(lastTxn.total) },
                  { label:"Method",      value: lastTxn.method === "cash" ? "Cash" : `MoMo (${lastTxn.network})` },
                  ...(lastTxn.method === "cash"
                    ? [{ label:"Cash Given", value: fmt(lastTxn.cashGiven) },
                       { label:"Change",     value: fmt(lastTxn.change) }]
                    : [{ label:"Number",     value: lastTxn.momoPhone }]),
                ].map(r => (
                  <div className="receipt-row" key={r.label}>
                    <span className="receipt-row-label">{r.label}</span>
                    <span className="receipt-row-value">{r.value}</span>
                  </div>
                ))}
              </div>
              <div className="success-btns">
                <button className="btn-print" onClick={() => window.print()}>🖨 Print</button>
                <button className="btn-new-sale" onClick={handleNewSale}>New Sale →</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}