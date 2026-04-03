/**
 * Merlin Widget — Car Wash Calculator Component
 *
 * Standalone car wash savings calculator for embedding on partner sites.
 * Minimal UI, fast loading, calls Merlin TrueQuote™ API.
 *
 * Usage:
 *   import { CarWashCalculator } from '@merlin-energy/widget';
 *   <CarWashCalculator theme="light" primaryColor="#3ecf8e" />
 */

import React, { useState } from "react";

// ============================================================================
// Types
// ============================================================================

interface CarWashCalculatorProps {
  theme?: "light" | "dark";
  primaryColor?: string;
  logo?: string;
  hideAttribution?: boolean;
  onQuoteGenerated?: (quote: QuoteResult) => void;
  onError?: (error: { message: string }) => void;
}

interface QuoteResult {
  bessKWh: number;
  solarKW: number;
  annualSavings: number;
  paybackYears: number;
  totalCost: number;
  afterITC: number;
  npv25Year: number;
}

const WASH_TYPES = [
  { id: "express", label: "Express Tunnel", kw: 350 },
  { id: "fullservice", label: "Full Service", kw: 200 },
  { id: "selfserve", label: "Self-Serve Bay", kw: 80 },
  { id: "touchfree", label: "Touch-Free Auto", kw: 120 },
];

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY"
];

// ============================================================================
// Car Wash Calculator Component
// ============================================================================

