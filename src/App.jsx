// ─────────────────────────────────────────────────────────────
// App.jsx — Root Component / Application Controller
//
// This file is the "single source of truth" for all shared data.
// Instead of each page keeping its own static data, all important
// data lives here and is passed down to the pages that need it.
//
// DATA FLOW:
//   POS Screen completes a sale → calls onSaleComplete()
//       │
//       ├──► transactions  → Sales Reports + Receipts pages
//       ├──► products      → stock deducted (Inventory + POS)
//       └──► customers     → record created or updated
//
// Dashboard reads transactions[] to compute live stats.
// ─────────────────────────────────────────────────────────────

import { useState } from "react";
import POSLogin  from "./pages/authpage/POSlogin";
import POSSignUp from "./pages/authpage/POSSignUp";
import Layout    from "./pages/Layout";

// ── Starting product catalogue ────────────────────────────────
// Stock levels here will decrease as sales are made on the POS.
const INITIAL_PRODUCTS = [
  { id:1,  name:"Milo 400g",         category:"Beverages", price:18.50, stock:24, barcode:"8001234001", emoji:"🥤", bg:"#EFF6FF", supplier:"Nestle GH",     description:"Chocolate malt drink" },
  { id:2,  name:"Nescafé 200g",      category:"Beverages", price:22.00, stock:3,  barcode:"8001234002", emoji:"☕", bg:"#FFF7ED", supplier:"Nestle GH",     description:"Instant coffee" },
  { id:3,  name:"Cowbell Milk",      category:"Dairy",     price:4.50,  stock:40, barcode:"8001234003", emoji:"🥛", bg:"#F0FDF4", supplier:"Promasidor",    description:"Powdered milk sachet" },
  { id:4,  name:"Peak Milk 170g",    category:"Dairy",     price:6.00,  stock:15, barcode:"8001234004", emoji:"🥛", bg:"#FDF4FF", supplier:"FrieslandCamp", description:"Evaporated milk" },
  { id:5,  name:"Blue Band 500g",    category:"Dairy",     price:14.00, stock:11, barcode:"8001234005", emoji:"🧈", bg:"#FFFBEB", supplier:"Unilever GH",   description:"Margarine spread" },
  { id:6,  name:"Indomie Chicken",   category:"Noodles",   price:3.50,  stock:60, barcode:"8001234006", emoji:"🍜", bg:"#FFF7ED", supplier:"De United",     description:"Instant noodles" },
  { id:7,  name:"Sunlight Soap",     category:"Household", price:5.00,  stock:30, barcode:"8001234007", emoji:"🧼", bg:"#F0FDF4", supplier:"Unilever GH",   description:"Dishwashing liquid" },
  { id:8,  name:"Omo Detergent 1kg", category:"Household", price:28.00, stock:6,  barcode:"8001234008", emoji:"🧺", bg:"#FEF2F2", supplier:"Unilever GH",   description:"Washing powder" },
  { id:9,  name:"Golden Pen Bread",  category:"Bakery",    price:8.00,  stock:20, barcode:"8001234009", emoji:"🍞", bg:"#FFFBEB", supplier:"Golden Pen",    description:"Sliced white bread" },
  { id:10, name:"Rice 1kg",          category:"Grains",    price:12.00, stock:50, barcode:"8001234010", emoji:"🍚", bg:"#F9FAFB", supplier:"Local Market",  description:"Long grain white rice" },
  { id:11, name:"Palm Oil 1L",       category:"Cooking",   price:22.00, stock:18, barcode:"8001234011", emoji:"🫙", bg:"#FFF7ED", supplier:"Local Market",  description:"Pure palm oil" },
  { id:12, name:"Sugar 1kg",         category:"Baking",    price:8.50,  stock:35, barcode:"8001234012", emoji:"🍬", bg:"#FDF4FF", supplier:"Akosombo Ind.", description:"Refined white sugar" },
];

// Colours cycled through for customer avatars
const AVATAR_COLORS = [
  "#1A6B4A","#1D4ED8","#7C3AED","#BE185D",
  "#B45309","#0F766E","#C2410C","#1E40AF",
];

