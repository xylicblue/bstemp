// src/TradingPage.js

import React from "react";
import { TradingDashboard } from "./tradingdash";
import { MarketProvider } from "./marketcontext";

const TradingPage = () => {
  return (
    <main className="trading-page-main">
      <MarketProvider>
        <TradingDashboard />
      </MarketProvider>
    </main>
  );
};

export default TradingPage;
