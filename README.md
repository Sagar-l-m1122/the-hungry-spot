# The Hungry Spot Café Website 🍔☕

A fully responsive, modern, premium café website built for **The Hungry Spot** café. It allows customers to browse a dynamic menu, place orders directly via WhatsApp, and reserve tables online. It includes an interactive Administrative Panel with real-time analytics, reservation approvals, menu updates, and offers management.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS v4, Framer Motion, React Router, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **Security**: JWT Authentication (JSON Web Tokens), bcryptjs password hashing.
- **PWA**: manifest.json, service-worker.js (caching assets for offline load).

---

## Key Features

1. **Dual-Mode API (Zero Setup Playback)**:
   - The frontend includes a smart service layer (`frontend/src/services/api.js`) that automatically checks if the Express backend is online.
   - If offline or unconfigured, the website runs seamlessly in **LocalStorage Mode**, using a mock database saved in the browser. You can immediately edit menu items, add offers, approve bookings, and see them updated on the customer pages with zero database installation required!
   - When the Express backend is running and connected to MongoDB, the app switches to live API database mode.

2. **WhatsApp Cart Checkout**:
   - Customers add dishes (Veg/Non-veg tags, quantities) to their cart.
   - The checkout form collects their name, mobile, order type (Takeaway vs Delivery), and address.
   - Submitting the order formats a clean receipt and redirects them to a WhatsApp pre-filled chat link with the owner (`wa.me`).

3. **Live "Open Now / Closed" Indicator**:
   - Compares the client's clock against café opening hours (Daily 10:00 AM - 11:00 PM).
   - Shows glowing badge and a countdown warning if the café is closing within an hour.

4. **Interactive Administrative Dashboard**:
   - Login Portal: `/admin/login` (Default username: `admin`, password: `adminpassword`).
   - View visual statistics: estimated revenue, total reservations, and active inquiries.
   - CRUD Menu items: edit prices, upload mock images, toggle veg/non-veg, and disable out-of-stock items.
   - CRUD Promo combos: change combo prices, coupon codes, BOGO badges, and lists of included items.
   - Reservation Moderation: Approve or cancel booking requests.
   - Reviews Moderation: Choose whether to display or hide specific customer feedback testimonials.

---

## Setup & Running Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB (optional, only if running backend live DB)

### Quick Run (Frontend Only - Recommended for Instant Preview)
This runs the website using the local-storage database mockup. All CRUD features are fully operational!
1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. Start the React development server:
   ```bash
   npm run dev:frontend
   ```
3. Open `http://localhost:3000` in your web browser.

### Full-Stack Run (React + Node + Express + MongoDB)
To connect the site to a live backend database:
1. Ensure your MongoDB service is running locally (`mongodb://localhost:27017`) or configure your connection string in `backend/.env` (rename from `.env.example`).
2. Run backend server:
   ```bash
   npm run dev:backend
   ```
   *Note: On first startup, a default admin account is seeded: `admin` / `adminpassword`.*
3. Run frontend development server:
   ```bash
   npm run dev:frontend
   ```
4. Navigate to `http://localhost:3000` (API calls are proxied to the backend at port 5000).

---

## Directory Structure
- `frontend/`: React source code, components, contexts, public assets, manifest files.
- `backend/`: Node/Express entry point, controllers, routing paths, Mongoose models.
- `package.json`: Monorepo concurrent script configurations.
