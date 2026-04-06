import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function TransactionTable({ role, data = [], addTransaction, deleteTransaction }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("none");

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    type: "income",
  });

  const handleDelete = (id) => {
    deleteTransaction(id);
  };

  const handleExport = () => {
    if (!data || data.length === 0) {
      alert("No data to export");
      return;
    }

    const headers = ["Date", "Amount", "Category", "Type"];

    const rows = data.map((item) => [
      new Date(item.date).toLocaleDateString(),
      item.amount,
      item.category,
      item.type,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();

    window.URL.revokeObjectURL(url);
  };

  const filteredData = (data || []).filter((item) => {
    const matchesSearch = item.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter = filter === "all" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  let sortedData = [...filteredData];

  if (sortBy === "amountHigh") {
    sortedData.sort((a, b) => b.amount - a.amount);
  } else if (sortBy === "amountLow") {
    sortedData.sort((a, b) => a.amount - b.amount);
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow mt-6">
      <h2 className="text-lg font-semibold mb-4">Transactions</h2>

      {role === "admin" && (
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            + Add Transaction
          </button>

          <button
            onClick={handleExport}
            className="bg-purple-500 text-white px-4 py-2 rounded"
          >
            Export CSV
          </button>
        </div>
      )}
      <AnimatePresence>
        {showForm && (
          <motion.div className="bg-gray-200 dark:bg-gray-700 p-4 rounded mb-4">
            
            <input
              type="number"
              placeholder="Amount"
              className="border p-2 w-full mb-2 text-black dark:text-white dark:bg-gray-700"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Category"
              className="border p-2 w-full mb-2 text-black dark:text-white dark:bg-gray-700"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            />

            <select
              className="border p-2 w-full mb-2 text-black dark:text-white dark:bg-gray-700"
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <button
              onClick={() => {
                if (!formData.amount || !formData.category) {
                  alert("Fill all fields");
                  return;
                }

                addTransaction({
                  amount: Number(formData.amount),
                  category: formData.category,
                  type: formData.type,
                });

                setFormData({
                  amount: "",
                  category: "",
                  type: "income",
                });

                setShowForm(false);
              }}
              className="bg-green-500 text-white px-4 py-2 rounded mr-2"
            >
              Save
            </button>

            <button
              onClick={() => setShowForm(false)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search category..."
          className="border p-2 rounded w-full text-black dark:text-white dark:bg-gray-700"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded text-black dark:text-white dark:bg-gray-700"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="border p-2 rounded text-black dark:text-white dark:bg-gray-700"
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="none">Sort</option>
          <option value="amountHigh">High → Low</option>
          <option value="amountLow">Low → High</option>
        </select>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {sortedData.map((item) => (
            <motion.tr key={item.id} className="border-b">
              <td>{new Date(item.date).toLocaleDateString()}</td>
              <td>₹{item.amount}</td>
              <td>{item.category}</td>
              <td>{item.type}</td>

              {role === "admin" && (
                <td>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              )}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;