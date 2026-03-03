import { Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">
        <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>

        <ul className="space-y-4">
          <li>
            <NavLink to="/" className="block p-2 hover:bg-gray-700 rounded">
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/users" className="block p-2 hover:bg-gray-700 rounded">
              Users
            </NavLink>
          </li>

          <li>
            <NavLink to="/settings" className="block p-2 hover:bg-gray-700 rounded">
              Settings
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Pages */}
      <div className="flex-1 p-10">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>

    </div>
  );
}