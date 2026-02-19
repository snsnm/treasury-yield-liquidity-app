
# Treasury Yield Liquidity App

A simple full-stack application that simulates a bank liquidity tool.
It allows users to view the latest U.S. Treasury yield curve on a chart, submit orders for specific term and amount, and review historical order submissions.

# 📂 Project Structure

```
TreasuryYieldApp
├── server
│   ├── src
│   │   ├── routes
│   │   ├── services
│   │   ├── types
│   │   └── __tests__
│   └── package.json
│
└── client
    ├── src
    │   ├── api
    │   ├── components
    │   └── types
    └── package.json
```

---

# 🚀 Getting Started

## 1️⃣ Clone the repository

```bash
git clone https://github.com/snsnm/TreasuryYieldApp.git
cd TreasuryYieldApp
```

---

# 🖥️ Running the Backend

```bash
cd server
npm install
npm run dev
```

Server will start at:

```
http://localhost:3000
```

# 🌐 Running the Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

# 🧪 Running Tests

From the server directory:

```bash
npm test
```

Watch mode:

```bash
npm run test:watch
```

Coverage:

```bash
npm run test:cov
```