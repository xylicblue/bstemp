// src/components/TradingDashboard.js
import React from "react";
import { Markets } from "./market";
import PriceIndexChart from "./chart";
import { TradingPanel } from "./tradingpanel"; // Import the new TradingPanel
import { useMarket } from "./marketcontext"; // Ensure you have access to the selected market

// Import the existing CSS file
import "./trading.css";

export const TradingDashboard = () => {
  const { selectedMarket } = useMarket(); // Get the currently selected market from context

  return (
    <div className="trading-dashboard">
      <div className="dashboard-markets">
        <div className="panel">
          <Markets />
        </div>
      </div>
      <div className="dashboard-main">
        <div className="dashboard-main-grid">
          <div className="dashboard-chart">
            <div className="panel" style={{ padding: "0.25rem" }}>
              <PriceIndexChart />
            </div>
          </div>
          <div className="dashboard-trade-panel">
            {/* --- REPLACE THE PLACEHOLDER WITH THE NEW COMPONENT --- */}
            {/* The panel class adds the outer container styling */}
            <div
              className="panel"
              style={{ padding: "0", backgroundColor: "#131722" }}
            >
              <TradingPanel selectedMarket={selectedMarket} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
