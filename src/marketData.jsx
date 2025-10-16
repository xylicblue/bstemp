import { useState, useEffect } from "react";

// This object contains the detailed data for each market.
// The keys ("BTC-PERP", "ETH-PERP", etc.) match the 'name' from the markets array.
const marketsDetailedData = {
  "BTC-PERP": {
    name: "BTC-PERP",
    type: "Perpetual",
    baseAsset: "BTC",
    quoteAsset: "USDC",
    status: "Active",
    price: "68,125.60", // This is the Mark Price
    vammPrice: "68,128.90", // Add this vAMM Price field
    change24h: "+2.34%",
    change24hValue: 2.34,
    volume24h: "12,345 BTC",
    openInterest: "5,678 BTC",
    fundingRate: "+0.0012%",
  },
  "ETH-PERP": {
    name: "ETH-PERP",
    type: "Perpetual",
    baseAsset: "ETH",
    quoteAsset: "USDC",
    status: "Active",
    price: "3,455.90",
    vammPrice: "3,456.20", // Add this vAMM Price field
    change24h: "-1.12%",
    change24hValue: -1.12,
    volume24h: "89,123 ETH",
    openInterest: "25,432 ETH",
    fundingRate: "+0.0009%",
  },
  "SOL-PERP": {
    name: "SOL-PERP",
    type: "Perpetual",
    baseAsset: "SOL",
    quoteAsset: "USDC",
    status: "Active",
    price: "168.01",
    vammPrice: "168.05", // Add this vAMM Price field
    change24h: "+5.76%",
    change24hValue: 5.76,
    volume24h: "1,2M SOL",
    openInterest: "543k SOL",
    fundingRate: "+0.0015%",
  },
  "BTC-28JUN24": {
    name: "BTC-28JUN24",
    type: "Future",
    baseAsset: "BTC",
    quoteAsset: "USDC",
    status: "Active",
    price: "69,500.00",
    change24h: "+3.11%",
    change24hValue: 3.11,
    volume24h: "4,567 BTC",
    openInterest: "1,234 BTC",
    expiryDate: "2024-06-28T16:00:00Z",
  },
  "ETH-28JUN24": {
    name: "ETH-28JUN24",
    type: "Future",
    baseAsset: "ETH",
    quoteAsset: "USDC",
    status: "Closing Only",
    price: "3,600.50",
    change24h: "+0.59%",
    change24hValue: 0.59,
    volume24h: "15,678 ETH",
    openInterest: "3,456 ETH",
    expiryDate: "2024-06-28T16:00:00Z",
  },
};

// This is the data for the left-side Markets list
const initialMarkets = [
  { name: "BTC-PERP", type: "Perpetual", markPrice: 68125.6, change24h: 2.34 },
  { name: "ETH-PERP", type: "Perpetual", markPrice: 3455.9, change24h: -1.12 },
  { name: "SOL-PERP", type: "Perpetual", markPrice: 168.01, change24h: 5.76 },
  { name: "BTC-28JUN24", type: "Future", markPrice: 69500.0, change24h: 3.11 },
  { name: "ETH-28JUN24", type: "Future", markPrice: 3600.5, change24h: 0.59 },
];

// Your existing hook to get the markets list
export const useMarketsData = () => {
  const [data, setData] = useState({
    markets: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setData({ markets: initialMarkets, isLoading: false, error: null });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return data;
};

// New function to get the detailed data for a selected market
export const getMarketDetails = (marketName) => {
  return marketsDetailedData[marketName];
};
