# ⚡ Merlin Energy Widget

**Embeddable BESS + Solar savings calculator for hotel, healthcare, commercial real estate, and industrial websites.**

Add a live, AI-powered energy savings calculator to any website in under 5 minutes — no backend required.

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://merlinenergy.net/widget)
[![Supported Industries](https://img.shields.io/badge/industries-9-blue)](#industries)

---

## 🎯 What It Does

Hotel managers, facility directors, and commercial property owners use the **Merlin Widget** to instantly calculate:

- 🔋 **BESS sizing** (battery energy storage in kWh)
- ☀️ **Solar offset** (kW recommended)
- 💰 **Annual savings** (vs. current utility bill)
- 📅 **Payback period** (typically 4–8 years)
- 🧾 **IRA 2022 tax credits** (30–50% federal credit applied automatically)
- 📈 **25-year NPV** (bankable financial model)

Results are powered by **TrueQuote™** — Merlin's proprietary pricing engine trained on real BESS installations across the U.S.

---

## 🚀 Quick Start (5 minutes)

### Option 1: Drop-In iframe (No Install)

```html
<!-- Add to any HTML page -->
<iframe
  src="https://merlinenergy.net/v8?industry=hotel&color=3ecf8e"
  width="100%"
  height="820"
  frameborder="0"
  style="border-radius: 12px; border: 2px solid #3ecf8e;"
  allow="geolocation"
  title="Merlin Energy Savings Calculator"
></iframe>
```

[📄 Download `embed.html`](embed.html) — ready-to-use single file

---

### Option 2: JavaScript Snippet (Customizable)

```html
<!-- 1. Add container where you want the calculator -->
<div id="merlin-widget"></div>

<!-- 2. Add the embed script -->
<script src="https://merlinenergy.net/embed.js"></script>
<script>
  MerlinWidget.init({
    industry: 'hotel',        // hotel | carwash | hospital | apartment | datacenter | manufacturing | school | retail
    theme: 'light',           // 'light' or 'dark'
    primaryColor: '#3ecf8e',  // Hex color — matches your brand
  });
</script>
```

---

### Option 3: React Component

```bash
npm install @merlin-energy/widget
```

```tsx
import { HotelCalculator } from '@merlin-energy/widget';

export default function MyPage() {
  return (
    <HotelCalculator
      theme="light"
      primaryColor="#3ecf8e"
      onQuoteGenerated={(quote) => {
        console.log('Annual savings:', quote.annualSavings);
        // Send to your CRM, Salesforce, HubSpot, etc.
      }}
    />
  );
}
```

---

## 🏭 Industries

| Industry | Typical Annual Savings | Payback | GOD Score Range |
|----------|----------------------|---------|-----------------|
| 🏨 Hotel (200 rooms) | $180,000–$320,000 | 4.5–6 yrs | 78–94 |
| 🚗 Car Wash (express tunnel) | $85,000–$160,000 | 3.5–5.5 yrs | 72–91 |
| 🏥 Hospital / Healthcare | $380,000–$750,000 | 5–8 yrs | 81–96 |
| 🏢 Apartment Complex (200 units) | $120,000–$210,000 | 5–7 yrs | 68–88 |
| 🖥️ Data Center | $500,000–$2.1M | 6–9 yrs | 84–97 |
| 🏭 Manufacturing / Industrial | $250,000–$900,000 | 5–7 yrs | 75–93 |
| 🏫 School / University | $95,000–$280,000 | 4–7 yrs | 70–90 |
| 🛒 Retail / Big Box | $140,000–$380,000 | 5–8 yrs | 72–92 |
| ⚡ EV Charging Hub | $60,000–$180,000 | 3–5 yrs | 76–93 |

[📖 Full Industry Guide →](INDUSTRIES.md)

---

## ✅ Why Use Merlin Widget

**For your visitors:**
- Instant, no-signup calculator
- Real NREL-verified pricing data
- IRA 2022 tax credits automatically applied
- Works in every U.S. state

**For your website:**
- Zero backend infrastructure required
- Fully responsive (mobile-first)
- Light and dark themes
- Matches your brand colors
- WCAG 2.1 AA accessible

**For your business:**
- Every quote is a warm lead → delivered to your inbox
- Direct API integration for CRM push
- White-label option available

---

## 🔌 URL Parameters

Customize the iframe or link URL with these query params:

| Parameter | Values | Default | Description |
|-----------|--------|---------|-------------|
| `industry` | `hotel`, `carwash`, `hospital`, `apartment`, `datacenter`, `manufacturing`, `school`, `retail`, `ev` | `hotel` | Industry pre-selection |
| `color` | hex (no `#`) | `3ecf8e` | Primary brand color |
| `theme` | `light`, `dark` | `light` | UI theme |
| `logo` | URL-encoded image URL | — | Your logo in the header |
| `state` | 2-letter state code | — | Pre-fill location |
| `utm_source` | any | — | Attribution tracking |

**Example URL:**
```
https://merlinenergy.net/v8?industry=hospital&color=1a73e8&theme=dark&state=TX
```

---

## 📊 API Access

For backend integrations (CRM, lead routing, custom UIs):

```bash
# Get a quote via REST
curl -X POST https://merlinenergy.net/api/quote \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "industry": "hotel",
    "location": "Chicago, IL",
    "facility": {
      "rooms": 250,
      "class": "upscale"
    }
  }'
```

**Response:**
```json
{
  "success": true,
  "quote": {
    "bessKWh": 2400,
    "solarKW": 580,
    "savings": { "annual": 287000, "monthly": 23917 },
    "financials": { "paybackYears": 5.8, "npv25Year": 3100000 },
    "costs": { "total": 1650000, "afterITC": 1155000 },
    "godScore": 88
  }
}
```

👉 **[Get your free API key →](https://merlinenergy.net/widget)**

---

## 🛠 Self-Hosting

Want to run the widget on your own servers? See [SELF_HOSTING.md](SELF_HOSTING.md).

---

## 📁 Repository Structure

```
merlin-widget/
├── README.md              ← You are here
├── embed.html             ← Drop-in single-file embed (no install)
├── embed.js               ← JavaScript embed script
├── INDUSTRIES.md          ← Industry savings guide
├── SELF_HOSTING.md        ← Run your own instance
├── demo/
│   ├── index.html         ← Full interactive demo (open in browser)
│   ├── hotel.html         ← Hotel-specific demo
│   └── dark-theme.html    ← Dark mode demo
└── src/
    ├── HotelCalculator.tsx    ← React component (hotel)
    ├── CarWashCalculator.tsx  ← React component (car wash)
    └── types.ts               ← TypeScript types
```

---

## 📜 License

MIT — free for commercial and personal use. Attribution appreciated but not required.

If you use this widget on your site and find it valuable, please ⭐ star this repo — it helps others discover it.

---

## 💡 Built By

**[Merlin Energy](https://merlinenergy.net)** — AI-powered energy procurement platform.  
Making BESS + solar accessible to every commercial property owner in America.

Questions? Email [hello@merlinenergy.net](mailto:hello@merlinenergy.net) or [open an issue](https://github.com/ugobe007/merlin-widget/issues).

---

*TrueQuote™ is Merlin Energy's proprietary BESS + solar pricing model, trained on actual vendor quotes, NREL solar irradiance data, and real U.S. utility rate structures.*
