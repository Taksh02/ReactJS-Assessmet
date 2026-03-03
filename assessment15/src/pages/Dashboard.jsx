export default function Dashboard() {
  return (
    <div className="space-y-6">

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Users */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Users</h2>
          <p className="text-3xl font-bold mt-2">1,245</p>
          <p className="text-sm text-green-600 mt-2">
            ↑ 12% Compared to previous period
          </p>
        </div>

        {/* Orders */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Orders</h2>
          <p className="text-3xl font-bold mt-2">560</p>
          <p className="text-sm text-green-600 mt-2">
            ↑ 9% Compared to previous period
          </p>
        </div>

        {/* Revenue */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Revenue</h2>
          <p className="text-3xl font-bold mt-2">$18,420</p>
          <p className="text-sm text-green-600 mt-2">
            ↑ 15% Last 24 hours
          </p>
        </div>

      </div>

      {/* SECOND ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Recent Orders
          </h2>

          <table className="w-full text-left">
            <thead className="border-b">
              <tr>
                <th className="py-2">Customer</th>
                <th>Order</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody className="space-y-2">
              <tr className="border-b">
                <td className="py-2">Krish</td>
                <td>#101</td>
                <td>$120.00</td>
                <td className="text-green-600">Completed</td>
              </tr>

              <tr className="border-b">
                <td className="py-2">Amit</td>
                <td>#102</td>
                <td>$64.00</td>
                <td className="text-yellow-600">Processing</td>
              </tr>

              <tr>
                <td className="py-2">Dhruv</td>
                <td>#103</td>
                <td>$210.00</td>
                <td className="text-red-500">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="space-y-6">

          {/* Storage */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold">Storage</h2>
            <p className="mt-2 text-gray-600">60% used</p>

            <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
              <div className="bg-blue-500 h-3 rounded-full w-3/5"></div>
            </div>
          </div>

          {/* Weather */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold">Weather</h2>
            <p className="text-2xl mt-2">21°C</p>
            <p className="text-gray-500">Mostly sunny</p>
          </div>

          {/* Admin Info */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold">Admin</h2>
            <p className="text-gray-600 mt-2">
              admin@demo.com
            </p>

            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Refresh
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}