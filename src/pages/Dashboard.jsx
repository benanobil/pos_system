// ─────────────────────────────────────────────────────────────
// Dashboard.jsx — Main Dashboard Page
//
// This is the first screen users see after logging in.
// It shows a summary of the store's performance including:
//   - A personalised greeting based on the time of day
//   - 4 stat cards (revenue, sales, customers, low stock)
//   - A weekly revenue bar chart
//   - Recent transactions list
//   - Top selling products list
//   - Low stock alerts
//
// The component receives two props:
//   user       — the logged-in user object (has name, role, etc.)
//   onNavigate — function to switch to another page (e.g. inventory)
// ─────────────────────────────────────────────────────────────

// useState  — creates reactive variables that re-render the component when changed
// useEffect — runs code after the component mounts or when dependencies change
// useRef    — creates a reference that persists across re-renders (used for animation frames)
import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   STYLES
   ─────────────────────────────────────────
   All CSS is written as a template literal string and injected
   into the page via a <style> tag in the JSX.
   
   CSS variables like var(--text-1) and var(--surface) are defined
   in the parent App component. This means the dashboard automatically
   adapts to light/dark theme without needing its own theme logic.
   
   Key CSS concepts used:
   - CSS Grid (grid-template-columns) — for the stat cards and lower panels
   - Flexbox (display: flex) — for rows and alignment
   - @keyframes — for entrance animations (fade in, slide up)
   - @media queries — for responsive design on smaller screens
   - transition — for smooth hover effects
