export default function Stats() {
  return (
    <div
      id="features"
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 grid grid-cols-2 gap-4 max-w-md"
    >
      <Stat title="Users" value="1,245" />
      <Stat title="Orders" value="560" />
      <Stat title="Revenue" value="$18k" />
      <Stat title="Growth" value="+12%" highlight />
    </div>
  );
}

function Stat({ title, value, highlight }) {
  return (
    <div className="bg-white/10 rounded-xl p-4">
      <p className="text-sm text-indigo-200">{title}</p>
      <h3 className={`text-2xl font-bold ${highlight ? "text-green-400" : ""}`}>
        {value}
      </h3>
    </div>
  );
}