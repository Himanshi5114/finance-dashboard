#  Finance Dashboard

A modern and interactive Finance Dashboard built using React. This project helps users track income, expenses, and savings with a clean UI, charts, and transaction management.


##  Features

- 📊 Track Income, Expenses, and Total Balance  
- 🧾 Add and Delete Transactions  
- 🔍 Search, Filter, and Sort functionality  
- 📈 Charts for financial insights  
- 🌙 Dark and Light Mode  
- 📤 Export transactions as CSV  
- 🧠 Smart insights (highest spending category, savings)  
- 📱 Fully responsive design  


##  Tech Stack

- React (Vite)  
- Tailwind CSS  
- Framer Motion  
- JavaScript (ES6+)  
- JSON Server (for API)  


##  Project Structure

src/
 ├── components/
 │    ├── SummaryCard.jsx
 │    ├── Charts.jsx
 │    ├── TransactionTable.jsx
 │
 ├── pages/
 │    ├── Dashboard.jsx
 │
 ├── data/
 │    ├── transactions.js
 │
 ├── App.jsx
 └── main.jsx

##  Installation & Setup

1. Clone the repository  
git clone https://github.com/Himanshi5114/finance-dashboard.git  

2. Go to project folder  
cd finance-dashboard  

3. Install dependencies  
npm install  

4. Run the project  
npm run dev  

##  API Setup (JSON Server)

Install JSON server  
npm install -g json-server  

Run API  
json-server --watch db.json --port 5000  

API URL  
http://localhost:5000/transactions  


##  Dark Mode

- Toggle available in dashboard  
- Theme stored in localStorage  
- Works on page reload  


##  Dashboard Includes

- Total Balance  
- Income  
- Expenses  
- Balance Trend Chart  
- Spending Breakdown  
- Transaction Table  


##  Insights

- Highest spending category  
- Income vs Expense comparison  
- Estimated savings  


##  Export Feature

- Export all transactions as CSV  

##  Notes

- Ensure API is running before loading dashboard  
- If data shows ₹0, check API or JSON structure  
- Dark mode inputs may need styling fix  


##  Author

Himanshi  
GitHub: https://github.com/Himanshi5114  
