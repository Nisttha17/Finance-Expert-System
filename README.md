# ⚙️ Finance Expert System - Backend

This is the backend of the Finance Expert System built using Node.js and Express.js.
It handles financial data processing, business logic, and database operations.

---

## 🚀 Features

- 📡 RESTful API for financial data processing
- 📊 Financial calculations (savings rate, score, risk level)
- 🧠 Logic for generating smart recommendations
- 📝 Stores user financial history
- 🔄 Handles communication with frontend

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📂 Project Structure

```bash
backend/
 ├── config/            # Database connection
 ├── models/            # Mongoose schemas
 ├── routes/            # API routes
 ├── controllers/       # Business logic
 ├── server.js          # Entry point
```

---

## ⚙️ Setup Instructions

```bash
cd backend
npm install
npm start
```

---

## 🔑 Environment Variables

Create a `.env` file in the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

## 📡 API Endpoints

### 🔍 Analyze Financial Data

**POST** `/api/finance/analyze`

**Request Body:**

```json
{
  "income": 50000,
  "expenses": 30000,
  "debt": 10000,
  "risk": "medium"
}
```

**Response:**

```json
{
  "savingsRate": 0.4,
  "riskLevel": "Medium",
  "score": 75,
  "recommendation": "Consider investing in SIPs"
}
```

---

### 📝 Get Financial History

**GET** `/api/finance/history`

Returns previously stored financial records.

---

## 🧠 Core Logic

- **Savings Rate**
  (Income - Expenses) / Income

- **Financial Health Score**
  Calculated based on:
  - Savings rate
  - Debt level
  - Risk tolerance

- **Recommendations**
  Generated based on user financial condition and risk profile

---

## 🔄 Backend Flow

1. Receives financial data from frontend
2. Processes calculations (savings, score, risk)
3. Generates recommendations
4. Stores data in MongoDB
5. Sends response back to frontend

---

## 🎯 Future Improvements

- Add user authentication (JWT)
- Improve recommendation engine (AI/ML-based)
- Add validation & error handling
- API documentation using Swagger

---
