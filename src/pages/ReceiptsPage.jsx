import { useState, useRef } from "react";

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const styles = `
  .rec-wrap {
    display: flex;
    flex-direction: column;
    gap: 20px;
    animation: recFade 0.3s ease;
  }

  @keyframes recFade {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Top bar ── */
  .rec-topbar {
    display: flex; align-items: center;
    justify-content: space-between; flex-wrap: wrap; gap: 12px;
  }
  .rec-topbar-left h2 {
    font-size: 20px; font-weight: 600;
    letter-spacing: -0.3px; color: var(--text-1); margin-bottom: 2px;
  }
  .rec-topbar-left p { font-size: 13px; color: var(--text-3); }
  .rec-topbar-right  { display: flex; align-items: center; gap: 10px; }

  .btn-secondary {
    padding: 9px 14px; background: var(--surface); color: var(--text-2);
    border: 1px solid var(--border); border-radius: 9px;
    font-family: var(--font); font-size: 13px; font-weight: 500;
    cursor: pointer; display: flex; align-items: center; gap: 7px;
    transition: background var(--tr), color var(--tr);
  }
  .btn-secondary:hover { background: var(--surface-2); color: var(--text-1); }

  /* ── Stats ── */
  .rec-stats {
    display: grid; grid-template-columns: repeat(4,1fr); gap: 14px;
  }
  @media (max-width: 900px) { .rec-stats { grid-template-columns: repeat(2,1fr); } }
  @media (max-width: 500px) { .rec-stats { grid-template-columns: 1fr; } }

  .rec-stat {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 16px 18px;
    display: flex; align-items: center; gap: 14px;
    animation: statIn 0.4s ease both;
    transition: box-shadow var(--tr);
  }
  .rec-stat:hover { box-shadow: var(--shadow); }
  .rec-stat:nth-child(1) { animation-delay: 0.04s; }
  .rec-stat:nth-child(2) { animation-delay: 0.08s; }
  .rec-stat:nth-child(3) { animation-delay: 0.12s; }
  .rec-stat:nth-child(4) { animation-delay: 0.16s; }

  @keyframes statIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rec-stat-icon {
    width: 38px; height: 38px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center; font-size: 17px; flex-shrink: 0;
  }
  .rec-stat-val { font-family: var(--mono); font-size: 22px; font-weight: 600; color: var(--text-1); line-height: 1; }
  .rec-stat-lbl { font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.06em; margin-top: 3px; }

  /* ── Main layout ── */
  .rec-main {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 18px;
    align-items: start;
  }
  @media (max-width: 1100px) { .rec-main { grid-template-columns: 1fr; } }

  /* ── Left: list ── */
  .rec-list-panel { display: flex; flex-direction: column; gap: 14px; }

  /* Filters */
  .rec-filters { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

  .rec-search-wrap {
    flex: 1; min-width: 200px;
    position: relative; display: flex; align-items: center;
  }
  .rec-search-icon { position: absolute; left: 12px; color: var(--text-3); pointer-events: none; display: flex; }
  .rec-search-input {
    width: 100%; padding: 9px 12px 9px 36px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 9px; font-family: var(--font); font-size: 13px;
    color: var(--text-1); outline: none; transition: border-color var(--tr);
  }
  .rec-search-input::placeholder { color: var(--text-3); }
  .rec-search-input:focus { border-color: var(--text-1); }

  .rec-filter-select {
    padding: 9px 12px; background: var(--surface);
    border: 1px solid var(--border); border-radius: 9px;
    font-family: var(--font); font-size: 12.5px; color: var(--text-2);
    outline: none; cursor: pointer; -webkit-appearance: none; min-width: 120px;
  }

  .rec-count { font-size: 12px; color: var(--text-3); font-family: var(--mono); white-space: nowrap; }

  /* Receipt list table */
  .rec-table-wrap {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; overflow: hidden;
  }

  .rec-table { width: 100%; border-collapse: collapse; }

  .rec-table thead tr {
    background: var(--surface-2); border-bottom: 1px solid var(--border);
  }
  .rec-table th {
    padding: 11px 14px; text-align: left;
    font-size: 11px; font-weight: 600; color: var(--text-3);
    text-transform: uppercase; letter-spacing: 0.07em;
    white-space: nowrap; cursor: pointer; user-select: none;
    transition: color var(--tr);
  }
  .rec-table th:hover { color: var(--text-1); }
  .rec-table th.sorted { color: var(--text-1); }
  .sort-a { margin-left: 4px; font-size: 10px; opacity: 0.5; }
  .sorted .sort-a { opacity: 1; }

  .rec-table tbody tr {
    border-bottom: 1px solid var(--border);
    transition: background var(--tr); cursor: pointer;
    animation: rowIn 0.2s ease both;
  }
  .rec-table tbody tr:last-child { border-bottom: none; }
  .rec-table tbody tr:hover { background: var(--bg); }
  .rec-table tbody tr.active-row { background: var(--surface-2); }

  @keyframes rowIn { from { opacity: 0; } to { opacity: 1; } }

  .rec-table td { padding: 11px 14px; font-size: 13px; color: var(--text-1); vertical-align: middle; }

  .txn-mono { font-family: var(--mono); font-size: 12px; color: var(--text-2); }

  .cust-cell-sm { display: flex; align-items: center; gap: 8px; }
  .mini-av {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 700; color: #fff; flex-shrink: 0;
  }

  .pay-badge {
    display: inline-flex; padding: 3px 9px; border-radius: 20px;
    font-size: 11px; font-weight: 500;
  }
  .pb-cash { background: rgba(26,122,74,0.08);  color: var(--success); }
  .pb-momo { background: rgba(37,99,235,0.08);  color: #2563EB; }
  [data-theme="dark"] .pb-cash { background: rgba(46,204,113,0.1); }
  [data-theme="dark"] .pb-momo { background: rgba(96,165,250,0.1); color: #60A5FA; }

  .st-badge {
    display: inline-flex; padding: 3px 9px; border-radius: 20px;
    font-size: 11px; font-weight: 500;
  }
  .sb-paid    { background: rgba(26,122,74,0.08);  color: var(--success); }
  .sb-pending { background: rgba(160,92,0,0.09);   color: var(--warning); }
  .sb-refund  { background: rgba(192,57,43,0.08);  color: var(--danger); }
  [data-theme="dark"] .sb-paid    { background: rgba(46,204,113,0.1); }
  [data-theme="dark"] .sb-pending { background: rgba(243,156,18,0.1); }
  [data-theme="dark"] .sb-refund  { background: rgba(224,92,74,0.1); }

  .amt-cell { font-family: var(--mono); font-weight: 600; }

  .row-actions { display: flex; align-items: center; gap: 4px; }
  .row-btn {
    width: 28px; height: 28px; border-radius: 7px;
    border: 1px solid var(--border); background: transparent;
    color: var(--text-2); cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all var(--tr);
  }
  .row-btn:hover { background: var(--surface-2); color: var(--text-1); border-color: var(--text-3); }

  /* ── Right: receipt preview ── */
  .rec-preview-panel {
    position: sticky; top: 20px;
    animation: previewIn 0.3s ease;
  }

  @keyframes previewIn {
    from { opacity: 0; transform: translateX(12px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  /* No selection */
  .rec-no-sel {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; padding: 60px 20px;
    text-align: center; color: var(--text-3);
  }
  .rec-no-sel-icon { font-size: 40px; opacity: 0.3; margin-bottom: 12px; }
  .rec-no-sel-text { font-size: 13px; color: var(--text-2); margin-bottom: 4px; }

  /* Preview action bar */
  .rec-preview-actions {
    display: flex; gap: 8px; margin-bottom: 12px;
  }

  .btn-print {
    flex: 1; padding: 10px;
    background: var(--accent); color: var(--accent-fg);
    border: none; border-radius: 9px;
    font-family: var(--font); font-size: 13px; font-weight: 600;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 7px;
    transition: opacity var(--tr);
  }
  .btn-print:hover { opacity: 0.85; }

  .btn-share {
    padding: 10px 14px;
    background: var(--surface); color: var(--text-2);
    border: 1px solid var(--border); border-radius: 9px;
    font-family: var(--font); font-size: 13px; font-weight: 500;
    cursor: pointer; display: flex; align-items: center; gap: 7px;
    transition: background var(--tr);
  }
  .btn-share:hover { background: var(--surface-2); }

  /* ── The actual receipt ── */
  .receipt-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; overflow: hidden;
  }

  /* Receipt paper look */
  .receipt-paper {
    background: var(--surface);
    padding: 24px 22px;
    font-family: var(--mono);
    font-size: 12.5px;
    color: var(--text-1);
    line-height: 1.6;
  }

  /* Store header */
  .rec-store-header {
    text-align: center; margin-bottom: 18px;
  }
  .rec-store-logo {
    width: 48px; height: 48px; border-radius: 12px;
    background: var(--accent); color: var(--accent-fg);
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; margin: 0 auto 10px;
  }
  .rec-store-name {
    font-size: 16px; font-weight: 700; color: var(--text-1);
    letter-spacing: -0.3px; font-family: var(--font);
  }
  .rec-store-sub {
    font-size: 11px; color: var(--text-3);
    font-family: var(--font); margin-top: 2px; line-height: 1.5;
  }

  /* Dashed divider */
  .rec-dash {
    border: none; border-top: 1.5px dashed var(--border);
    margin: 14px 0;
  }

  /* TXN meta */
  .rec-meta-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 4px 12px; margin-bottom: 4px;
  }
  .rec-meta-row { display: flex; flex-direction: column; gap: 1px; }
  .rec-meta-label { font-size: 9px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.06em; }
  .rec-meta-val   { font-size: 12px; color: var(--text-1); font-weight: 500; }

  /* Items table */
  .rec-items { width: 100%; border-collapse: collapse; margin: 6px 0; }
  .rec-items-header {
    display: flex; justify-content: space-between;
    font-size: 9px; color: var(--text-3);
    text-transform: uppercase; letter-spacing: 0.06em;
    padding: 4px 0; border-bottom: 1px solid var(--border);
    margin-bottom: 4px;
  }
  .rec-item-row {
    display: flex; align-items: flex-start;
    justify-content: space-between; padding: 5px 0;
    border-bottom: 1px solid var(--border);
    font-size: 12px;
  }
  .rec-item-row:last-child { border-bottom: none; }
  .rec-item-left { flex: 1; min-width: 0; }
  .rec-item-name { color: var(--text-1); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 160px; font-family: var(--font); font-size: 12px; }
  .rec-item-qty  { color: var(--text-3); font-size: 10.5px; margin-top: 1px; }
  .rec-item-price { font-weight: 600; color: var(--text-1); white-space: nowrap; text-align: right; min-width: 70px; }

  /* Totals */
  .rec-totals { display: flex; flex-direction: column; gap: 4px; }
  .rec-total-row {
    display: flex; justify-content: space-between; align-items: center;
    font-size: 12px; color: var(--text-2);
  }
  .rec-total-row.grand {
    font-size: 15px; font-weight: 700; color: var(--text-1);
    padding-top: 6px; margin-top: 4px;
    border-top: 1.5px solid var(--text-1);
  }
  .rec-total-row.change { color: var(--success); font-weight: 600; }

  /* Payment row */
  .rec-payment-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 14px; background: var(--bg);
    border-radius: 8px; margin-top: 6px;
    font-size: 12px;
  }
  .rec-payment-method { color: var(--text-2); display: flex; align-items: center; gap: 6px; }
  .rec-payment-val    { font-weight: 700; color: var(--text-1); }

  /* Footer */
  .rec-footer {
    text-align: center; margin-top: 16px;
    font-size: 10px; color: var(--text-3);
    font-family: var(--font); line-height: 1.7;
  }
  .rec-footer strong { color: var(--text-2); }

  /* QR placeholder */
  .rec-qr {
    width: 64px; height: 64px; margin: 12px auto 8px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px;
  }

  /* ── Print styles ── */
  @media print {
    body * { visibility: hidden !important; }
    .printable, .printable * { visibility: visible !important; }
    .printable {
      position: fixed !important; inset: 0 !important;
      display: flex !important; align-items: center !important; justify-content: center !important;
      background: white !important;
    }
    .receipt-paper { box-shadow: none !important; border: none !important; width: 320px !important; }
    .rec-preview-actions { display: none !important; }
  }

  /* Toast */
  .rec-toast {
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
  print:   "M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z",
  share:   "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M16 6l-4-4-4 4 M12 2v13",
  eye:     "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  download:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3",
  receipt: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
  check:   "M20 6L9 17l-5-5",
};

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */
const fmt = n => `GH₵ ${Number(n).toFixed(2)}`;

/* ─────────────────────────────────────────
   RECEIPT PREVIEW COMPONENT
───────────────────────────────────────── */
function ReceiptPreview({ receipt }) {
  const discountAmt = receipt.subtotal * (receipt.discount / 100);

  return (
    <div className="receipt-paper">
      {/* Store header */}
      <div className="rec-store-header">
        <div className="rec-store-logo">🏪</div>
        <div className="rec-store-name">Ben's Mini Mart</div>
        <div className="rec-store-sub">
          Kumasi Central Branch<br />
          Tel:0204279388 · 
        </div>
      </div>

      <hr className="rec-dash" />

      {/* TXN meta */}
      <div className="rec-meta-grid">
        <div className="rec-meta-row">
          <span className="rec-meta-label">Receipt No.</span>
          <span className="rec-meta-val">{receipt.id}</span>
        </div>
        <div className="rec-meta-row">
          <span className="rec-meta-label">Date</span>
          <span className="rec-meta-val">{receipt.date}</span>
        </div>
        <div className="rec-meta-row">
          <span className="rec-meta-label">Time</span>
          <span className="rec-meta-val">{receipt.time}</span>
        </div>
        <div className="rec-meta-row">
          <span className="rec-meta-label">Cashier</span>
          <span className="rec-meta-val">{receipt.cashier}</span>
        </div>
        <div className="rec-meta-row">
          <span className="rec-meta-label">Customer</span>
          <span className="rec-meta-val">{receipt.customer}</span>
        </div>
        <div className="rec-meta-row">
          <span className="rec-meta-label">Status</span>
          <span className="rec-meta-val" style={{
            color: receipt.status === "paid" ? "var(--success)" : receipt.status === "refund" ? "var(--danger)" : "var(--warning)",
            textTransform:"capitalize"
          }}>
            {receipt.status === "paid" ? "✓ Paid" : receipt.status === "refund" ? "↩ Refund" : "⏳ Pending"}
          </span>
        </div>
      </div>

      <hr className="rec-dash" />

      {/* Items */}
      <div className="rec-items-header">
        <span>Item</span>
        <span>Amount</span>
      </div>
      {receipt.items.map((item, i) => (
        <div className="rec-item-row" key={i}>
          <div className="rec-item-left">
            <div className="rec-item-name">{item.name}</div>
            <div className="rec-item-qty">{item.qty} × {fmt(item.price)}</div>
          </div>
          <div className="rec-item-price">{fmt(item.qty * item.price)}</div>
        </div>
      ))}

      <hr className="rec-dash" />

      {/* Totals */}
      <div className="rec-totals">
        <div className="rec-total-row">
          <span>Subtotal</span>
          <span>{fmt(receipt.subtotal)}</span>
        </div>
        {receipt.discount > 0 && (
          <div className="rec-total-row" style={{ color:"var(--success)" }}>
            <span>Discount ({receipt.discount}%)</span>
            <span>−{fmt(discountAmt)}</span>
          </div>
        )}
        <div className="rec-total-row">
          <span>VAT (12.5%)</span>
          <span>{fmt(receipt.tax)}</span>
        </div>
        <div className="rec-total-row grand">
          <span>TOTAL</span>
          <span>{fmt(receipt.total)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="rec-payment-row">
        <div className="rec-payment-method">
          <span>{receipt.method === "momo" ? "📱" : "💵"}</span>
          <span>{receipt.method === "momo" ? receipt.network : "Cash"}</span>
          {receipt.phone && <span style={{ color:"var(--text-3)", fontSize:11 }}>· {receipt.phone}</span>}
        </div>
        <div className="rec-payment-val">{fmt(receipt.total)}</div>
      </div>

      {receipt.method === "cash" && receipt.cashGiven && (
        <>
          <div className="rec-total-row" style={{ marginTop:6, fontSize:12, color:"var(--text-2)" }}>
            <span>Cash Received</span>
            <span style={{ fontFamily:"var(--mono)" }}>{fmt(receipt.cashGiven)}</span>
          </div>
          <div className="rec-total-row change" style={{ fontSize:12 }}>
            <span>Change</span>
            <span style={{ fontFamily:"var(--mono)" }}>{fmt(receipt.change)}</span>
          </div>
        </>
      )}

      <hr className="rec-dash" />

      {/* QR */}
      <div className="rec-qr">🔳</div>

      {/* Footer */}
      <div className="rec-footer">
        <strong>Thank you for shopping at Ben's Mini Mart!</strong><br />
        Items sold are not returnable after 7 days.<br />
        Keep this receipt for warranty purposes.<br />
        <span style={{ fontSize:9, marginTop:4, display:"block" }}>
          Powered by Ben's Mini Mart · 
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   RECEIPTS PAGE
───────────────────────────────────────── */
export default function ReceiptsPage({ transactions = [] }) {

  // Map the shared transactions array to the shape ReceiptPreview expects
  const RECEIPTS = transactions.map(t => ({
    id:        t.id,
    customer:  t.customer,
    initials:  t.initials,
    color:     t.color,
    cashier:   t.cashier,
    date:      t.date,
    time:      t.time,
    method:    t.method,
    network:   t.network   || null,
    phone:     t.momoPhone || null,
    status:    t.status,
    subtotal:  t.subtotal,
    discount:  t.discount  || 0,
    tax:       t.tax,
    total:     t.amount,
    cashGiven: t.cashGiven || null,
    change:    t.change    || 0,
    items:     (t.items || []).map(i => ({
      name:  i.name,
      qty:   i.qty,
      price: i.price,
    })),
  }));
  const [search, setSearch]       = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterMethod, setFilterMethod] = useState("All");
  const [sortKey, setSortKey]     = useState("id");
  const [sortDir, setSortDir]     = useState("desc");
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast]         = useState(null);
  const printRef                  = useRef(null);

  const selected = RECEIPTS.find(r => r.id === selectedId) ||
                   (RECEIPTS.length > 0 ? RECEIPTS[0] : null);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  /* ── Handle print ── */
  const handlePrint = () => {
    window.print();
    showToast("🖨 Sending to printer…");
  };

  /* ── Filter + sort ── */
  const visible = RECEIPTS
    .filter(r => {
      const ms = r.id.toLowerCase().includes(search.toLowerCase()) ||
                 r.customer.toLowerCase().includes(search.toLowerCase()) ||
                 r.cashier.toLowerCase().includes(search.toLowerCase());
      const mst = filterStatus === "All" || r.status === filterStatus;
      const mmt = filterMethod === "All" || r.method === filterMethod;
      return ms && mst && mmt;
    })
    .sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (sortKey === "total") return sortDir === "asc" ? av - bv : bv - av;
      if (typeof av === "string") { av = av.toLowerCase(); bv = bv.toLowerCase(); }
      return sortDir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });

  const handleSort = key => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const SortTh = ({ label, field }) => (
    <th className={sortKey === field ? "sorted" : ""} onClick={() => handleSort(field)}>
      {label}<span className="sort-a">{sortKey === field ? (sortDir==="asc"?"▲":"▼") : "⇅"}</span>
    </th>
  );

  /* ── Stats ── */
  const totalRev    = RECEIPTS.filter(r => r.status === "paid").reduce((s, r) => s + r.total, 0);
  const refundCount = RECEIPTS.filter(r => r.status === "refund").length;
  const momoCount   = RECEIPTS.filter(r => r.method === "momo").length;

  return (
    <>
      <style>{styles}</style>
      <div className="rec-wrap">

        {/* Top bar */}
        <div className="rec-topbar">
          <div className="rec-topbar-left">
            <h2>Receipts</h2>
            <p>View, search and print transaction receipts</p>
          </div>
          <div className="rec-topbar-right">
            <button className="btn-secondary" onClick={() => showToast("📥 Receipts exported as CSV")}>
              <Ic d={ICONS.download} /> Export
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="rec-stats">
          {[
            { icon:"🧾", bg:"#EFF6FF", val: RECEIPTS.length,           lbl:"Total Receipts" },
            { icon:"💰", bg:"#F0FDF4", val: `GH₵ ${totalRev.toFixed(0)}`, lbl:"Total Collected" },
            { icon:"↩",  bg:"#FEF2F2", val: refundCount,                lbl:"Refunds" },
            { icon:"📱", bg:"#FDF4FF", val: momoCount,                  lbl:"MoMo Payments" },
          ].map(s => (
            <div className="rec-stat" key={s.lbl}>
              <div className="rec-stat-icon" style={{ background: s.bg }}>{s.icon}</div>
              <div>
                <div className="rec-stat-val">{s.val}</div>
                <div className="rec-stat-lbl">{s.lbl}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="rec-main">

          {/* Left: list */}
          <div className="rec-list-panel">

            {/* Filters */}
            <div className="rec-filters">
              <div className="rec-search-wrap">
                <span className="rec-search-icon"><Ic d={ICONS.search} size={14} /></span>
                <input className="rec-search-input"
                  placeholder="Search by receipt ID, customer or cashier…"
                  value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <select className="rec-filter-select" value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}>
                <option value="All">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="refund">Refund</option>
              </select>
              <select className="rec-filter-select" value={filterMethod}
                onChange={e => setFilterMethod(e.target.value)}>
                <option value="All">All Methods</option>
                <option value="cash">Cash</option>
                <option value="momo">Mobile Money</option>
              </select>
              <span className="rec-count">{visible.length}/{RECEIPTS.length}</span>
            </div>

            {/* Table */}
            <div className="rec-table-wrap">
              <table className="rec-table">
                <thead>
                  <tr>
                    <SortTh label="Receipt ID" field="id" />
                    <SortTh label="Customer"   field="customer" />
                    <SortTh label="Cashier"    field="cashier" />
                    <th>Method</th>
                    <th>Status</th>
                    <SortTh label="Amount"     field="total" />
                    <SortTh label="Time"       field="time" />
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {visible.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign:"center", padding:"40px", color:"var(--text-3)", fontSize:13 }}>
                        {RECEIPTS.length === 0
                          ? "No receipts yet. Complete a sale on the Sales screen."
                          : "No receipts match your search or filter."}
                      </td>
                    </tr>
                  ) : visible.map((r, idx) => (
                    <tr key={r.id}
                      className={selectedId === r.id ? "active-row" : ""}
                      style={{ animationDelay:`${idx*0.03}s` }}
                      onClick={() => setSelectedId(r.id)}>

                      <td><span className="txn-mono">{r.id}</span></td>

                      <td>
                        <div className="cust-cell-sm">
                          <div className="mini-av" style={{ background: r.color }}>{r.initials}</div>
                          <span style={{ fontSize:13, fontWeight:500 }}>{r.customer}</span>
                        </div>
                      </td>

                      <td style={{ fontSize:12.5, color:"var(--text-2)" }}>{r.cashier}</td>

                      <td>
                        <span className={`pay-badge ${r.method === "momo" ? "pb-momo" : "pb-cash"}`}>
                          {r.method === "momo" ? "MoMo" : "Cash"}
                        </span>
                      </td>

                      <td>
                        <span className={`st-badge sb-${r.status}`}>{r.status}</span>
                      </td>

                      <td><span className="amt-cell">{fmt(r.total)}</span></td>

                      <td style={{ fontSize:11.5, color:"var(--text-3)", whiteSpace:"nowrap" }}>
                        {r.time}
                      </td>

                      <td onClick={e => e.stopPropagation()}>
                        <div className="row-actions">
                          <button className="row-btn" title="View receipt"
                            onClick={() => setSelectedId(r.id)}>
                            <Ic d={ICONS.eye} size={13} />
                          </button>
                          <button className="row-btn" title="Print"
                            onClick={() => { setSelectedId(r.id); setTimeout(handlePrint, 100); }}>
                            <Ic d={ICONS.print} size={13} />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: receipt preview */}
          <div className="rec-preview-panel">
            {selected ? (
              <>
                {/* Action buttons */}
                <div className="rec-preview-actions">
                  <button className="btn-print" onClick={handlePrint}>
                    <Ic d={ICONS.print} /> Print Receipt
                  </button>
                  <button className="btn-share" onClick={() => showToast("📤 Receipt link copied")}>
                    <Ic d={ICONS.share} />
                  </button>
                  <button className="btn-share" onClick={() => showToast("📥 Receipt downloaded")}>
                    <Ic d={ICONS.download} />
                  </button>
                </div>

                {/* Receipt card */}
                <div className="receipt-card printable" ref={printRef}>
                  <ReceiptPreview receipt={selected} />
                </div>
              </>
            ) : (
              <div className="rec-no-sel">
                <div className="rec-no-sel-icon">🧾</div>
                <div className="rec-no-sel-text">No receipt selected</div>
                <div style={{ fontSize:12, color:"var(--text-3)" }}>
                  Click any row to preview the receipt
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {toast && <div className="rec-toast">{toast}</div>}
    </>
  );
}