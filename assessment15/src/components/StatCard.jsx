export default function StatCard({ title, value }) {
  return (
    <div className="glass rounded-2xl p-6 flex flex-col gap-2 hover:scale-105 transition">
      <p className="text-gray-400">{title}</p>
      <h2 className="text-3xl font-bold">{value}</h2>
      <p className="text-xs text-green-400">Compared to previous period</p>
    </div>
  );
}