───────────────────────────────────────── */
const styles = `
  /* 
     .db-wrap is the outermost container for the entire dashboard.
     It uses flexbox in column direction to stack sections vertically
     with a 24px gap between each section.
     The animation makes the dashboard fade in and slide up when it loads.
  */
  .db-wrap {
    display: flex;
    flex-direction: column;
    gap: 24px;
    animation: dbFadeIn 0.35s ease;
  }

  /* 
     @keyframes defines an animation sequence.
     dbFadeIn starts invisible and shifted down 10px,
     then animates to fully visible and in position.
  */
  @keyframes dbFadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Greeting bar ──
     The greeting bar sits at the top of the dashboard.
     It uses flexbox with space-between to push the greeting text
     to the left and the date badge to the right.
     flex-wrap: wrap means on small screens, the date badge
     will wrap below the greeting instead of overflowing.
  */
  .db-greeting {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  .db-greeting-left h2 {
    font-size: 22px;
    font-weight: 600;
    letter-spacing: -0.4px;
    color: var(--text-1);
    margin-bottom: 2px;
  }

  .db-greeting-left p {
    font-size: 13px;
    color: var(--text-3);
  }

  /* 
     The date badge uses the monospace font (var(--mono)) so that
     numbers and letters align neatly. white-space: nowrap prevents
     the date text from breaking across lines.
  */
  .db-date-badge {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--text-2);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 7px 14px;
    white-space: nowrap;
  }

  /* ── Stat cards ──
     CSS Grid is used to create 4 equal-width columns.
     repeat(4, 1fr) means "4 columns, each taking 1 fraction of
     the available space" — so they share the width equally.
     
     The @media queries below change the grid layout on smaller screens:
     - Below 1100px: 2 columns (2x2 grid)
     - Below 600px: 1 column (stacked vertically)
  */
  .db-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  @media (max-width: 1100px) { .db-stats { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 600px)  { .db-stats { grid-template-columns: 1fr; } }

  /* 
     Each stat card is a white box with a border and rounded corners.
     It uses flexbox in column direction to stack its content vertically.
     The cardSlide animation makes each card slide up and fade in.
     The :hover effect adds a subtle shadow and lifts the card up 1px.
  */
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: box-shadow var(--tr), transform var(--tr);
    animation: cardSlide 0.4s ease both;
  }

  .stat-card:hover {
    box-shadow: var(--shadow);
    transform: translateY(-1px);
  }

  /* 
     animation-delay staggers the cards so they appear one after another
     instead of all at once. Each card waits a bit longer before animating.
     :nth-child(1) = first card starts after 0.05s
     :nth-child(2) = second card starts after 0.10s, etc.
  */
  .stat-card:nth-child(1) { animation-delay: 0.05s; }
  .stat-card:nth-child(2) { animation-delay: 0.10s; }
  .stat-card:nth-child(3) { animation-delay: 0.15s; }
  .stat-card:nth-child(4) { animation-delay: 0.20s; }

  /* 
     cardSlide is the entrance animation for each stat card.
     "both" in animation means the element stays in its final state
     after the animation ends AND applies the initial state before it starts.
  */
  @keyframes cardSlide {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* 
     The top row of each stat card contains the label on the left
     and the icon on the right. space-between pushes them apart.
  */
  .stat-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* 
     The label text is small, uppercase, and uses letter-spacing
     to spread the letters apart slightly for a clean look.
  */
  .stat-card-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--text-3);
    text-transform: uppercase;
    letter-spacing: 0.07em;
  }

  /* 
     The icon container is a small rounded square with a coloured
     background. Each icon gets a different colour class (green, blue, etc.)
  */
  .stat-card-icon {
    width: 34px;
    height: 34px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  /* 
     These colour classes use rgba() for semi-transparent backgrounds.
     rgba(26,122,74,0.1) means green with 10% opacity — this creates
     a subtle tinted background behind each icon.
  */
  .icon-green  { background: rgba(26,122,74,0.1);  color: var(--success); }
  .icon-blue   { background: rgba(37,99,235,0.1);  color: #2563EB; }
  .icon-amber  { background: rgba(160,92,0,0.1);   color: var(--warning); }
  .icon-red    { background: rgba(192,57,43,0.1);  color: var(--danger); }

  /* 
     In dark theme, the icon backgrounds need slightly different
     opacity values to look good against the dark surface.
     [data-theme="dark"] is a CSS attribute selector that only
     applies when the parent element has data-theme="dark".
  */
  [data-theme="dark"] .icon-green  { background: rgba(46,204,113,0.12); }
  [data-theme="dark"] .icon-blue   { background: rgba(96,165,250,0.12); color: #60A5FA; }
  [data-theme="dark"] .icon-amber  { background: rgba(243,156,18,0.12); }
  [data-theme="dark"] .icon-red    { background: rgba(224,92,74,0.12); }

  /* 
     The large number displayed on each stat card.
     font-family: var(--mono) uses monospace font so numbers
     align properly. letter-spacing: -0.8px tightens the spacing
     between digits for a compact look.
  */
  .stat-card-value {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.8px;
    color: var(--text-1);
    font-family: var(--mono);
    line-height: 1;
  }

  /* 
     The footer of each stat card shows the trend arrow and description.
     It uses flexbox to align the trend indicator and text side by side.
  */
  .stat-card-footer {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--text-3);
  }

  /* 
     Trend colours: green for positive trends, red for negative.
     These use the CSS variables var(--success) and var(--danger)
     which are defined in the parent component's theme.
  */
  .trend-up   { color: var(--success); font-weight: 500; }
  .trend-down { color: var(--danger);  font-weight: 500; }

  /* 
     The sparkline is a tiny line chart shown inside each stat card.
     It takes the full width and has a fixed height of 36px.
  */
  .sparkline { width: 100%; height: 36px; }

  /* ── Lower grid ──
     The lower section uses a 2-column grid to show
     Recent Transactions on the left and Top Products on the right.
     On screens smaller than 900px, it switches to a single column.
  */
  .db-lower {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  @media (max-width: 900px) { .db-lower { grid-template-columns: 1fr; } }

  /* ── Panel shared ──
     .db-panel is used for all the white box panels (transactions,
     products, low stock). They share the same base styling.
     overflow: hidden ensures content with rounded corners
     doesn't leak outside the border radius.
  */
  .db-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    animation: cardSlide 0.4s ease both;
  }

  /* Stagger the panel entrance animations */
  .db-panel:nth-child(1) { animation-delay: 0.25s; }
  .db-panel:nth-child(2) { animation-delay: 0.30s; }
  .db-panel:nth-child(3) { animation-delay: 0.35s; }

  /* 
     Panel header — each panel has a title on the left and
     an action button (like "View all →") on the right.
     border-bottom creates a dividing line between header and content.
  */
  .db-panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
  }

  .db-panel-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-1);
    letter-spacing: -0.1px;
  }

  /* 
     The action button looks like a text link.
     background: none and border: none remove default button styling.
     The hover effect adds a subtle background colour.
  */
  .db-panel-action {
    font-size: 12px;
    color: var(--text-3);
    background: none;
    border: none;
    cursor: pointer;
    font-family: var(--font);
    padding: 4px 8px;
    border-radius: 6px;
    transition: background var(--tr), color var(--tr);
  }

  .db-panel-action:hover { background: var(--surface-2); color: var(--text-1); }

  /* ── Recent transactions ──
     The transaction list is a vertical stack of rows.
     Each row shows customer info, transaction details, and amount.
  */
  .txn-list { display: flex; flex-direction: column; }

  /* 
     Each transaction row uses flexbox to align:
     avatar | customer info | amount + badge
     The hover effect adds a subtle background highlight.
     :last-child removes the bottom border from the last row
     to avoid a double border at the panel edge.
  */
  .txn-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    border-bottom: 1px solid var(--border);
    transition: background var(--tr);
  }

  .txn-row:last-child { border-bottom: none; }
  .txn-row:hover { background: var(--surface-2); }

  /* 
     The avatar is a small circle showing the customer's initials.
     border-radius: 50% makes a square element into a perfect circle.
     flex-shrink: 0 prevents the avatar from shrinking when space is tight.
  */
  .txn-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: var(--surface-2);
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-2);
    flex-shrink: 0;
  }

  /* 
     flex: 1 makes the info section take up all remaining space.
     min-width: 0 is needed so that text-overflow: ellipsis works
     properly inside a flex container (prevents text from overflowing).
  */
  .txn-info { flex: 1; min-width: 0; }

  /* 
     white-space: nowrap prevents the name from wrapping.
     overflow: hidden + text-overflow: ellipsis adds "..." at the end
     if the name is too long to fit in the available space.
  */
  .txn-name {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-1);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 
     The meta row shows transaction ID, payment method, and time.
     Each piece of info is separated by a small dot (txn-dot).
  */
  .txn-meta {
    font-size: 11px;
    color: var(--text-3);
    margin-top: 1px;
    display: flex;
    gap: 6px;
    align-items: center;
  }

  /* A tiny 3px circle used as a separator between meta items */
  .txn-dot {
    width: 3px; height: 3px;
    background: var(--border);
    border-radius: 50%;
  }

  .txn-amount {
    font-family: var(--mono);
    font-size: 13px;
    font-weight: 500;
    color: var(--text-1);
    white-space: nowrap;
  }

  /* 
     Status badges — small coloured pills that show "paid", "pending", or "refund".
     border-radius: 20px makes them pill-shaped.
     Each status gets a different background and text colour.
  */
  .txn-badge {
    font-size: 10px;
    font-weight: 500;
    padding: 2px 8px;
    border-radius: 20px;
    flex-shrink: 0;
  }

  .badge-paid    { background: rgba(26,122,74,0.1);  color: var(--success); }
  .badge-pending { background: rgba(160,92,0,0.1);   color: var(--warning); }
  .badge-refund  { background: rgba(192,57,43,0.1);  color: var(--danger); }

  /* Dark theme overrides for badge backgrounds */
  [data-theme="dark"] .badge-paid    { background: rgba(46,204,113,0.12); }
  [data-theme="dark"] .badge-pending { background: rgba(243,156,18,0.12); }
  [data-theme="dark"] .badge-refund  { background: rgba(224,92,74,0.12); }

  /* ── Top products ──
     Similar layout to transactions — a vertical list of rows.
     Each row shows: rank number | emoji icon | product info | sales data
  */
  .product-list { display: flex; flex-direction: column; }

  .product-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 20px;
    border-bottom: 1px solid var(--border);
    transition: background var(--tr);
  }

  .product-row:last-child { border-bottom: none; }
  .product-row:hover { background: var(--surface-2); }

  /* The rank number (1, 2, 3...) shown on the left of each product */
  .product-rank {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--text-3);
    width: 18px;
    text-align: center;
    flex-shrink: 0;
  }

  /* A small coloured square showing the product's emoji */
  .product-color {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
  }

  .product-info { flex: 1; min-width: 0; }

  .product-name {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-1);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .product-category {
    font-size: 11px;
    color: var(--text-3);
    margin-top: 1px;
  }

  .product-right { text-align: right; flex-shrink: 0; }

  .product-sales {
    font-family: var(--mono);
    font-size: 13px;
    font-weight: 500;
    color: var(--text-1);
  }

  .product-units {
    font-size: 11px;
    color: var(--text-3);
    margin-top: 1px;
  }

  /* 
     A thin progress bar showing relative sales performance.
     The wrapper creates the grey track, and the inner .product-bar
     fills it with a percentage width to show how well the product sold
     compared to the top seller.
  */
  .product-bar-wrap {
    width: 60px;
    height: 4px;
    background: var(--surface-2);
    border-radius: 2px;
    overflow: hidden;
    margin-top: 4px;
    margin-left: auto;
  }

  .product-bar {
    height: 100%;
    border-radius: 2px;
    background: var(--text-1);
    opacity: 0.25;
    transition: width 0.6s ease;
  }

  /* ── Low stock alerts ──
     Similar list layout showing items that need restocking.
     Each row has: emoji icon | item info | quantity + level bar
  */
  .stock-list { display: flex; flex-direction: column; }

  .stock-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 20px;
    border-bottom: 1px solid var(--border);
    transition: background var(--tr);
  }

  .stock-row:last-child { border-bottom: none; }
  .stock-row:hover { background: var(--surface-2); }

  .stock-icon {
    width: 32px; height: 32px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; flex-shrink: 0;
  }

  .stock-info { flex: 1; min-width: 0; }

  .stock-name {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-1);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .stock-cat { font-size: 11px; color: var(--text-3); margin-top: 1px; }

  .stock-right { text-align: right; flex-shrink: 0; }

  /* 
     Stock quantity text colour changes based on severity:
     - .critical = red (dangerously low)
     - .warning  = amber/orange (getting low)
  */
  .stock-qty {
    font-family: var(--mono);
    font-size: 13px;
    font-weight: 600;
  }

  .stock-qty.critical { color: var(--danger); }
  .stock-qty.warning  { color: var(--warning); }

  .stock-label { font-size: 10px; color: var(--text-3); margin-top: 1px; }

  /* 
     A thin bar showing how full the stock is.
     The width is calculated as (current qty / max qty) * 100%.
     The fill colour changes based on the stock level.
  */
  .stock-level-bar {
    width: 60px; height: 4px;
    background: var(--surface-2);
    border-radius: 2px; overflow: hidden;
    margin-top: 4px; margin-left: auto;
  }

  .stock-level-fill {
    height: 100%; border-radius: 2px;
    transition: width 0.6s ease;
  }

  .fill-critical { background: var(--danger); }
  .fill-warning  { background: var(--warning); }

  /* ── Revenue chart (full width) ──
     This panel spans the full width of the dashboard.
     The 0.4s delay in the animation means it appears after
     the stat cards have finished their entrance animation.
  */
  .db-chart-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    animation: cardSlide 0.4s 0.4s ease both;
  }

  .chart-area {
    padding: 8px 20px 20px;
    position: relative;
  }

  /* 
     The SVG chart takes full width and has a fixed height.
     overflow: visible allows bar labels to render above the SVG boundary.
  */
  .chart-svg { width: 100%; height: 120px; overflow: visible; }

  /* 
     Day labels (Mon, Tue, etc.) are spaced evenly below the chart
     using flexbox with space-between.
  */
  .chart-labels {
    display: flex;
    justify-content: space-between;
    padding: 0 4px;
    margin-top: 6px;
  }

  .chart-label {
    font-size: 11px;
    color: var(--text-3);
    font-family: var(--mono);
  }

  /* ── Empty state ──
     Shown when there is no data to display in a panel.
  */
  .db-empty {
    text-align: center;
    padding: 32px 20px;
    color: var(--text-3);
    font-size: 13px;
  }
`;

