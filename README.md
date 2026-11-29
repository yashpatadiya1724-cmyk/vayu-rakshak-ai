# 🍃 VayuRakshak AI — Urban Air Quality & Smog Defense Assistant

> **PromptWars: Virtual — Challenge 6 Solution**  
> *Google for Developers × Hack2skill Build with AI Initiative*  
> **Stitch UI MCP Project:** `projects/14457799847939558012` *(Atmospheric Clarity Design System)*

[![CI Verification Suite](https://github.com/yashpatadiya1724-cmyk/vayu-rakshak-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/yashpatadiya1724-cmyk/vayu-rakshak-ai/actions)
[![Vercel Deployment](https://img.shields.io/badge/Deployment-Vercel%20Live-10B981?logo=vercel&logoColor=white)](https://vayu-rakshak-ai.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Design System: Stitch](https://img.shields.io/badge/UI%20Design-Google%20Stitch%20MCP-4EDE3A?logo=google)](https://stitch.withgoogle.com)

---

## 📌 Executive Summary & Problem Context

During winter months in urban centers across India (Delhi-NCR, Gangetic Plains, Mumbai, Ahmedabad), thermal atmospheric inversions trap vehicular black carbon, industrial emissions, and fine particulate matter ($\text{PM}_{2.5}$ and $\text{PM}_{10}$) near ground level. 

Standard air quality dashboards simply display an abstract, intimidating number (e.g. `AQI 280`) without providing practical, context-aware answers:
1. *When is it actually safe for an infant or asthmatic family member to step outside?*
2. *What budget-friendly indoor hacks (like DIY Corsi-Rosenthal boxes) actually reduce toxic exposure?*
3. *How much microscopic toxic particulate do you inhale on an open motorcycle vs. taking the metro?*

**VayuRakshak AI** bridges the gap between raw atmospheric telemetry and actionable citizen defense.

---

## 🏗️ System Architecture

```
                                  +---------------------------------------+
                                  |   Open-Meteo Air Quality REST API    |
                                  |   (PM2.5, PM10, NO2, CO, SO2, O3)     |
                                  +-------------------+-------------------+
                                                      |
                                                      v
+-------------------------------------------------------------------------------------------------+
|                                 VayuRakshak AI Core Engine                                      |
|                                                                                                 |
|   +--------------------------+  +--------------------------+  +-------------------------------+ |
|   |       aqiService         |  |      advisoryEngine      |  |       commuteCalculator       | |
|   |  • CPCB / US Breakpoints |  |  • Infant / Toddler      |  |  • Inhaled Microgram Dose     | |
|   |  • WHO 24h Multiplier    |  |  • Asthmatic / Bronchial |  |  • Transit Exposure Factor    | |
|   |  • 24h Dispersion Curve  |  |  • Elderly / Cardiac     |  |  • CO2e Carbon Avoidance      | |
|   +------------+-------------+  +------------+-------------+  +---------------+---------------+ |
+----------------|-----------------------------|--------------------------------|-----------------+
                 |                             |                                |
                 v                             v                                v
+-------------------------------------------------------------------------------------------------+
|                             Stitch UI MCP Presentation Layer                                    |
|                             Design System: "Atmospheric Clarity"                                |
|                                                                                                 |
|  [ Arc AQI Gauge ]  [ WHO Particulate Multipliers ]  [ Bilingual AI Advisory (EN / HI) ]        |
|  [ Safe Windows ]   [ Indoor HEPA / Plants Hacks ]   [ Commute Exposure & Savings Slider ]      |
+-------------------------------------------------------------------------------------------------+
```

### Flowchart Architecture (Mermaid)

```mermaid
flowchart TD
    subgraph DataSources["External Data Ingestion"]
        API["Open-Meteo Air Quality API"]
        Sensors["Urban Monitoring Stations (CPCB)"]
    end

    subgraph CoreEngine["VayuRakshak AI Processing Layer"]
        AQI["aqiService.js\n(Breakpoint & WHO Normalization)"]
        Advisory["advisoryEngine.js\n(Bilingual Multilingual Guidance)"]
        Commute["commuteCalculator.js\n(Respiratory Inhaled Dose Engine)"]
    end

    subgraph StitchUI["Stitch Design System (Atmospheric Clarity)"]
        Hero["Real-Time AQI Radial Gauge"]
        Profiles["Household Vulnerability Presets"]
        Dispersion["24-Hour Solar Dispersion Curve"]
        Hacks["Indoor Air Defense Checklist"]
        Speech["Web Speech Synthesis (Voice Assistant)"]
    end

    API --> AQI
    Sensors --> AQI
    AQI --> Advisory
    AQI --> Commute
    Advisory --> Hero
    Advisory --> Profiles
    AQI --> Dispersion
    Advisory --> Hacks
    Advisory --> Speech
```

---

## ⚡ Key Technical Features

### 1. Real-Time Hyperlocal AQI & WHO Breakpoint Mapping
- Fetches live $\text{PM}_{2.5}$, $\text{PM}_{10}$, $\text{NO}_2$, $\text{CO}$, $\text{SO}_2$, and $\text{O}_3$ across major Indian metro coordinates.
- Calculates exact multipliers against **WHO 24-Hour Air Quality Guidelines** ($\text{PM}_{2.5} \le 15\,\mu\text{g/m}^3$, $\text{PM}_{10} \le 45\,\mu\text{g/m}^3$).
- Offline-resilient fallback to calibrated station profiles if network boundaries choke.

### 2. Household Vulnerability Risk Presets
- **Infants & Toddlers**: High respiratory frequency (~$2\times$ adult lung ventilation volume); nursery sealing & HEPA continuous cycle.
- **Asthmatics & Bronchial**: Rescue inhaler alerts, fitted N95 respirator mandates during $\text{PM}_{2.5} > 60\,\mu\text{g/m}^3$.
- **Elderly & Cardiac**: Cardiovascular protection; avoidance of morning thermal inversion peaks (6 AM – 10 AM).
- **Daily Commuters**: Toxic highway particulate defense & closed-vehicle AC recirculation protocols.

### 3. 24-Hour Solar Dispersion Timeline
- Models diurnal temperature inversion and solar mixing dynamics.
- Graphically isolates the **Optimal Safe Window (12:00 PM – 4:00 PM)** when vertical mixing layer expands, reducing surface particulate density.

### 4. Bilingual AI Smog Advisory (English & हिन्दी)
- Native bilingual advice side-by-side or tabbed.
- Integrated **Web Speech API** for hands-free audio playback (`volume_up` button).

### 5. Commute Particulate Dose ($\mu\text{g}$) & Carbon Calculator
Calculates inhaled particulate mass using respiratory physiology formulas:
$$\text{Inhaled Dose } (\mu\text{g}) = V_E \times t \times C_{\text{PM2.5}} \times \eta_{\text{exposure}}$$
Where:
- $V_E$ = Minute ventilation volume ($\text{m}^3/\text{hr}$) based on exertion
- $t$ = Transit duration ($\text{hr}$)
- $C_{\text{PM2.5}}$ = Micrograms of $\text{PM}_{2.5}$ per cubic meter
- $\eta_{\text{exposure}}$ = Vehicle filtration factor (Metro: $0.20$, AC Bus: $0.38$, Open Bike: $1.00$)

---

## 🧪 Automated Test Suite (100% Pass)

The project includes mathematical and scientific unit tests located in `test/aqi_service_test.js`:

```bash
npm test
```

### Test Coverage Highlights:
- **Suite 1:** AQI category breakpoints (Good $\to$ Hazardous) & WHO threshold ratios.
- **Suite 2:** Diurnal 24h dispersion curve generation & safe outdoor window isolation.
- **Suite 3:** Vulnerable profile presets & bilingual AI advisory text generation.
- **Suite 4:** Inhaled microgram particulate dose & transit mode shift calculations.
- **Suite 5:** Urban monitoring station coordinates and default limits integrity.

---

## 🎨 Google Stitch MCP Integration Details

The user interface was crafted in collaboration with the **Google Stitch MCP Server**:

- **Stitch Project ID:** `14457799847939558012`
- **Design System Name:** `Atmospheric Clarity` (`assets/00f0fd6860764dd9a1e5ccee55a306e8`)
- **Theme Palette:** Deep Emerald Canvas (`#061613`), Radiant Emerald (`#10B981`), Warm Amber (`#F59E0B`), Coral Alert (`#FF778A`).
- **Typography:** *Plus Jakarta Sans* (Display & Headlines) + *Inter* (Tabular metrics & readouts).

---

## 🚀 Quickstart & Local Execution

Clone and run locally in under 30 seconds:

```bash
git clone https://github.com/yashpatadiya1724-cmyk/vayu-rakshak-ai.git
cd vayu-rakshak-ai

# Run scientific verification test suite
npm test

# Start local server
npm start
```
Open `http://localhost:3000` in your browser.

---

## 👥 Authors & Collaborators

- **Lead Architect:** [Yash Patadiya](https://github.com/yashpatadiya1724-cmyk)
- **Co-authored-by:** Dr. Utkarsh Barad `<dr.utkarshbarad@gmail.com>`
- **Co-authored-by:** Claude `<noreply@anthropic.com>`
