// src/components/TradingPanel.js
import React, { useState } from "react";
import "./tradingpanel.css";
import { getMarketDetails } from "./marketData";

const mockUserAccount = {
  availableMargin: "18,450.00 USDC",
};

export const TradingPanel = ({ selectedMarket }) => {
  const [side, setSide] = useState("Buy");
  const [size, setSize] = useState("");

  if (!selectedMarket) {
    return (
      <div className="trading-panel-placeholder">
        <h3>Select a Market</h3>
        <p>Choose a market from the list to begin trading.</p>
      </div>
    );
  }

  const marketName =
    typeof selectedMarket === "string" ? selectedMarket : selectedMarket.name;
  const market = getMarketDetails(marketName);

  if (!market) {
    return (
      <div className="trading-panel-placeholder">
        <h3>Market Not Found</h3>
        <p>Could not load data for {marketName}.</p>
      </div>
    );
  }

  const isPerpetual = market.type === "Perpetual";
  const changeIsPositive = market.change24hValue >= 0;

  // --- DYNAMIC LABELS ---
  const buyLabel = isPerpetual ? "Buy" : "Buy";
  const sellLabel = isPerpetual ? "Sell" : "Sell";

  const handleSizeButtonClick = (percentage) => {
    const simulatedTotal = 2.5;
    setSize((simulatedTotal * (percentage / 100)).toFixed(4));
  };

  return (
    <div className="trading-panel-container">
      {/* --- MARKET HEADER --- */}
      <div className="tp-section market-header">
        <span className="market-name">{market.name}</span>
      </div>

      {/* --- NEW & IMPROVED MARKET STATS SECTION --- */}
      <div className="market-stats">
        <div className="stat-item">
          <span className="label">Mark Price</span>
          <span className="value price-mark">${market.price}</span>
        </div>
        {isPerpetual && (
          <div className="stat-item">
            <span className="label">vAMM Price</span>
            <span className="value">${market.vammPrice}</span>
          </div>
        )}
        <div className="stat-item">
          <span className="label">24h Change</span>
          <span
            className={`value ${changeIsPositive ? "text-green" : "text-red"}`}
          >
            {market.change24h}
          </span>
        </div>
        <div className="stat-item">
          <span className="label">24h Volume</span>
          <span className="value">{market.volume24h}</span>
        </div>
        {isPerpetual ? (
          <div className="stat-item">
            <span className="label">Funding Rate</span>
            <span className="value">{market.fundingRate}</span>
          </div>
        ) : (
          <div className="stat-item">
            <span className="label">Expires</span>
            <span className="value">
              {new Date(market.expiryDate).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>

      {/* --- ORDER ENTRY FORM --- */}
      <div className="tp-section order-entry">
        <div className="tp-tabs">
          <button
            className={`tp-tab-btn ${side === "Buy" ? "active-buy" : ""}`}
            onClick={() => setSide("Buy")}
          >
            {buyLabel}
          </button>
          <button
            className={`tp-tab-btn ${side === "Sell" ? "active-sell" : ""}`}
            onClick={() => setSide("Sell")}
          >
            {sellLabel}
          </button>
        </div>

        <div className="tp-form-group">
          <label>Price ({market.quoteAsset})</label>
          <div className="input-wrapper">
            <input type="text" className="tp-input" placeholder="0.00" />
          </div>
        </div>

        <div className="tp-form-group">
          <label>Size</label>
          <div className="input-wrapper">
            <input
              type="text"
              className="tp-input"
              placeholder="0.00"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            />
            <span className="input-asset-label">{market.baseAsset}</span>
          </div>
        </div>

        <div className="size-slider">
          {[25, 50, 75, 100].map((p) => (
            <button key={p} onClick={() => handleSizeButtonClick(p)}>
              {p}%
            </button>
          ))}
        </div>

        <div className="order-summary-item">
          <span>Available Margin</span>
          <span>{mockUserAccount.availableMargin}</span>
        </div>

        <button
          className={`place-order-btn ${
            side === "Buy" ? "btn-buy" : "btn-sell"
          }`}
        >
          {side === "Buy" ? buyLabel : sellLabel}
        </button>
      </div>
    </div>
  );
};