/* ─────────────────────────────────────────
   MOCK DATA
   ─────────────────────────────────────────
   In a real application, this data would come from a database
   or API. For this project, we use hardcoded arrays of objects.
   Each object represents one record (transaction, product, etc.)
   
   This data is defined outside the component so it is created
   only once when the file loads, not every time the component
   re-renders. This is more efficient.
───────────────────────────────────────── */

// DAY_LABELS — used for the weekly revenue chart x-axis
const DAY_LABELS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

// LOW_STOCK_THRESHOLD — products at or below this qty trigger an alert
const LOW_STOCK_THRESHOLD = 10;

// Max stock assumed for the level bar when original max isn't tracked
const MAX_STOCK_ASSUMED = 50;

/* ─────────────────────────────────────────
   ICONS
   ─────────────────────────────────────────
   This is a reusable SVG icon component. Instead of importing
   icon libraries, we draw icons using SVG path data (the "d" prop).
   
   SVG (Scalable Vector Graphics) uses path commands to draw shapes:
   - M = Move to a point
   - L = Draw a Line to a point
   - A = Draw an Arc
   - z = Close the path
   
   The icon is rendered as an <svg> element with a <path> inside.
   stroke="currentColor" means the icon inherits its colour from
   the parent element's CSS color property.
───────────────────────────────────────── */
const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d={d} />
  </svg>
);

