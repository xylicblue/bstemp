// src/context/MarketContext.js
import React, { createContext, useState, useContext } from "react";

// This is the mock data for the detailed view of a market
const MOCK_MARKET_DETAILS = {
  "BTC-PERP": {
    name: "BTC-PERP",
    type: "Perpetual",
    oraclePrice: 68123.45,
    markPrice: 68125.6,
    fundingRate: 0.0012,
    change24h: 2.34,
    volume24h: 123456789,
    openInterest: 543210987,
  },
  "ETH-PERP": {
    name: "ETH-PERP",
    type: "Perpetual",
    oraclePrice: 3456.78,
    markPrice: 3455.9,
    fundingRate: -0.0008,
    change24h: -1.12,
    volume24h: 98765432,
    openInterest: 43210987,
  },
  "BTC-28JUN24": {
    name: "BTC-28JUN24",
    type: "Future",
    oraclePrice: 69500.0,
    expiry: 1719532800,
    change24h: 3.11,
    volume24h: 54321098,
    openInterest: 12345678,
    bids: [
      [69499, 1.5],
      [69498, 2.0],
    ],
    asks: [
      [69501, 1.2],
      [69502, 0.8],
    ],
  },
};

// 1. Create the context
const MarketContext = createContext();

// 2. Create the Provider component
export const MarketProvider = ({ children }) => {
  // State to hold the currently selected market's detailed data
  const [selectedMarket, setSelectedMarket] = useState(
    MOCK_MARKET_DETAILS["BTC-PERP"]
  ); // Default to BTC-PERP

  // Function to change the market
  const selectMarket = (marketName) => {
    const newMarket =
      MOCK_MARKET_DETAILS[marketName] || MOCK_MARKET_DETAILS["BTC-PERP"];
    console.log("Market selected:", newMarket);
    setSelectedMarket(newMarket);
  };

  return (
    <MarketContext.Provider value={{ selectedMarket, selectMarket }}>
      {children}
    </MarketContext.Provider>
  );
};

// 3. Create a custom hook for easy access to the context
export const useMarket = () => {
  return useContext(MarketContext);
};
