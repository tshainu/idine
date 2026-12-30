import { Route, Switch } from "wouter";
import { useEffect, useState } from "react";
import { getUser, clearUser } from "./lib/store";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";
import Login from "./pages/login";
import POS from "./pages/pos";
import KDS from "./pages/kds";
import Admin from "./pages/admin";
import Home from "./pages/home";
import Sales from "./pages/sales";
import Purchase from "./pages/purchase";
import PurchasesList from "./pages/purchases/index";
import PurchaseItems from "./pages/purchases/items";
import PurchaseSuppliers from "./pages/purchases/suppliers";
import Products from "./pages/products";
import ComboPromo from "./pages/combo-promo";
import Expenses from "./pages/expenses";
import Reports from "./pages/reports";
import SalesReport from "./pages/reports/sales";
import MenuReport from "./pages/reports/menu";
import InventoryReport from "./pages/reports/inventory";
import PLReport from "./pages/reports/pl";
import StaffReport from "./pages/reports/staff";
import CustomerAnalytics from "./pages/reports/customers";
import Kitchen from "./pages/kitchen";
import Settings from "./pages/settings";
import Users from "./pages/users";
import Customers from "./pages/customers";
import Tables from "./pages/tables";
import Categories from "./pages/categories";
import Ingredients from "./pages/ingredients";
import Modifiers from "./pages/modifiers";
import Promotions from "./pages/promotions";
import CustomerDisplay from "./pages/customer-display";
import InvoicePrint from "./pages/invoice-print";
import Menu from "./pages/menu";
import Idsa from "./pages/idsa";

function BlockGuard({ children }: any) {
  const [blocked, setBlocked] = useState<any>(null);
  useEffect(() => {
    let alive = true;
    const check = async () => {
      if (window.location.pathname.startsWith("/idsa")) return;
      const u = getUser(); if (!u?.userId) return;
      try {
        const r = await fetch(`/api/auth/block-status?userId=${encodeURIComponent(u.userId)}`);
        const d = await r.json();
        if (alive && d?.blocked) { clearUser(); setBlocked(d); }
      } catch {}
    };
    check(); const t = setInterval(check, 60000);
    return () => { alive = false; clearInterval(t); };
  }, []);
  if (!blocked) return children;
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "var(--color-bg)", fontFamily: "Poppins, sans-serif" }}>
      <div style={{ maxWidth: 420, textAlign: "center", background: "var(--color-surface)", border: "1px solid var(--color-danger)", borderRadius: 20, padding: 32 }}>
        <div style={{ fontSize: 40 }}>⛔</div>
        <h1 style={{ color: "var(--color-danger)", fontSize: 22 }}>Login Blocked</h1>
        <p style={{ color: "var(--color-text)", lineHeight: 1.6 }}>{blocked.reasonLabel}{blocked.note ? ` — ${blocked.note}` : ""}</p>
        <p style={{ color: "var(--color-text-muted)" }}>Please contact AxisXNOR</p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <a href="tel:+94761619596" style={{ color: "#1a1200", background: "var(--color-gold)", padding: "10px 16px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>Call 0761619596</a>
          <a href="https://wa.me/94761619596" target="_blank" rel="noreferrer" style={{ color: "#fff", background: "#22c55e", padding: "10px 16px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>WhatsApp</a>
        </div>
        <button onClick={() => { setBlocked(null); window.location.href = "/"; }} style={{ marginTop: 16, background: "transparent", border: "1px solid var(--color-border)", color: "var(--color-text-muted)", padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}>Back to Login</button>
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider>
      <BlockGuard>
      <Switch>
        <Route path="/" component={Login} />
        <Route path="/pos" component={POS} />
        <Route path="/kds" component={KDS} />
        <Route path="/admin" component={Admin} />
        <Route path="/home" component={Home} />
        <Route path="/sales" component={Sales} />
        <Route path="/purchase" component={Purchase} />
        <Route path="/purchases" component={PurchasesList} />
        <Route path="/purchases/items" component={PurchaseItems} />
        <Route path="/purchases/suppliers" component={PurchaseSuppliers} />
        <Route path="/products" component={Products} />
        <Route path="/combo-promo" component={ComboPromo} />
        <Route path="/expenses" component={Expenses} />
        <Route path="/reports" component={SalesReport} />
        <Route path="/reports/sales" component={SalesReport} />
        <Route path="/reports/menu" component={MenuReport} />
        <Route path="/reports/inventory" component={InventoryReport} />
        <Route path="/reports/pl" component={PLReport} />
        <Route path="/reports/staff" component={StaffReport} />
        <Route path="/reports/customers" component={CustomerAnalytics} />
        <Route path="/kitchen" component={Kitchen} />
        <Route path="/settings" component={Settings} />
        <Route path="/users" component={Users} />
        <Route path="/customers" component={Customers} />
        <Route path="/tables" component={Tables} />
        <Route path="/categories" component={Categories} />
        <Route path="/ingredients" component={Ingredients} />
        <Route path="/modifiers" component={Modifiers} />
        <Route path="/promotions" component={Promotions} />
        <Route path="/customer-display" component={CustomerDisplay} />
        <Route path="/invoice/:id" component={InvoicePrint} />
        <Route path="/menu" component={Menu} />
        <Route path="/idsa" component={Idsa} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      </BlockGuard>
    </Provider>
  );
}

export default App;