// A lookup object containing the SVG path data for each icon.
// To use an icon: <Icon d={ICONS.revenue} />
const ICONS = {
  revenue:  "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  sales:    "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M9 7h6 M9 11h6 M9 15h4",
  customers:"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  alert:    "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
  trendUp:  "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
  arrowR:   "M5 12h14 M12 5l7 7-7 7",
};

/* ─────────────────────────────────────────
   ANIMATED COUNTER
   ─────────────────────────────────────────
   This component makes numbers "count up" from 0 to their final
   value when the dashboard loads. For example, the revenue card
   shows "0" and quickly counts up to "9,740".
   
   How it works:
   1. useRef stores a reference to the animation frame ID
      (so we can cancel it if the component unmounts)
   2. useEffect runs when the component mounts
   3. requestAnimationFrame asks the browser to call our tick()
      function on the next screen repaint (~60 times per second)
   4. Each tick calculates how much time has passed and updates
      the displayed number using an "ease-out" curve
   5. The ease-out curve (1 - Math.pow(1 - progress, 3)) makes
      the counting start fast and slow down at the end
   
   Props:
     value    — the target number as a string (e.g. "9,740")
     prefix   — text before the number (e.g. "GH₵ ")
     decimals — how many decimal places to show (0 or 2)
───────────────────────────────────────── */
function AnimatedNumber({ value, prefix = "", decimals = 0 }) {
  // display holds the current number shown on screen
  const [display, setDisplay] = useState(0);

  // raf (request animation frame) stores the ID of the current
  // animation frame so we can cancel it when the component unmounts
  const raf = useRef(null);

  useEffect(() => {
    // performance.now() gives a high-precision timestamp in milliseconds
    const start = performance.now();
    const duration = 900; // animation lasts 900ms (just under 1 second)
    const from = 0;       // start counting from 0

    // Remove commas and non-numeric characters to get the raw number
    // e.g. "9,740" becomes 9740
    const to = parseFloat(value.replace(/[^0-9.]/g, "")) || 0;

    // tick() is called on every animation frame (~60fps)
    const tick = (now) => {
      // progress goes from 0 (start) to 1 (end) over the duration
      const progress = Math.min((now - start) / duration, 1);

      // ease-out cubic curve: starts fast, slows down at the end
      // When progress=0: ease=0, When progress=1: ease=1
      const ease = 1 - Math.pow(1 - progress, 3);

      // Calculate the current display value based on progress
      setDisplay((from + (to - from) * ease).toFixed(decimals));

      // If animation isn't done, request another frame
      if (progress < 1) raf.current = requestAnimationFrame(tick);
    };

    // Start the animation
    raf.current = requestAnimationFrame(tick);

    // Cleanup: cancel the animation if component unmounts
    // This prevents memory leaks and errors
    return () => cancelAnimationFrame(raf.current);
  }, [value, decimals]); // Re-run if value or decimals change

  // Number().toLocaleString() adds commas: 9740 → "9,740"
  return <>{prefix}{Number(display).toLocaleString()}</>;
}

