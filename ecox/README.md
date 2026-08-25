# 🌱 EcoX – AI-Powered Sustainable Goods Marketplace

**EcoX** is a full-stack, production-ready circular economy platform that guides users toward the optimal sustainable action for unwanted products:
* 🔄 **Reuse**
* 🔧 **Repair**
* 🤝 **Donate**
* ♻️ **Recycle**
* 💰 **Resell**

---

## 🚀 Key Features

1. **AI Item Analyzer**:
   - Live photo scanner with interactive animated laser analysis.
   - Intelligent heuristic vision engine providing confidence scores (85%–98%), carbon offset calculations (kg CO₂ diverted), and estimated residual cash value.
   - Instant directory of verified nearby repair shops, e-waste drop-offs, and donation charities.

2. **Circular Marketplace**:
   - Rich filter panel: Keyword search, Categories (Electronics, Furniture, Fashion, Appliances, Sports), Conditions (Refurbished, Upcycled, Gently Used, Like New), Minimum Eco Score (0–100), and Price Slider.
   - Dynamic sorting: Highest Eco Score, Price Low/High, Featured.
   - Pagination and quick add-to-cart.

3. **Product Details View**:
   - Multi-angle image gallery with thumbnail preview.
   - Verified seller certification badges and star ratings.
   - Technical specifications and detailed circular life-cycle carbon impact analysis.
   - Add to Cart and simulated instant Razorpay checkout with EcoPoints reward.

4. **Community Impact Dashboard (Recharts)**:
   - Live global metrics: Total CO₂ Emissions Diverted (kg), Landfill Waste Prevented (Tons), Products Reused, and Tree Equivalents.
   - Monthly trend area chart with category breakdowns and community leaderboards.

5. **User Profile & EcoPoints Wallet**:
   - Personal impact score (48.5 kg CO₂, 14 items reused, 2.4 trees saved).
   - EcoPoints reward balance (1,250 pts) redeemable for instant checkout discounts.
   - Order history with tracking badges and saved AI scan history.

6. **Authentication & Security**:
   - Split-screen nature aesthetic matching Figma mockups.
   - JWT token authorization and 1-click test demo accounts (Alex Rivera / Sarah Chen).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, React Router DOM, Lucide Icons, Recharts, Framer Motion, Axios, Canvas Confetti.
- **Backend**: Node.js, Express.js, JWT, Bcryptjs, Multer, Resilient fallback & MongoDB Atlas architecture, Razorpay simulated checkout.

---

## 🏃 Running the Application

### 1. Start the Frontend Dev Server:
```bash
cd ecox
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Start the Backend API Server (Optional / Fullstack Mode):
```bash
cd ecox
npm run server
```
The API server will run on [http://localhost:5000](http://localhost:5000).

---

## 📁 Folder Structure

```
ecox/
├── server/
│   ├── config/          # Resilient in-memory & MongoDB store
│   ├── controllers/     # Auth, Product, Recommendation, Impact, Order controllers
│   ├── data/            # Seed circular data & service providers
│   ├── middleware/      # JWT auth middleware
│   ├── routes/          # Express API routes
│   └── server.js        # Express app entry point
├── src/
│   ├── assets/          # Static images & icons
│   ├── components/      # Navbar, Footer, ProductCard, RecommendationCard, ImpactMetrics, Modals
│   ├── context/         # Auth, Product, Cart, Recommendation, Impact Contexts
│   ├── data/            # Client mock seed data
│   ├── layouts/         # RootLayout with drawers and notifications
│   ├── pages/           # Home, Marketplace, ProductDetails, AIRecommendation, Impact, Dashboard, Auth
│   ├── routes/          # AppRoutes configuration
│   ├── services/        # Axios API client with resilient fallbacks
│   ├── App.jsx          # Root provider tree
│   ├── index.css        # Tailwind design system & animations
│   └── main.jsx         # App mounting
└── index.html           # SEO meta tags & Google Fonts
```
