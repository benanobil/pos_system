import { useState } from "react";

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const styles = `
  .rpt-wrap {
    display: flex;
    flex-direction: column;
    gap: 22px;
    animation: rptFade 0.3s ease;
  }

  @keyframes rptFade {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Top bar ── */
  .rpt-topbar {
    display: flex; align-items: center;
    justify-content: space-between; flex-wrap: wrap; gap: 12px;
  }
  .rpt-topbar-left h2 {
    font-size: 20px; font-weight: 600;
    letter-spacing: -0.3px; color: var(--text-1); margin-bottom: 2px;
  }
  .rpt-topbar-left p { font-size: 13px; color: var(--text-3); }

  .rpt-topbar-right { display: flex; align-items: center; gap: 10px; }

  /* Period tabs */
  .period-tabs {
    display: flex; gap: 4px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 3px;
  }
  .period-tab {
    padding: 7px 14px; border-radius: 8px; border: none;
    font-family: var(--font); font-size: 12.5px; font-weight: 500;
    color: var(--text-2); background: transparent; cursor: pointer;
    transition: all var(--tr); white-space: nowrap;
  }
  .period-tab:hover { color: var(--text-1); }
  .period-tab.active {
    background: var(--accent); color: var(--accent-fg);
    box-shadow: 0 1px 4px rgba(0,0,0,0.12);
  }

  .btn-export {
    padding: 9px 14px; background: var(--surface); color: var(--text-2);
    border: 1px solid var(--border); border-radius: 9px;
    font-family: var(--font); font-size: 13px; font-weight: 500;
    cursor: pointer; display: flex; align-items: center; gap: 7px;
    transition: background var(--tr), color var(--tr);
  }
  .btn-export:hover { background: var(--surface-2); color: var(--text-1); }

  /* ── KPI cards ── */
  .rpt-kpis {
    display: grid; grid-template-columns: repeat(4,1fr); gap: 14px;
  }
  @media (max-width: 900px) { .rpt-kpis { grid-template-columns: repeat(2,1fr); } }
  @media (max-width: 500px) { .rpt-kpis { grid-template-columns: 1fr; } }

  .rpt-kpi {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 13px; padding: 18px 20px;
    display: flex; flex-direction: column; gap: 10px;
    animation: kpiIn 0.4s ease both;
    transition: box-shadow var(--tr), transform var(--tr);
    cursor: default;
  }
  .rpt-kpi:hover { box-shadow: var(--shadow); transform: translateY(-1px); }
  .rpt-kpi:nth-child(1) { animation-delay: 0.05s; }
  .rpt-kpi:nth-child(2) { animation-delay: 0.10s; }
  .rpt-kpi:nth-child(3) { animation-delay: 0.15s; }
  .rpt-kpi:nth-child(4) { animation-delay: 0.20s; }

  @keyframes kpiIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rpt-kpi-top { display: flex; align-items: center; justify-content: space-between; }
  .rpt-kpi-label { font-size: 11px; font-weight: 600; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.07em; }
  .rpt-kpi-icon  { width: 34px; height: 34px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 15px; }

  .rpt-kpi-val {
    font-family: var(--mono); font-size: 28px; font-weight: 700;
    color: var(--text-1); letter-spacing: -1px; line-height: 1;
  }

  .rpt-kpi-foot {
    display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-3);
  }
  .trend-up   { color: var(--success); font-weight: 600; }
  .trend-down { color: var(--danger);  font-weight: 600; }

  /* ── Revenue chart ── */
  .rpt-chart-panel {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 13px; overflow: hidden;
    animation: kpiIn 0.4s 0.25s ease both;
  }

  .rpt-panel-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 20px; border-bottom: 1px solid var(--border);
  }
  .rpt-panel-title { font-size: 13.5px; font-weight: 600; color: var(--text-1); }
  .rpt-panel-sub   { font-size: 12px; color: var(--text-3); font-family: var(--mono); }

  /* Chart legend */
  .chart-legend { display: flex; gap: 16px; align-items: center; }
  .legend-item  { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--text-2); }
  .legend-dot   { width: 8px; height: 8px; border-radius: 50%; }

  /* SVG chart area */
  .rpt-chart-area { padding: 16px 20px 12px; }
  .rpt-chart-svg  { width: 100%; overflow: visible; }

  .chart-tooltip {
    position: absolute; background: var(--text-1); color: var(--accent-fg);
    padding: 6px 10px; border-radius: 7px; font-size: 11px;
    font-family: var(--mono); pointer-events: none; white-space: nowrap;
    z-index: 10; transform: translate(-50%, -110%);
  }

  .rpt-chart-labels {
    display: flex; justify-content: space-between;
    padding: 0 2px; margin-top: 4px;
  }
  .rpt-chart-label { font-size: 10.5px; color: var(--text-3); font-family: var(--mono); }

  /* ── Lower grid ── */
  .rpt-lower {
    display: grid; grid-template-columns: 1fr 1fr; gap: 18px;
  }
  @media (max-width: 900px) { .rpt-lower { grid-template-columns: 1fr; } }

  /* ── Panel shared ── */
  .rpt-panel {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 13px; overflow: hidden;
    animation: kpiIn 0.4s ease both;
  }
  .rpt-panel:nth-child(1) { animation-delay: 0.30s; }
  .rpt-panel:nth-child(2) { animation-delay: 0.35s; }

  /* ── Top products ── */
  .rpt-prod-list { display: flex; flex-direction: column; }

  .rpt-prod-row {
    display: flex; align-items: center; gap: 12px;
    padding: 11px 18px; border-bottom: 1px solid var(--border);
    transition: background var(--tr);
  }
  .rpt-prod-row:last-child { border-bottom: none; }
  .rpt-prod-row:hover { background: var(--bg); }

  .rpt-rank {
    font-family: var(--mono); font-size: 11px; color: var(--text-3);
    width: 16px; text-align: center; flex-shrink: 0;
  }

  .rpt-prod-emoji {
    width: 32px; height: 32px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; flex-shrink: 0;
  }

  .rpt-prod-info { flex: 1; min-width: 0; }
  .rpt-prod-name { font-size: 13px; font-weight: 500; color: var(--text-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .rpt-prod-cat  { font-size: 11px; color: var(--text-3); margin-top: 1px; }

  .rpt-prod-right { text-align: right; flex-shrink: 0; min-width: 90px; }
  .rpt-prod-rev   { font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--text-1); }
  .rpt-prod-units { font-size: 11px; color: var(--text-3); margin-top: 1px; }

  /* Inline bar */
  .rpt-prod-bar-wrap {
    width: 56px; height: 4px; background: var(--border);
    border-radius: 2px; overflow: hidden; margin-top: 4px; margin-left: auto;
  }
  .rpt-prod-bar { height: 100%; border-radius: 2px; background: var(--accent); opacity: 0.35; }

  /* ── Cashier performance ── */
  .rpt-cashier-list { display: flex; flex-direction: column; }

  .rpt-cashier-row {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 18px; border-bottom: 1px solid var(--border);
    transition: background var(--tr);
  }
  .rpt-cashier-row:last-child { border-bottom: none; }
  .rpt-cashier-row:hover { background: var(--bg); }

  .rpt-cashier-avatar {
    width: 36px; height: 36px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 700; color: #fff; flex-shrink: 0;
  }

  .rpt-cashier-info { flex: 1; min-width: 0; }
  .rpt-cashier-name { font-size: 13px; font-weight: 500; color: var(--text-1); }
  .rpt-cashier-meta { font-size: 11px; color: var(--text-3); margin-top: 2px; }

  .rpt-cashier-stats { text-align: right; flex-shrink: 0; }
  .rpt-cashier-rev   { font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--text-1); }
  .rpt-cashier-txns  { font-size: 11px; color: var(--text-3); margin-top: 1px; }

  .cashier-bar-wrap {
    width: 60px; height: 4px; background: var(--border);
    border-radius: 2px; overflow: hidden; margin-top: 4px; margin-left: auto;
  }
  .cashier-bar { height: 100%; border-radius: 2px; }

  /* ── Payment breakdown ── */
  .rpt-pay-section { padding: 16px 18px; display: flex; flex-direction: column; gap: 10px; }

  .pay-method-row {
    display: flex; align-items: center; gap: 12px;
  }
  .pay-method-icon {
    width: 32px; height: 32px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;
  }
  .pay-method-info { flex: 1; }
  .pay-method-name { font-size: 13px; font-weight: 500; color: var(--text-1); margin-bottom: 4px; }
  .pay-method-bar-wrap { height: 5px; background: var(--border); border-radius: 3px; overflow: hidden; }
  .pay-method-bar { height: 100%; border-radius: 3px; transition: width 0.6s ease; }
  .pay-method-val { font-family: var(--mono); font-size: 12px; font-weight: 600; color: var(--text-1); flex-shrink: 0; white-space: nowrap; }
  .pay-method-pct { font-size: 10px; color: var(--text-3); flex-shrink: 0; white-space: nowrap; min-width: 30px; text-align: right; }

  /* ── Transaction log ── */
  .rpt-txn-section { animation: kpiIn 0.4s 0.4s ease both; }

  .rpt-txn-filters {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 18px; border-bottom: 1px solid var(--border);
    flex-wrap: wrap;
  }

  .rpt-txn-search-wrap {
    flex: 1; min-width: 180px; position: relative; display: flex; align-items: center;
  }
  .rpt-txn-search-icon { position: absolute; left: 12px; color: var(--text-3); pointer-events: none; display: flex; }
  .rpt-txn-search {
    width: 100%; padding: 8px 12px 8px 34px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 8px; font-family: var(--font); font-size: 13px;
    color: var(--text-1); outline: none; transition: border-color var(--tr);
  }
  .rpt-txn-search::placeholder { color: var(--text-3); }
  .rpt-txn-search:focus { border-color: var(--text-1); }

  .rpt-txn-select {
    padding: 8px 12px; background: var(--bg);
    border: 1px solid var(--border); border-radius: 8px;
    font-family: var(--font); font-size: 12.5px; color: var(--text-2);
    outline: none; cursor: pointer; -webkit-appearance: none; min-width: 110px;
  }

  .rpt-txn-count { font-size: 11px; color: var(--text-3); font-family: var(--mono); white-space: nowrap; }

  /* Table */
  .rpt-txn-table-wrap { overflow-x: auto; }
  .rpt-txn-table { width: 100%; border-collapse: collapse; }

  .rpt-txn-table thead tr { background: var(--surface-2); border-bottom: 1px solid var(--border); }
  .rpt-txn-table th {
    padding: 10px 16px; text-align: left;
    font-size: 11px; font-weight: 600; color: var(--text-3);
    text-transform: uppercase; letter-spacing: 0.07em; white-space: nowrap;
    cursor: pointer; user-select: none; transition: color var(--tr);
  }
  .rpt-txn-table th:hover { color: var(--text-1); }
  .rpt-txn-table th.sorted { color: var(--text-1); }
  .sort-arr { margin-left: 4px; font-size: 10px; opacity: 0.5; }
  .sorted .sort-arr { opacity: 1; }

  .rpt-txn-table tbody tr {
    border-bottom: 1px solid var(--border); transition: background var(--tr);
    animation: rowIn 0.2s ease both;
  }
  .rpt-txn-table tbody tr:last-child { border-bottom: none; }
  .rpt-txn-table tbody tr:hover { background: var(--bg); }

  @keyframes rowIn { from { opacity: 0; } to { opacity: 1; } }

  .rpt-txn-table td { padding: 11px 16px; font-size: 13px; color: var(--text-1); vertical-align: middle; white-space: nowrap; }

  .txn-id-cell { font-family: var(--mono); font-size: 12px; color: var(--text-2); }

  .cust-cell { display: flex; align-items: center; gap: 8px; }
  .cust-mini-avatar {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 700; color: #fff; flex-shrink: 0;
  }

  .method-badge {
    display: inline-flex; padding: 3px 9px; border-radius: 20px;
    font-size: 11px; font-weight: 500;
  }
  .mbadge-cash { background: rgba(26,122,74,0.08); color: var(--success); }
  .mbadge-momo { background: rgba(37,99,235,0.08); color: #2563EB; }
  [data-theme="dark"] .mbadge-cash { background: rgba(46,204,113,0.1); }
  [data-theme="dark"] .mbadge-momo { background: rgba(96,165,250,0.1); color: #60A5FA; }

  .status-badge {
    display: inline-flex; padding: 3px 9px; border-radius: 20px;
    font-size: 11px; font-weight: 500;
  }
  .sbadge-paid    { background: rgba(26,122,74,0.08);  color: var(--success); }
  .sbadge-pending { background: rgba(160,92,0,0.09);   color: var(--warning); }
  .sbadge-refund  { background: rgba(192,57,43,0.08);  color: var(--danger); }
  [data-theme="dark"] .sbadge-paid    { background: rgba(46,204,113,0.1); }
  [data-theme="dark"] .sbadge-pending { background: rgba(243,156,18,0.1); }
  [data-theme="dark"] .sbadge-refund  { background: rgba(224,92,74,0.1); }

  .amount-cell { font-family: var(--mono); font-weight: 600; }

  /* Pagination */
  .rpt-pagination {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 18px; border-top: 1px solid var(--border);
    flex-wrap: wrap; gap: 10px;
  }
  .rpt-page-info { font-size: 12px; color: var(--text-3); font-family: var(--mono); }
  .rpt-page-btns { display: flex; gap: 5px; }
  .page-btn {
    width: 30px; height: 30px; border-radius: 7px;
    border: 1px solid var(--border); background: transparent;
    color: var(--text-2); cursor: pointer; font-size: 12px;
    display: flex; align-items: center; justify-content: center;
    transition: all var(--tr); font-family: var(--mono);
  }
  .page-btn:hover { background: var(--surface-2); color: var(--text-1); }
  .page-btn.active { background: var(--accent); color: var(--accent-fg); border-color: var(--accent); }
  .page-btn:disabled { opacity: 0.35; cursor: not-allowed; }

  /* Toast */
  .rpt-toast {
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
   DATA
───────────────────────────────────────── */
const PERIODS = ["Today", "This Week", "This Month", "This Year"];
const PAGE_SIZE = 8;
const COLORS = ["#1A6B4A","#1D4ED8","#7C3AED","#BE185D","#B45309","#0F766E","#C2410C","#1E40AF"];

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
  revenue:  "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  txns:     "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M9 7h6 M9 11h6 M9 15h4",
  basket:   "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z M3 6h18 M16 10a4 4 0 0 1-8 0",
  growth:   "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3",
  search:   "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  chevL:    "M15 18l-6-6 6-6",
  chevR:    "M9 18l6-6-6-6",
};

/* ─────────────────────────────────────────
   REVENUE CHART
───────────────────────────────────────── */
function RevenueChart({ data, period }) {
  const [hovered, setHovered] = useState(null);
  const { labels, revenue, txns } = data;
  const maxRev = Math.max(...revenue);
  const W = 680, H = 160, PAD = { t: 10, b: 10, l: 8, r: 8 };
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;

  const pts = revenue.map((v, i) => {
    const x = PAD.l + (i / (revenue.length - 1)) * innerW;
    const y = PAD.t + innerH - (v / maxRev) * innerH * 0.88;
    return { x, y, v, label: labels[i], txn: txns[i] };
  });

  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const fillD = `${pathD} L ${pts[pts.length-1].x} ${H} L ${pts[0].x} ${H} Z`;

  // Y grid lines
  const yLines = [0, 0.25, 0.5, 0.75, 1].map(pct => ({
    y: PAD.t + innerH - pct * innerH * 0.88,
    val: Math.round(maxRev * pct),
  }));

  return (
    <div className="rpt-chart-area" style={{ position:"relative" }}>
      <svg className="rpt-chart-svg" viewBox={`0 0 ${W} ${H}`} style={{ height: 180 }}>
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="var(--text-1)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--text-1)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {yLines.map((l, i) => (
          <g key={i}>
            <line x1={PAD.l} y1={l.y} x2={W - PAD.r} y2={l.y}
              stroke="var(--border)" strokeWidth="0.5" />
            <text x={PAD.l} y={l.y - 4} fontSize="9" fill="var(--text-3)"
              fontFamily="var(--mono)">
              {l.val >= 1000 ? `${(l.val/1000).toFixed(1)}k` : l.val}
            </text>
          </g>
        ))}

        {/* Area fill */}
        <path d={fillD} fill="url(#revGrad)" />

        {/* Line */}
        <path d={pathD} fill="none" stroke="var(--text-1)" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" />

        {/* Data points */}
        {pts.map((p, i) => (
          <g key={i}
            onMouseEnter={() => setHovered(p)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor:"pointer" }}>
            <circle cx={p.x} cy={p.y} r="12" fill="transparent" />
            <circle cx={p.x} cy={p.y} r={hovered === p ? 5 : 3.5}
              fill={hovered === p ? "var(--text-1)" : "var(--surface)"}
              stroke="var(--text-1)" strokeWidth="2"
              style={{ transition:"r 0.15s ease" }} />
          </g>
        ))}
      </svg>

      {/* Tooltip */}
      {hovered && (
        <div className="chart-tooltip" style={{
          left: `${(hovered.x / W) * 100}%`,
          top: `${(hovered.y / H) * 100}%`,
        }}>
          {hovered.label} — GH₵{hovered.v.toLocaleString()} · {hovered.txn} txns
        </div>
      )}

      <div className="rpt-chart-labels">
        {labels.map(l => <span key={l} className="rpt-chart-label">{l}</span>)}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   DONUT CHART for payment methods
───────────────────────────────────────── */
function DonutChart({ methods }) {
  const total = methods.reduce((s, m) => s + m.val, 0);
  const colors = ["#1A7A4A","#2563EB","#9CA3AF"];
  let cum = 0;
  const R = 40, cx = 50, cy = 50, stroke = 14;
  const circumference = 2 * Math.PI * R;

  return (
    <div style={{ display:"flex", alignItems:"center", gap:20, padding:"0 18px 16px" }}>
      <svg viewBox="0 0 100 100" style={{ width:90, height:90, flexShrink:0 }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        {methods.map((m, i) => {
          const dash = (m.pct / 100) * circumference;
          const gap  = circumference - dash;
          const offset = circumference - (cum / 100) * circumference;
          cum += m.pct;
          return (
            <circle key={i} cx={cx} cy={cy} r={R} fill="none"
              stroke={colors[i]} strokeWidth={stroke}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={offset}
              strokeLinecap="butt"
              style={{ transform:"rotate(-90deg)", transformOrigin:"50% 50%", transition:"stroke-dasharray 0.6s ease" }} />
          );
        })}
        <text x={cx} y={cy-5} textAnchor="middle" fontSize="10" fill="var(--text-3)" fontFamily="var(--mono)">Total</text>
        <text x={cx} y={cy+8} textAnchor="middle" fontSize="9" fill="var(--text-1)" fontFamily="var(--mono)" fontWeight="600">
          GH₵{(total/1000).toFixed(1)}k
        </text>
      </svg>
      <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8 }}>
        {methods.map((m, i) => (
          <div key={m.name} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12 }}>
            <div style={{ width:8,height:8,borderRadius:2,background:colors[i],flexShrink:0 }} />
            <span style={{ flex:1, color:"var(--text-2)" }}>{m.name}</span>
            <span style={{ fontFamily:"var(--mono)", fontWeight:600, color:"var(--text-1)" }}>
              GH₵{m.val.toLocaleString()}
            </span>
            <span style={{ color:"var(--text-3)", minWidth:30, textAlign:"right" }}>{m.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   SALES REPORTS PAGE
───────────────────────────────────────── */
export default function ReportsPage({ transactions = [] }) {
  const [period, setPeriod]     = useState("Today");
  const [txnSearch, setTxnSearch] = useState("");
  const [txnFilter, setTxnFilter] = useState("All");
  const [sortKey, setSortKey]   = useState("id");
  const [sortDir, setSortDir]   = useState("desc");
  const [page, setPage]         = useState(1);
  const [toast, setToast]       = useState(null);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(null), 2000); };

  // ── Date helpers ─────────────────────────────────────────────
  const now = new Date();
  const msPerDay = 86400000;

  const isSameDay = (txnDate, refDate) => {
    const s = refDate.toLocaleDateString("en-GH", { day:"numeric", month:"short", year:"numeric" });
    return txnDate === s;
  };

  // Filter transactions by period
  const filterByPeriod = (p) => {
    const d = new Date(now);
    return transactions.filter(t => {
      if (p === "Today")      return isSameDay(t.date, d);
      if (p === "This Week")  {
        for (let i = 0; i < 7; i++) {
          if (isSameDay(t.date, new Date(now - i * msPerDay))) return true;
        }
        return false;
      }
      if (p === "This Month") {
        return t.date.includes(
          d.toLocaleDateString("en-GH", { month:"short", year:"numeric" })
        );
      }
      if (p === "This Year")  return t.date.includes(String(d.getFullYear()));
      return true;
    });
  };

  const periodTxns = filterByPeriod(period);

  // ── KPI cards ─────────────────────────────────────────────────
  const totalRev  = periodTxns.reduce((s, t) => s + t.amount, 0);
  const txnCount  = periodTxns.length;
  const avgBasket = txnCount > 0 ? totalRev / txnCount : 0;

  const kpi = {
    rev:    totalRev.toLocaleString(undefined, { maximumFractionDigits: 0 }),
    txns:   String(txnCount),
    avg:    avgBasket.toFixed(2),
    growth: txnCount > 0 ? `${txnCount} sales` : "No sales",
    gDir:   "up",
  };

  // ── Chart data ────────────────────────────────────────────────
  const buildChartData = () => {
    if (period === "Today") {
      const hours = ["6am","8am","10am","12pm","2pm","4pm","6pm","8pm"];
      const buckets = [6,8,10,12,14,16,18,20];
      const revenue = buckets.map(h =>
        periodTxns.filter(t => {
          const hr = parseInt(t.time?.split(":")[0] || "0");
          return hr >= h && hr < h + 2;
        }).reduce((s, t) => s + t.amount, 0)
      );
      const txns = buckets.map(h =>
        periodTxns.filter(t => {
          const hr = parseInt(t.time?.split(":")[0] || "0");
          return hr >= h && hr < h + 2;
        }).length
      );
      return { labels: hours, revenue, txns };
    }
    if (period === "This Week") {
      const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
      const revenue = Array(7).fill(0);
      const txns    = Array(7).fill(0);
      for (let d = 6; d >= 0; d--) {
        const day = new Date(now - d * msPerDay);
        const dStr = day.toLocaleDateString("en-GH", { day:"numeric", month:"short", year:"numeric" });
        periodTxns.filter(t => t.date === dStr).forEach(t => {
          revenue[6 - d] += t.amount;
          txns[6 - d]    += 1;
        });
      }
      const labels = Array.from({ length: 7 }, (_, i) =>
        DAY_NAMES[new Date(now - (6 - i) * msPerDay).getDay()]
      );
      return { labels, revenue, txns };
    }
    if (period === "This Month") {
      const labels  = ["W1","W2","W3","W4"];
      const revenue = Array(4).fill(0);
      const txns    = Array(4).fill(0);
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      periodTxns.forEach(t => {
        const parts = t.date.split(" ");
        const day = parseInt(parts[0]) || 1;
        const week = Math.min(Math.floor((day - 1) / 7), 3);
        revenue[week] += t.amount;
        txns[week]    += 1;
      });
      return { labels, revenue, txns };
    }
    // This Year
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const revenue = Array(12).fill(0);
    const txns    = Array(12).fill(0);
    periodTxns.forEach(t => {
      const mi = months.findIndex(m => t.date.includes(m));
      if (mi >= 0) { revenue[mi] += t.amount; txns[mi] += 1; }
    });
    return { labels: months, revenue, txns };
  };

  const chartDat = buildChartData();

  // ── Top products ──────────────────────────────────────────────
  const prodMap = {};
  periodTxns.forEach(t => {
    (t.items || []).forEach(item => {
      if (!prodMap[item.id]) {
        prodMap[item.id] = {
          name: item.name, cat: item.category || item.cat || "",
          emoji: item.emoji || "📦", bg: item.bg || "#F5F5F5",
          rev: 0, units: 0,
        };
      }
      prodMap[item.id].rev   += item.price * item.qty;
      prodMap[item.id].units += item.qty;
    });
  });
  const sortedProds = Object.values(prodMap).sort((a, b) => b.rev - a.rev).slice(0, 6);
  const maxProdRev  = sortedProds[0]?.rev || 1;
  const TOP_PRODUCTS = sortedProds.map(p => ({
    ...p, pct: Math.round((p.rev / maxProdRev) * 100),
  }));

  // ── Cashier performance ───────────────────────────────────────
  const cashierMap = {};
  periodTxns.forEach((t, i) => {
    const name = t.cashier || "Unknown";
    if (!cashierMap[name]) {
      cashierMap[name] = {
        name,
        initials: name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2),
        color: COLORS[Object.keys(cashierMap).length % COLORS.length],
        rev: 0, txns: 0,
      };
    }
    cashierMap[name].rev  += t.amount;
    cashierMap[name].txns += 1;
  });
  const sortedCashiers = Object.values(cashierMap).sort((a, b) => b.rev - a.rev);
  const maxCashierRev  = sortedCashiers[0]?.rev || 1;
  const CASHIERS = sortedCashiers.map(c => ({
    ...c, pct: Math.round((c.rev / maxCashierRev) * 100),
  }));

  // ── Payment methods ───────────────────────────────────────────
  const cashTotal = periodTxns.filter(t => t.method === "cash").reduce((s, t) => s + t.amount, 0);
  const momoTotal = periodTxns.filter(t => t.method === "momo").reduce((s, t) => s + t.amount, 0);
  const payTotal  = cashTotal + momoTotal || 1;
  const PAYMENT_METHODS = [
    { name:"Cash",         icon:"💵", val: cashTotal, pct: Math.round((cashTotal / payTotal) * 100) },
    { name:"Mobile Money", icon:"📱", val: momoTotal, pct: Math.round((momoTotal / payTotal) * 100) },
  ].filter(m => m.val > 0);

  // ── Transaction log (ALL time — not filtered by period) ───────
  const ALL_TRANSACTIONS = transactions.map(t => ({
    id:       t.id,
    customer: t.customer,
    initials: t.initials,
    color:    t.color,
    cashier:  t.cashier,
    method:   t.method,
    status:   t.status,
    amount:   t.amount,
    items:    t.itemCount || (t.items ? t.items.length : 0),
    date:     `${t.date}, ${t.time}`,
  }));

  /* ── Filter transactions ── */
  const filteredTxns = ALL_TRANSACTIONS
    .filter(t => {
      const ms = t.id.toLowerCase().includes(txnSearch.toLowerCase()) ||
                 t.customer.toLowerCase().includes(txnSearch.toLowerCase()) ||
                 (t.cashier || "").toLowerCase().includes(txnSearch.toLowerCase());
      const mf = txnFilter === "All" || t.status === txnFilter || t.method === txnFilter;
      return ms && mf;
    })
    .sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (sortKey === "amount") return sortDir === "asc" ? av - bv : bv - av;
      if (sortKey === "items")  return sortDir === "asc" ? av - bv : bv - av;
      if (typeof av === "string") { av = av.toLowerCase(); bv = bv.toLowerCase(); }
      return sortDir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });

  const totalPages  = Math.ceil(filteredTxns.length / PAGE_SIZE);
  const paginated   = filteredTxns.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = key => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
    setPage(1);
  };

  const SortTh = ({ label, field }) => (
    <th className={sortKey === field ? "sorted" : ""} onClick={() => handleSort(field)}>
      {label}<span className="sort-arr">{sortKey === field ? (sortDir==="asc"?"▲":"▼") : "⇅"}</span>
    </th>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="rpt-wrap">

        {/* Top bar */}
        <div className="rpt-topbar">
          <div className="rpt-topbar-left">
            <h2>Sales Reports</h2>
            <p>Track revenue, transactions and performance across your store</p>
          </div>
          <div className="rpt-topbar-right">
            <div className="period-tabs">
              {PERIODS.map(p => (
                <button key={p}
                  className={`period-tab ${period === p ? "active" : ""}`}
                  onClick={() => { setPeriod(p); setPage(1); }}>
                  {p}
                </button>
              ))}
            </div>
            <button className="btn-export" onClick={() => showToast("📥 Report exported")}>
              <Ic d={ICONS.download} /> Export
            </button>
          </div>
        </div>

        {/* KPI cards */}
        <div className="rpt-kpis">
          {[
            { label:"Total Revenue",    val:`GH₵ ${kpi.rev}`,  icon:"revenue", bg:"#F0FDF4", iconCol:"var(--success)", foot:`${kpi.txns} transactions`, fDir: kpi.gDir },
            { label:"Transactions",     val:kpi.txns,           icon:"txns",    bg:"#EFF6FF", iconCol:"#2563EB",        foot:"completed sales",           fDir:"up" },
            { label:"Avg. Basket Size", val:`GH₵ ${kpi.avg}`,  icon:"basket",  bg:"#FDF4FF", iconCol:"#7C3AED",        foot:"per transaction",           fDir:"up" },
            { label:"Revenue Growth",   val:kpi.growth,         icon:"growth",  bg:"#FFFBEB", iconCol:"var(--warning)", foot:`in ${period.toLowerCase()}`, fDir:"up" },
          ].map(k => (
            <div className="rpt-kpi" key={k.label}>
              <div className="rpt-kpi-top">
                <span className="rpt-kpi-label">{k.label}</span>
                <div className="rpt-kpi-icon" style={{ background: k.bg }}>
                  <Ic d={ICONS[k.icon]} size={15} />
                </div>
              </div>
              <div className="rpt-kpi-val">{k.val}</div>
              <div className="rpt-kpi-foot">
                <span className={k.fDir === "up" ? "trend-up" : "trend-down"}>
                  {k.fDir === "up" ? "▲" : "▼"}
                </span>
                <span>{k.foot}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Revenue chart */}
        <div className="rpt-chart-panel">
          <div className="rpt-panel-header">
            <span className="rpt-panel-title">Revenue — {period}</span>
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-dot" style={{ background:"var(--text-1)" }} />
                Revenue (GH₵)
              </div>
            </div>
          </div>
          <RevenueChart data={chartDat} period={period} />
        </div>

        {/* Lower: top products + cashier perf */}
        <div className="rpt-lower">

          {/* Top products */}
          <div className="rpt-panel">
            <div className="rpt-panel-header">
              <span className="rpt-panel-title">Top Products</span>
              <span className="rpt-panel-sub">{period}</span>
            </div>
            <div className="rpt-prod-list">
              {TOP_PRODUCTS.length === 0 ? (
                <div style={{ padding:"24px", textAlign:"center", color:"var(--text-3)", fontSize:13 }}>
                  No sales data yet for {period.toLowerCase()}.
                </div>
              ) : TOP_PRODUCTS.map((p, i) => (
                <div className="rpt-prod-row" key={p.name}>
                  <span className="rpt-rank">{i + 1}</span>
                  <div className="rpt-prod-emoji" style={{ background: p.bg }}>{p.emoji}</div>
                  <div className="rpt-prod-info">
                    <div className="rpt-prod-name">{p.name}</div>
                    <div className="rpt-prod-cat">{p.cat}</div>
                  </div>
                  <div className="rpt-prod-right">
                    <div className="rpt-prod-rev">GH₵ {p.rev.toLocaleString(undefined, { maximumFractionDigits:0 })}</div>
                    <div className="rpt-prod-units">{p.units} units</div>
                    <div className="rpt-prod-bar-wrap">
                      <div className="rpt-prod-bar" style={{ width:`${p.pct}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cashier performance + payment breakdown */}
          <div style={{ display:"flex", flexDirection:"column", gap:18 }}>

            <div className="rpt-panel">
              <div className="rpt-panel-header">
                <span className="rpt-panel-title">Cashier Performance</span>
                <span className="rpt-panel-sub">{period}</span>
              </div>
              <div className="rpt-cashier-list">
                {CASHIERS.length === 0 ? (
                  <div style={{ padding:"24px", textAlign:"center", color:"var(--text-3)", fontSize:13 }}>
                    No cashier data yet for {period.toLowerCase()}.
                  </div>
                ) : CASHIERS.map((c, i) => (
                  <div className="rpt-cashier-row" key={c.name}>
                    <div className="rpt-cashier-avatar" style={{ background: c.color }}>
                      {c.initials}
                    </div>
                    <div className="rpt-cashier-info">
                      <div className="rpt-cashier-name">{c.name}</div>
                      <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:4 }}>
                        <div className="cashier-bar-wrap" style={{ flex:1 }}>
                          <div className="cashier-bar" style={{ width:`${c.pct}%`, background: c.color, opacity:0.7 }} />
                        </div>
                        <span style={{ fontSize:10, color:"var(--text-3)", fontFamily:"var(--mono)" }}>{c.pct}%</span>
                      </div>
                    </div>
                    <div className="rpt-cashier-stats">
                      <div className="rpt-cashier-rev">GH₵ {c.rev.toLocaleString(undefined, { maximumFractionDigits:0 })}</div>
                      <div className="rpt-cashier-txns">{c.txns} txns</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment breakdown */}
            <div className="rpt-panel">
              <div className="rpt-panel-header">
                <span className="rpt-panel-title">Payment Methods</span>
                <span className="rpt-panel-sub">{period}</span>
              </div>
              <DonutChart methods={PAYMENT_METHODS} />
            </div>

          </div>
        </div>

        {/* Transaction log */}
        <div className="rpt-panel rpt-txn-section">
          <div className="rpt-panel-header">
            <span className="rpt-panel-title">Transaction Log</span>
            <span className="rpt-panel-sub">{filteredTxns.length} records</span>
          </div>

          {/* Filters */}
          <div className="rpt-txn-filters">
            <div className="rpt-txn-search-wrap">
              <span className="rpt-txn-search-icon"><Ic d={ICONS.search} size={14} /></span>
              <input className="rpt-txn-search"
                placeholder="Search by ID, customer or cashier…"
                value={txnSearch}
                onChange={e => { setTxnSearch(e.target.value); setPage(1); }} />
            </div>
            <select className="rpt-txn-select" value={txnFilter}
              onChange={e => { setTxnFilter(e.target.value); setPage(1); }}>
              <option value="All">All</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="refund">Refund</option>
              <option value="cash">Cash</option>
              <option value="momo">Mobile Money</option>
            </select>
            <span className="rpt-txn-count">{filteredTxns.length} / {ALL_TRANSACTIONS.length}</span>
          </div>

          {/* Table */}
          <div className="rpt-txn-table-wrap">
            <table className="rpt-txn-table">
              <thead>
                <tr>
                  <SortTh label="TXN ID"    field="id" />
                  <SortTh label="Customer"  field="customer" />
                  <SortTh label="Cashier"   field="cashier" />
                  <th>Method</th>
                  <th>Status</th>
                  <SortTh label="Items"     field="items" />
                  <SortTh label="Amount"    field="amount" />
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign:"center", padding:"32px", color:"var(--text-3)", fontSize:13 }}>
                      {ALL_TRANSACTIONS.length === 0
                        ? "No transactions yet. Complete a sale on the POS screen."
                        : "No transactions match your search / filter."}
                    </td>
                  </tr>
                ) : paginated.map((t, idx) => (
                  <tr key={t.id} style={{ animationDelay:`${idx*0.025}s` }}>
                    <td><span className="txn-id-cell">{t.id}</span></td>
                    <td>
                      <div className="cust-cell">
                        <div className="cust-mini-avatar" style={{ background: t.color }}>
                          {t.initials}
                        </div>
                        {t.customer}
                      </div>
                    </td>
                    <td style={{ color:"var(--text-2)", fontSize:12.5 }}>{t.cashier}</td>
                    <td>
                      <span className={`method-badge mbadge-${t.method}`}>
                        {t.method === "momo" ? "MoMo" : "Cash"}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge sbadge-${t.status}`}>{t.status}</span>
                    </td>
                    <td style={{ fontFamily:"var(--mono)", fontSize:12, color:"var(--text-2)" }}>{t.items}</td>
                    <td><span className="amount-cell">GH₵ {t.amount.toFixed(2)}</span></td>
                    <td style={{ fontSize:11.5, color:"var(--text-3)" }}>{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="rpt-pagination">
            <span className="rpt-page-info">
              Showing {Math.min((page-1)*PAGE_SIZE+1, filteredTxns.length)}–{Math.min(page*PAGE_SIZE, filteredTxns.length)} of {filteredTxns.length}
            </span>
            <div className="rpt-page-btns">
              <button className="page-btn" onClick={() => setPage(p => p-1)} disabled={page === 1}>
                <Ic d={ICONS.chevL} size={12} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i+1}
                  className={`page-btn ${page === i+1 ? "active" : ""}`}
                  onClick={() => setPage(i+1)}>
                  {i+1}
                </button>
              ))}
              <button className="page-btn" onClick={() => setPage(p => p+1)} disabled={page === totalPages}>
                <Ic d={ICONS.chevR} size={12} />
              </button>
            </div>
          </div>
        </div>

      </div>

      {toast && <div className="rpt-toast">{toast}</div>}
    </>
  );
}