/* ─────────────────────────────────────────
   SPARKLINE SVG
   ─────────────────────────────────────────
   A sparkline is a tiny inline chart (no axes, no labels) that
   shows the general trend of data at a glance.
   
   How it works:
   1. Find the min and max values in the data array
   2. For each data point, calculate its (x, y) position:
      - x is evenly spaced across the width
      - y is scaled between min and max (inverted because SVG y-axis goes down)
   3. Join all points into a string like "0,14 10,8 20,12 ..."
   4. Render as an SVG <polyline> (a connected series of line segments)
   
   Props:
     data  — array of numbers, e.g. [420, 680, 510, 890, ...]
     color — the line colour (defaults to "currentColor")
───────────────────────────────────────── */
function Sparkline({ data, color = "currentColor" }) {
  // Math.max(...data) finds the largest value in the array
  // The spread operator (...) passes each array item as a separate argument
  const max = Math.max(...data);
  const min = Math.min(...data);
  const W = 80, H = 28; // viewBox dimensions (not pixel size)

  // map() transforms each data value into an "x,y" coordinate string
  const pts = data.map((v, i) => {
    // x position: evenly distribute points across the width
    const x = (i / (data.length - 1)) * W;

    // y position: scale the value between min and max
    // SVG y-axis is inverted (0 is top), so we subtract from H
    // The 0.8 and 0.1 add padding at the top and bottom
    const y = H - ((v - min) / (max - min || 1)) * H * 0.8 - H * 0.1;
    return `${x},${y}`;
  }).join(" "); // join all coordinate pairs with spaces

  return (
    // preserveAspectRatio="none" stretches the SVG to fill its container
    <svg className="sparkline" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      {/* polyline draws connected line segments through all the points */}
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
    </svg>
  );
}