export default function App() {

  // ── Screen router ─────────────────────────────────────────
  const [screen, setScreen] = useState("login");
  const [user,   setUser]   = useState(null);

  // ── Shared data ───────────────────────────────────────────
  // These three arrays are the live data for the whole app.
  // They start empty (or with initial products) and grow as
  // the user works through the day.

  const [products,     setProducts]     = useState(INITIAL_PRODUCTS);
  const [transactions, setTransactions] = useState([]);  // grows with each sale
  const [customers,    setCustomers]    = useState([]);  // grows with named sales

  // ── Auth ──────────────────────────────────────────────────
  const handleLogin  = (u) => { setUser(u); setScreen("app"); };
  const handleSignUp = ()  => setScreen("login");
  const handleLogout = ()  => { setUser(null); setScreen("login"); };

  // ── onSaleComplete ────────────────────────────────────────
  // Called by POSScreen when the cashier confirms payment.
  // This ONE function updates all three shared data arrays.
  const onSaleComplete = (saleData) => {
    const now  = new Date();
    const time = now.toLocaleTimeString("en-GH", { hour:"2-digit", minute:"2-digit" });
    const date = now.toLocaleDateString("en-GH",  { day:"numeric", month:"short", year:"numeric" });

    // 1. Add transaction record (used by Sales Reports & Receipts)
    const txn = {
      id:        saleData.txnId,
      customer:  saleData.customer || "Walk-in",
      initials:  saleData.customer
                   ? saleData.customer.split(" ").map(w => w[0]).join("").toUpperCase().slice(0,2)
                   : "WI",
      color:     AVATAR_COLORS[transactions.length % AVATAR_COLORS.length],
      cashier:   saleData.cashier || user?.name || "Cashier",
      method:    saleData.method,
      status:    "paid",
      amount:    saleData.total,
      subtotal:  saleData.subtotal,
      tax:       saleData.tax,
      discount:  saleData.discount || 0,
      items:     saleData.cart,       // full item list for receipt preview
      itemCount: saleData.cart.length,
      date,
      time,
      cashGiven: saleData.cashGiven  || null,
      change:    saleData.change     || 0,
      momoPhone: saleData.momoPhone  || null,
      network:   saleData.network    || null,
    };
    // Newest transaction first
    setTransactions(prev => [txn, ...prev]);

    // 2. Deduct stock for every item sold
    // For each product, find whether it was in this sale
    // and subtract the quantity sold from its stock level.
    setProducts(prev => prev.map(p => {
      const sold = saleData.cart.find(i => i.id === p.id);
      if (!sold) return p;
      return { ...p, stock: Math.max(0, p.stock - sold.qty) };
    }));

    // 3. Create or update customer record
    // Only for named customers — skip "Walk-in"
    const custName = saleData.customer?.trim();
    if (custName && custName !== "Walk-in") {
      const purchase = {
        txn:    saleData.txnId,
        date,
        amount: saleData.total,
        method: saleData.method,
      };

      setCustomers(prev => {
        const idx = prev.findIndex(
          c => c.name.toLowerCase() === custName.toLowerCase()
        );

        if (idx !== -1) {
          // Existing customer — update totals
          return prev.map((c, i) => {
            if (i !== idx) return c;
            const newPoints = c.points + Math.floor(saleData.total / 10);
            return {
              ...c,
              totalSpent: c.totalSpent + saleData.total,
              visits:     c.visits + 1,
              points:     newPoints,
              tier:       newPoints >= 1000 ? "gold"
                        : newPoints >= 500  ? "silver"
                        : newPoints >= 200  ? "bronze" : "standard",
              lastVisit:  "Today",
              history:    [purchase, ...(c.history || [])],
            };
          });
        } else {
          // New customer — create record
          const points   = Math.floor(saleData.total / 10);
          const initials = custName.split(" ").map(w => w[0]).join("").toUpperCase().slice(0,2);
          return [...prev, {
            id:         `CST-${String(prev.length + 1).padStart(3,"0")}`,
            firstName:  custName.split(" ")[0],
            lastName:   custName.split(" ").slice(1).join(" "),
            name:       custName,
            initials,
            color:      AVATAR_COLORS[prev.length % AVATAR_COLORS.length],
            phone:"", email:"", address:"",
            joinDate:   date,
            points,
            tier:       points >= 1000 ? "gold" : points >= 500 ? "silver" : points >= 200 ? "bronze" : "standard",
            totalSpent: saleData.total,
            visits:     1,
            lastVisit:  "Today",
            history:    [purchase],
          }];
        }
      });
    }
  };

  // ── Render ────────────────────────────────────────────────
  if (screen === "signup") {
    return <POSSignUp onGoToLogin={() => setScreen("login")} onSignUp={handleSignUp} />;
  }

  if (screen === "login") {
    return <POSLogin onLogin={handleLogin} onGoToSignUp={() => setScreen("signup")} />;
  }

  return (
    <Layout
      user={user}
      onLogout={handleLogout}
      products={products}
      transactions={transactions}
      customers={customers}
      setProducts={setProducts}
      setCustomers={setCustomers}
      onSaleComplete={onSaleComplete}
    />
  );
}