function SummaryCard({ title, amount }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
      <h2 className="text-gray-500">{title}</h2>
      <p className="text-xl font-semibold mt-2">{amount}</p>
    </div>
  );
}

export default SummaryCard;