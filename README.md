# National Economic Inclusion Grid (NEIG)

**Bridging the Informal Economy through Data, AI, and Financial Incentives.**

## Project Overview

NEIG is a digital infrastructure serving as a bridge between the informal economy and formal financial/government systems.
- **Worker App**: Mobile-first PWA for registration, ledger keeping, and accessing benefits.
- **Policy Dashboard**: Government view for monitoring activity and simulating policy impacts.

## Architecture

- **Stack**: Next.js 15, React 19, Tailwind CSS, Recharts, Firebase.
- **Structure**:
  - `/worker`: Informal worker interface.
  - `/admin`: Policy maker dashboard.

## Getting Started

### Prerequisites
Ensure you have **Node.js 18+** installed.
*Note: During setup, the system couldn't detect `npm` in the path. Please ensure Node.js is installed and added to your system PATH.*

### Installation

1. Open a terminal in this directory.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Implemented (POC)

- **One-Click Registration**: Simulated flow for workers to join.
- **Trust Score Algorithm**: Visual representation of how data = credit.
- **Policy Simulator**: Interactive admin tool to predict tax compliance based on rates.
- **Real-Time Heatmap**: Visual mockup of economic activity.
"# National_Economic_Inclusion_Grid_-NEIG-" 
