import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SummaryCard from "../components/SummaryCard";
import Charts from "../components/Charts";
import TransactionTable from "../components/TransactionTable";

function Dashboard() {
  const [role, setRole] = useState("viewer");

  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions")) || [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  const addTransaction = (newTxn) => {
    const newData = [
      ...data,
      {
        ...newTxn,
        id: Date.now(),
        date: new Date().toISOString(),
      },
    ];
    setData(newData);
  };

  const deleteTransaction = (id) => {
    const updated = data.filter((item) => item.id !== id);
    setData(updated);
  };

  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const toggleDarkMode = () => {
    setDark((prev) => !prev);
  };

  const income = data
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const savings = income - expense;

  const expenseData = data.filter((t) => t.type === "expense");

  const categoryTotals = {};
  expenseData.forEach((item) => {
    categoryTotals[item.category] =
      (categoryTotals[item.category] || 0) + item.amount;
  });

  const highestCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) =>
          categoryTotals[a] > categoryTotals[b] ? a : b
        )
      : "N/A";

  return (
    <div className="p-6 min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-all duration-300">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Finance Dashboard</h1>

        <div className="flex gap-3">
          <select
            className="border p-2 rounded text-black dark:text-white dark:bg-gray-700"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={toggleDarkMode}
            className="bg-black text-white px-3 py-2 rounded"
          >
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <SummaryCard title="Total Balance" amount={`₹${savings}`} />
        <SummaryCard title="Income" amount={`₹${income}`} />
        <SummaryCard title="Expenses" amount={`₹${expense}`} />
      </motion.div>

      <motion.div
        className="mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Charts data={data} />
      </motion.div>

      <div className="mt-6">
        <TransactionTable
          role={role}
          data={data}
          addTransaction={addTransaction}
          deleteTransaction={deleteTransaction}
        />
      </div>

      <motion.div
        className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-lg font-semibold mb-3">Insights</h2>

        <ul className="space-y-1">
          <li>
            Highest spending category: <b>{highestCategory}</b>
          </li>
          <li>Income is higher than expenses</li>
          <li>
            Estimated Savings: <b>₹{savings}</b>
          </li>
        </ul>
      </motion.div>

    </div>
  );
}

export default Dashboard;