export default function Sidebar() {
  return (
    <div className="w-64 h-screen glass p-6 flex flex-col justify-between">
      
      <div>
        <h1 className="text-2xl font-bold mb-10">
          AdminPanel
          <p className="text-sm text-gray-400">Assessment 15</p>
        </h1>

        <nav className="space-y-4">
          <button className="w-full text-left px-4 py-2 rounded-lg bg-indigo-600">
            Dashboard
          </button>

          <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10">
            Users
          </button>

          <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10">
            Settings
          </button>
        </nav>
      </div>

      <div className="glass p-4 rounded-xl">
        <p className="text-sm">Storage</p>
        <div className="w-full h-2 bg-gray-700 rounded mt-2">
          <div className="h-2 bg-purple-500 rounded w-[60%]"></div>
        </div>
        <p className="text-xs mt-2 text-gray-400">60% used</p>
      </div>

    </div>
  );
}