export function CarWashCalculator({
  theme = "light",
  primaryColor = "#3ecf8e",
  logo,
  hideAttribution = false,
  onQuoteGenerated,
  onError,
}: CarWashCalculatorProps) {
  const [carsPerDay, setCarsPerDay] = useState<number>(200);
  const [washType, setWashType] = useState<string>("express");
  const [state, setState] = useState<string>("CA");
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState<QuoteResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isDark = theme === "dark";
  const bgColor = isDark ? "#0a0f1e" : "#ffffff";
  const textColor = isDark ? "#e2e8f0" : "#1e293b";
  const borderColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";
  const cardBg = isDark ? "#1e293b" : "#f8fafc";

  const calculateSavings = async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://merlinenergy.net/api/widget/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry: "carwash",
          location: { state },
          facility: { carsPerDay, washType },
          options: { includeSolar: true },
        }),
      });

      const data = await response.json();
      if (!data.success) throw new Error(data.error?.message || "Quote generation failed");

      const quoteData: QuoteResult = {
        bessKWh: data.quote.bessKWh,
        solarKW: data.quote.solarKW || 0,
        annualSavings: data.quote.savings.annual,
        paybackYears: data.quote.financials.paybackYears,
        totalCost: data.quote.costs.total,
        afterITC: data.quote.costs.afterITC,
        npv25Year: data.quote.financials.npv25Year,
      };

      setQuote(quoteData);
      if (onQuoteGenerated) onQuoteGenerated(quoteData);
      window.parent.postMessage({ type: "quote_generated", data: quoteData }, "*");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      if (onError) onError({ message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: bgColor, color: textColor, padding: "24px", borderRadius: "12px", maxWidth: "480px", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        {logo && <img src={logo} alt="Logo" style={{ height: "32px", marginBottom: "12px" }} />}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
          <span style={{ fontSize: "20px" }}>🚗</span>
          <h2 style={{ fontSize: "20px", fontWeight: "700", margin: 0 }}>Car Wash Savings Calculator</h2>
        </div>
        <p style={{ fontSize: "13px", color: isDark ? "#94a3b8" : "#64748b", margin: 0 }}>
          See how much your wash could save with BESS + solar
        </p>
      </div>

      {!quote ? (
        <div>
          {/* Cars per day */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "4px", fontSize: "14px" }}>
              Cars Per Day: <span style={{ color: primaryColor }}>{carsPerDay}</span>
            </label>
            <input
              type="range"
              min={50} max={600} step={10}
              value={carsPerDay}
              onChange={(e) => setCarsPerDay(Number(e.target.value))}
              style={{ width: "100%", accentColor: primaryColor }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: isDark ? "#64748b" : "#94a3b8" }}>
              <span>50</span><span>200</span><span>400</span><span>600</span>
            </div>
          </div>

          {/* Wash type */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", fontSize: "14px" }}>Wash Type</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {WASH_TYPES.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWashType(w.id)}
                  style={{
                    padding: "10px 12px",
                    fontSize: "13px",
                    fontWeight: "600",
                    border: `2px solid ${washType === w.id ? primaryColor : borderColor}`,
                    borderRadius: "8px",
                    backgroundColor: washType === w.id ? `${primaryColor}15` : cardBg,
                    color: washType === w.id ? primaryColor : textColor,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    textAlign: "left",
                  }}
                >
                  {w.label}
                  <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "2px" }}>{w.kw} kW peak</div>
                </button>
              ))}
            </div>
          </div>

          {/* State */}
          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", fontSize: "14px" }}>State</label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: `2px solid ${borderColor}`, borderRadius: "8px", backgroundColor: cardBg, color: textColor }}
            >
              {US_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Calculate */}
          <button
            onClick={calculateSavings}
            disabled={loading}
            style={{
              width: "100%", padding: "14px", fontSize: "16px", fontWeight: "700",
              color: "#fff", backgroundColor: primaryColor,
              border: "none", borderRadius: "8px",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              transition: "all 0.2s ease",
            }}
          >
            {loading ? "Calculating..." : "Calculate My Savings ⚡"}
          </button>

          {error && (
            <div style={{ marginTop: "12px", padding: "10px", backgroundColor: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", color: "#991b1b", fontSize: "13px" }}>
              {error}
            </div>
          )}
        </div>
      ) : (
        <div>
          {/* Results */}
          <div style={{ backgroundColor: `${primaryColor}10`, border: `2px solid ${primaryColor}`, borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
            <div style={{ textAlign: "center", marginBottom: "16px" }}>
              <div style={{ fontSize: "13px", color: isDark ? "#94a3b8" : "#64748b" }}>
                Your {carsPerDay}/day car wash could save:
              </div>
              <div style={{ fontSize: "34px", fontWeight: "800", color: primaryColor }}>
                ${quote.annualSavings.toLocaleString()}/year
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
              <div style={{ textAlign: "center", padding: "10px", backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)", borderRadius: "8px" }}>
                <div style={{ fontSize: "11px", color: isDark ? "#94a3b8" : "#64748b" }}>Payback Period</div>
                <div style={{ fontSize: "18px", fontWeight: "700" }}>{quote.paybackYears.toFixed(1)} yrs</div>
              </div>
              <div style={{ textAlign: "center", padding: "10px", backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)", borderRadius: "8px" }}>
                <div style={{ fontSize: "11px", color: isDark ? "#94a3b8" : "#64748b" }}>25-Year NPV</div>
                <div style={{ fontSize: "18px", fontWeight: "700" }}>${(quote.npv25Year / 1_000_000).toFixed(1)}M</div>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${borderColor}`, paddingTop: "12px", fontSize: "13px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}><span>🔋 Battery:</span><span style={{ fontWeight: "600" }}>{quote.bessKWh.toLocaleString()} kWh</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}><span>☀️ Solar:</span><span style={{ fontWeight: "600" }}>{quote.solarKW} kW</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}><span>Investment:</span><span style={{ fontWeight: "600" }}>${quote.totalCost.toLocaleString()}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>After ITC:</span><span style={{ fontWeight: "700", color: primaryColor }}>${quote.afterITC.toLocaleString()}</span></div>
            </div>
          </div>

          <button
            onClick={() => setQuote(null)}
            style={{ width: "100%", padding: "12px", fontSize: "14px", fontWeight: "600", color: primaryColor, backgroundColor: "transparent", border: `2px solid ${primaryColor}`, borderRadius: "8px", cursor: "pointer" }}
          >
            Recalculate
          </button>

          {!hideAttribution && (
            <div style={{ marginTop: "12px", fontSize: "12px", textAlign: "center", color: isDark ? "#475569" : "#94a3b8" }}>
              Powered by <a href="https://merlinenergy.net" style={{ color: primaryColor }} target="_blank" rel="noopener">Merlin TrueQuote™</a> · NREL-verified · IRA 2022 included
            </div>
          )}
        </div>
      )}
    </div>
  );
}
