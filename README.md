# HireNGO (MERN Stack)

HireNGO is a mission-driven talent and volunteer matching platform connecting verified non-governmental organizations (NGOs) with skilled professionals and volunteers.

## Tech Stack

- **Frontend:** Vite, React 18, Tailwind CSS, Lucide Icons, React Router v6
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas

## Project Structure

```text
├── client/                 # Vite + React 18 + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/     # Navbar, HeroSection, PartnerMarquee, ImpactMetrics, OpportunitiesSection, Footer
│   │   ├── data/           # Fallback/curated NGO opportunities, partners, metrics, advisory board
│   │   ├── pages/          # HomePage, AboutPage, TermsPage, PrivacyPage
│   │   ├── App.jsx
│   │   └── index.css       # Tailwind + CSS marquee animation
├── server/                 # Node.js + Express + MongoDB Atlas backend
│   ├── src/
│   │   ├── config/db.js    # MongoDB Atlas connection setup
│   │   ├── models/         # Mongoose schemas (Opportunity, ImpactMetric, Subscriber)
│   │   ├── routes/api.js   # REST API endpoints (/health, /metrics, /opportunities, /newsletter)
│   │   ├── seed.js         # Database seed script
│   │   └── index.js        # Express entry point
└── package.json
```

## Getting Started

### 1. Configure MongoDB Atlas & Backend Environment

Create `server/.env` from `server/.env.example`:

```bash
cp server/.env.example server/.env
```

Update `MONGODB_URI` with your MongoDB Atlas connection string:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hirengo?retryWrites=true&w=majority&appName=HireNGO
CLIENT_URL=http://localhost:5173
```

### 2. Install Dependencies

```bash
npm run install:all
```

### 3. (Optional) Seed Sample Data into MongoDB Atlas

```bash
npm run seed
```

### 4. Run Development Servers

Start the Express backend (port 5000):

```bash
npm run dev:server
```

In a separate terminal, start the Vite React frontend (port 5173):

```bash
npm run dev:client
```
