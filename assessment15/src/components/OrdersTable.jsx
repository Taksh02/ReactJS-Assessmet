export default function OrdersTable() {
  const orders = [
    { id: "#101", name: "Krish", status: "Completed", amount: "$120" },
    { id: "#102", name: "Amit", status: "Processing", amount: "$64" },
    { id: "#103", name: "Dhruv", status: "Pending", amount: "$210" },
  ];

  return (
    <div className="glass rounded-2xl p-6 mt-8">
      <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>

      <table className="w-full text-left">
        <thead className="text-gray-400">
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Status</th>
            <th className="text-right">Amount</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-t border-white/10">
              <td className="py-3">{o.id}</td>
              <td>{o.name}</td>
              <td>
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm">
                  {o.status}
                </span>
              </td>
              <td className="text-right">{o.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}