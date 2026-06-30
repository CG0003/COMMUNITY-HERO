# Community Hero – Hyperlocal Problem Solver
> Together We Fix Our Neighborhood

Community Hero is a modern, responsive, and AI-powered collaborative platform enabling citizens to report, verify, track, and collaboratively resolve local civic issues (such as potholes, water leaks, garbage overflows, and dark streetlights).

Built as a professional full-stack Hackathon-level entry, it bridges the gap between municipal departments and residents using cutting-edge Generative AI audits and community validation.

---

## 🚀 Key Functional Modules & Features

### 1. 🎨 Visual Identity & Premium UI/UX Design
* **Glassmorphic Accents & Rounded Cards**: Beautiful translucent material surfaces styled directly using Tailwind utility classes.
* **Responsive Breakpoints**: Seamless operational experiences optimized across Desktop, Tablet, and Mobile screens.
* **Adaptive Dark Mode Support**: Instantly switches theme colors between light slate canvas and comfortable dark indigo colors.

### 2. 📋 Smart AI Issue Reporter (Gemini-Integrated)
* **Visual Evidence Upload**: Direct attachment support with camera capture integration.
* **Auto GPS Coordinate Pinpointing**: Automatically registers current geographic coordinates or allows manual marker placements on Leaflet maps.
* **Automated Image & Text Audits**: Uses **Google Gemini 2.5 Flash** to analyze the reported hazard, automatically label categories, determine severity, outline safety precautions, and optimize the title.

### 3. 🗺️ Interactive Neighborhood Map (Leaflet.js)
* **Real-time Status Pins**: Colored markers dynamically updated by state:
  * 🔴 **Red**: High Severity / Urgent
  * 🟡 **Yellow**: Pending Review
  * 🔵 **Blue**: Dispatch Contractor Active
  * 🟢 **Green**: Fully Resolved
* **Filters & Bounds Tracking**: Interactive filtering by categories and resolution stages.

### 4. 📈 Impact Analytics & AI Predictive Insights
* **Interactive Data Charts**: Built using Recharts, presenting weekly reports vs resolutions, category splits, and agency workloads.
* **AI Predictive Models**: Forecasts high-risk infrastructure degradation vectors and schedules preventative city sweeps using weather pattern overlays.

### 5. 🏆 Gamification Standings & Weekly Challenges
* **Reputation Points (PTS)**: Earn points by reporting issues (+100 PTS), auditing neighbors (+50 PTS), or posting comments (+15 PTS).
* **Weekly Civic Quests**: Live quests to paticipate in local repairs.
* **Badges & Eco-Rewards**: Claim digital badges and redeem localized physical eco-vouchers.

---

## 🛠️ Stack Configuration

* **Frontend Framework**: React 19 + TypeScript + Vite
* **Styling Engine**: Tailwind CSS
* **Map Engine**: Leaflet.js (Client-side OpenStreetMap)
* **Charts Engine**: Recharts
* **Backend Server**: Full-Stack Express API proxy with Vite middleware
* **AI Engine**: Google Gemini API SDK (`@google/genai`)

---

## 💻 Setup & Execution

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Define your keys in `.env` (refer to `.env.example`):
```env
GEMINI_API_KEY="YOUR_GOOGLE_GEMINI_API_KEY"
```

### 3. Launch Development Server
```bash
npm run dev
```
The application will boot on `http://localhost:3000`.
