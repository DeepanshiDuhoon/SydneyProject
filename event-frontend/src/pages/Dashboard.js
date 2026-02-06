import { useState } from "react";
import Sidebar from "../components/Sidebar";

import Events from "./dashboard/Events";
import Marketplace from "./dashboard/Marketplace";
import Leads from "./dashboard/Leads";
import Settings from "./dashboard/Settings";
import ProductDetail from "./ProductDetail";

export default function Dashboard() {
  const [active, setActive] = useState("events");
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div style={layout}>
      {/* SIDEBAR */}
      <Sidebar active={active} setActive={setActive} />

      {/* MAIN CONTENT */}
      <div style={content}>
        {/* EVENTS */}
        {active === "events" && <Events />}

        {/* LEADS */}
        {active === "leads" && <Leads />}

        {/* SETTINGS */}
        {active === "settings" && <Settings />}

        {/* MARKETPLACE LIST */}
        {active === "marketplace" && !selectedProduct && (
          <Marketplace onSelect={setSelectedProduct} />
        )}

        {/* PRODUCT DETAIL */}
        {active === "marketplace" && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        )}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const layout = {
  display: "flex",
  minHeight: "100vh",
  background: "#f8fafc"
};

const content = {
  marginLeft: 220,      // 🔥 sidebar width
  paddingTop: 80,       // 🔥 navbar height (50px) + spacing
  paddingLeft: 24,
  paddingRight: 24,
  paddingBottom: 24,
  flex: 1,
  boxSizing: "border-box"
};