/* ─────────────────────────────────────────
   REVENUE CHART
   ─────────────────────────────────────────
   A simple bar chart showing revenue for each day of the week.
   
   How it works:
   1. Find the maximum revenue value (used to scale all bars)
   2. For each day, calculate:
      - barH (bar height) = proportional to revenue / max revenue
      - x position = evenly spaced across the SVG width
      - y position = starts from the bottom minus bar height
   3. The day with the highest revenue gets a darker fill colour
      and a star (★) symbol above it
   
   Props:
     data — array of objects: [{ day: "Mon", revenue: 820 }, ...]
───────────────────────────────────────── */
function RevenueChart({ data }) {
  // Find the highest revenue day to scale all bars proportionally
  const max = Math.max(...data.map(d => d.revenue));
  const W = 100, H = 100;          // virtual width per bar slot, total height
  const barW = W / data.length - 2; // bar width with small gap

  return (
    <div className="chart-area">
      {/* 
         The SVG viewBox defines the virtual coordinate system.
         W * data.length makes the viewBox wide enough for all bars.
         preserveAspectRatio="none" stretches it to fill the container.
      */}
      <svg className="chart-svg" viewBox={`0 0 ${W * data.length} ${H + 10}`} preserveAspectRatio="none">
        {data.map((d, i) => {
          // Calculate bar height as a proportion of the maximum
          const barH = (d.revenue / max) * H * 0.85;
          const x = i * W + 10;      // x position with left padding
          const y = H - barH + 5;    // y position (from bottom up)
          const isMax = d.revenue === max; // is this the best day?
          return (
            <g key={d.day}>
              {/* 
                 <rect> draws a rectangle (the bar).
                 rx="4" rounds the corners.
                 The best day gets var(--text-1) fill (dark),
                 other days get var(--border) fill (light grey).
              */}
              <rect
                x={x} y={y} width={barW} height={barH}
                rx="4"
                fill={isMax ? "var(--text-1)" : "var(--border)"}
                opacity={isMax ? 0.9 : 1}
                style={{ transition: "fill 0.3s" }}
              />
              {/* Show a star above the tallest bar */}
              {isMax && (
                <text x={x + barW / 2} y={y - 6} textAnchor="middle"
                  fontSize="10" fill="var(--text-2)" fontFamily="var(--mono)">
                  ★
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Day labels below the chart */}
      <div className="chart-labels">
        {data.map(d => (
          <span key={d.day} className="chart-label">{d.day}</span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   DASHBOARD COMPONENT
   ─────────────────────────────────────────
   This is the main exported component. It assembles all the
   sections above into the complete dashboard view.
   
   Props:
     user       — the logged-in user object, e.g. { name: "Alex Mensah", role: "Admin" }
     onNavigate — function to switch pages, e.g. onNavigate("inventory")
   
   The component does not use useState because the dashboard
   is read-only — it just displays data, it doesn't modify anything.
   All the data comes from the MOCK arrays defined above.
───────────────────────────────────────── */
export default function Dashboard({ user, onNavigate, transactions = [], products = [] }) {
  const now = new Date();

  const dateStr = now.toLocaleDateString("en-GH", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 17 ? "Good afternoon" : "Good evening";
  const firstName = (user?.name || "User").split(" ")[0];

  // ── Derive all stats from live transactions ──────────────────

  const todayStr = now.toLocaleDateString("en-GH", { day:"numeric", month:"short", year:"numeric" });
  const todayTxns = transactions.filter(t => t.date === todayStr);
  const todayRevenue = todayTxns.reduce((s, t) => s + t.amount, 0);
  const totalSales = todayTxns.length;
  const uniqueCustomers = new Set(
    todayTxns.map(t => t.customer).filter(c => c !== "Walk-in")
  ).size;

  // ── Weekly revenue chart (last 7 days) ───────────────────────
  const msPerDay = 86400000;
  const weekRevMap = {};
  transactions.forEach(t => {
    for (let d = 0; d < 7; d++) {
      const day = new Date(now - d * msPerDay);
      const dStr = day.toLocaleDateString("en-GH", { day:"numeric", month:"short", year:"numeric" });
      if (t.date === dStr) {
        const key = day.getDay();
        weekRevMap[key] = (weekRevMap[key] || 0) + t.amount;
      }
    }
  });
  const WEEK_DATA = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(now - (6 - i) * msPerDay);
    return { day: DAY_LABELS[day.getDay()], revenue: weekRevMap[day.getDay()] || 0 };
  });

  // ── Top selling products ─────────────────────────────────────
  const productSales = {};
  transactions.forEach(t => {
    (t.items || []).forEach(item => {
      if (!productSales[item.id]) {
        productSales[item.id] = {
          name: item.name, category: item.category || item.cat || "",
          emoji: item.emoji || "📦", bg: item.bg || "#F5F5F5",
          units: 0, revenue: 0,
        };
      }
      productSales[item.id].units   += item.qty;
      productSales[item.id].revenue += item.price * item.qty;
    });
  });
  const sortedProducts = Object.values(productSales).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  const maxRevProduct = sortedProducts[0]?.revenue || 1;
  const TOP_PRODUCTS = sortedProducts.map(p => ({
    ...p,
    sales: `GH₵ ${p.revenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    pct:   Math.round((p.revenue / maxRevProduct) * 100),
  }));

  // ── Recent transactions (last 5) ─────────────────────────────
  const RECENT_TXNS = transactions.slice(0, 5).map(t => ({
    id:       t.id,
    customer: t.customer,
    initials: t.initials,
    time:     t.time,
    method:   t.method === "cash" ? "Cash" : "Mobile Money",
    amount:   `GH₵ ${t.amount.toFixed(2)}`,
    status:   t.status,
  }));

  // ── Low stock items from live inventory ──────────────────────
  const LOW_STOCK = products
    .filter(p => p.stock <= LOW_STOCK_THRESHOLD && p.stock >= 0)
    .sort((a, b) => a.stock - b.stock)
    .map(p => ({
      name:     p.name,
      category: p.category || p.cat || "",
      qty:      p.stock,
      max:      MAX_STOCK_ASSUMED,
      level:    p.stock <= 5 ? "critical" : "warning",
      emoji:    p.emoji || "📦",
      bg:       p.stock <= 5 ? "#FEF2F2" : "#FFFBEB",
    }));

  // ── Sparklines ────────────────────────────────────────────────
  const last10 = transactions.slice(0, 10).map(t => t.amount).reverse();
  const revSpark = last10.length >= 2 ? last10 : [0, todayRevenue || 1];
  const salesSpark = Array.from({ length: 10 }, (_, i) => Math.max(0, totalSales - (9 - i)));
  const custSpark  = Array.from({ length: 10 }, (_, i) => Math.max(0, uniqueCustomers - (9 - i)));

  // ── STATS cards ───────────────────────────────────────────────
  const STATS = [
    {
      label: "Today's Revenue",
      value: String(Math.round(todayRevenue)),
      prefix: "GH₵ ",
      decimals: 0,
      trend: totalSales > 0 ? `${totalSales} sale${totalSales !== 1 ? "s" : ""}` : "No sales yet",
      trendDir: "up",
      note: "today so far",
      icon: "revenue",
      iconClass: "icon-green",
      spark: revSpark,
    },
    {
      label: "Total Sales",
      value: String(totalSales),
      prefix: "",
      decimals: 0,
      trend: totalSales > 0 ? `+${totalSales}` : "0",
      trendDir: "up",
      note: "transactions today",
      icon: "sales",
      iconClass: "icon-blue",
      spark: salesSpark,
    },
    {
      label: "Customers Served",
      value: String(uniqueCustomers),
      prefix: "",
      decimals: 0,
      trend: uniqueCustomers > 0 ? `+${uniqueCustomers}` : "0",
      trendDir: "up",
      note: "named customers today",
      icon: "customers",
      iconClass: "icon-amber",
      spark: custSpark,
    },
    {
      label: "Low Stock Items",
      value: String(LOW_STOCK.length),
      prefix: "",
      decimals: 0,
      trend: LOW_STOCK.length > 0 ? `${LOW_STOCK.filter(i => i.level === "critical").length} critical` : "All stocked",
      trendDir: LOW_STOCK.length > 0 ? "down" : "up",
      note: "need restocking",
      icon: "alert",
      iconClass: "icon-red",
      spark: [1, 1, 2, 2, 3, 2, 3, LOW_STOCK.length, LOW_STOCK.length, LOW_STOCK.length],
    },
  ];

  // ── JSX — what gets rendered on screen ──
  return (
    <>
      {/* Inject the CSS styles into the page */}
      <style>{styles}</style>

      <div className="db-wrap">

        {/* ── Greeting section ──
            Shows "Good morning, Alex 👋" and the current date.
            The greeting changes based on time of day.
        */}
        <div className="db-greeting">
          <div className="db-greeting-left">
            <h2>{greeting}, {firstName} 👋</h2>
            <p>Here's what's happening at your store today.</p>
          </div>
          <div className="db-date-badge">{dateStr}</div>
        </div>

        {/* ── Stat cards ──
            .map() loops through the STATS array and creates
            one card for each stat. Each card shows:
            - Label (e.g. "Today's Revenue")
            - Icon with coloured background
            - Animated counter (counts up from 0)
            - Sparkline mini-chart
            - Trend indicator (up/down arrow with percentage)
            
            The key={s.label} prop helps React identify each card
            for efficient re-rendering.
        */}
        <div className="db-stats">
          {STATS.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-card-top">
                <span className="stat-card-label">{s.label}</span>
                <span className={`stat-card-icon ${s.iconClass}`}>
                  <Icon d={ICONS[s.icon]} />
                </span>
              </div>
              <div className="stat-card-value">
                {/* AnimatedNumber counts from 0 to the target value */}
                <AnimatedNumber value={s.value} prefix={s.prefix} decimals={s.decimals} />
              </div>
              {/* Sparkline shows a tiny trend line */}
              <Sparkline data={s.spark} />
              <div className="stat-card-footer">
                {/* Ternary operator: if trendDir is "up" show green ▲, else red ▼ */}
                <span className={s.trendDir === "up" ? "trend-up" : "trend-down"}>
                  {s.trendDir === "up" ? "▲" : "▼"} {s.trend}
                </span>
                <span>{s.note}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Revenue chart — full width ──
            Shows a bar chart of daily revenue for the current week.
            The header shows the total weekly revenue, calculated using
            .reduce() which sums up all revenue values in the array.
            .toLocaleString() adds comma separators: 9680 → "9,680"
        */}
        <div className="db-chart-panel">
          <div className="db-panel-header">
            <span className="db-panel-title">Weekly Revenue</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--text-3)" }}>
              {/* reduce() adds up all revenue values:
                  a = running total (starts at 0)
                  b = current item in the array
                  Result: 820+1140+960+1380+1720+2100+1560 = 8680 */}
              GH₵ {WEEK_DATA.reduce((a, b) => a + b.revenue, 0).toLocaleString()} this week
            </span>
          </div>
          <RevenueChart data={WEEK_DATA} />
        </div>

        {/* ── Lower grid: transactions + top products ──
            Two panels side by side (on desktop) or stacked (on mobile).
        */}
        <div className="db-lower">

          {/* ── Recent transactions panel ──
              Lists the 5 most recent sales transactions.
              .map() creates one row per transaction.
              
              Each row layout:
              [Avatar] [Customer name + meta info] [Amount + Status badge]
              
              Template literals (backticks) are used to build dynamic
              class names, e.g. `badge-${txn.status}` becomes
              "badge-paid" or "badge-pending" depending on the status.
          */}
          <div className="db-panel">
            <div className="db-panel-header">
              <span className="db-panel-title">Recent Transactions</span>
              <button className="db-panel-action">View all →</button>
            </div>
            <div className="txn-list">
              {RECENT_TXNS.length === 0 ? (
                <div className="db-empty">No transactions yet today. Complete a sale on the POS screen.</div>
              ) : RECENT_TXNS.map(txn => (
                <div className="txn-row" key={txn.id}>
                  {/* Avatar circle showing customer initials */}
                  <div className="txn-avatar">{txn.initials}</div>
                  <div className="txn-info">
                    <div className="txn-name">{txn.customer}</div>
                    {/* Meta info with dot separators between items */}
                    <div className="txn-meta">
                      <span>{txn.id}</span>
                      <span className="txn-dot" />
                      <span>{txn.method}</span>
                      <span className="txn-dot" />
                      <span>{txn.time}</span>
                    </div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
                    <span className="txn-amount">{txn.amount}</span>
                    <span className={`txn-badge badge-${txn.status}`}>{txn.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Top selling products panel ──
              Lists the 5 best-selling products ranked by revenue.
              
              Each row layout:
              [Rank #] [Emoji icon] [Product name + category] [Sales + units + bar]
              
              The second argument (i) in .map((p, i) => ...) is the
              index (0, 1, 2, 3, 4). We add 1 to display it as rank
              (1, 2, 3, 4, 5).
          */}
          <div className="db-panel">
            <div className="db-panel-header">
              <span className="db-panel-title">Top Selling Products</span>
              <button className="db-panel-action">View all →</button>
            </div>
            <div className="product-list">
              {TOP_PRODUCTS.length === 0 ? (
                <div className="db-empty">Top products will appear here after your first sale.</div>
              ) : TOP_PRODUCTS.map((p, i) => (
                <div className="product-row" key={p.name}>
                  {/* Rank number: i starts at 0, so i+1 gives 1,2,3... */}
                  <span className="product-rank">{i + 1}</span>
                  {/* Emoji with coloured background */}
                  <div className="product-color" style={{ background: p.bg }}>{p.emoji}</div>
                  <div className="product-info">
                    <div className="product-name">{p.name}</div>
                    <div className="product-category">{p.category}</div>
                  </div>
                  <div className="product-right">
                    <div className="product-sales">{p.sales}</div>
                    <div className="product-units">{p.units} units</div>
                    <div className="product-bar-wrap">
                      <div className="product-bar" style={{ width: `${p.pct}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Low stock alerts panel ──
            Shows items that are running low and need restocking.
            This panel spans the full width below the two-column grid.
            
            The header includes a red count badge showing how many
            items are low. LOW_STOCK.length gives the array length (4).
            
            The "Go to Inventory →" button calls onNavigate("inventory")
            which switches the app to the inventory management page.
            The && operator is a safety check — it only calls onNavigate
            if the function was actually passed as a prop.
        */}
        <div className="db-panel">
          <div className="db-panel-header">
            <span className="db-panel-title">
              ⚠️ Low Stock Alerts
              {/* Inline red badge showing the count of low stock items */}
              <span style={{
                marginLeft: 8, fontSize: 11, fontWeight: 500,
                padding: "2px 8px", borderRadius: 20,
                background: "rgba(192,57,43,0.1)", color: "var(--danger)"
              }}>
                {LOW_STOCK.length} item{LOW_STOCK.length !== 1 ? "s" : ""}
              </span>
            </span>
            <button className="db-panel-action" onClick={() => onNavigate && onNavigate("inventory")}>Go to Inventory →</button>
          </div>
          <div className="stock-list">
            {LOW_STOCK.length === 0 ? (
              <div className="db-empty">✅ All products are well stocked.</div>
            ) : LOW_STOCK.map(item => (
              <div className="stock-row" key={item.name}>
                <div className="stock-icon" style={{ background: item.bg }}>{item.emoji}</div>
                <div className="stock-info">
                  <div className="stock-name">{item.name}</div>
                  <div className="stock-cat">{item.category}</div>
                </div>
                <div className="stock-right">
                  <div className={`stock-qty ${item.level}`}>{item.qty} left</div>
                  <div className="stock-label">{item.level === "critical" ? "Critical" : "Low"}</div>
                  <div className="stock-level-bar">
                    <div
                      className={`stock-level-fill fill-${item.level}`}
                      style={{ width: `${(item.qty / item.max) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}