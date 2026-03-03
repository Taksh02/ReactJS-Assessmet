export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="flex items-center justify-between px-8 py-5">
      <div>
        <h1 className="text-lg font-semibold">Assessment 16</h1>
        <p className="text-sm text-indigo-300">Tailwind Responsive UI</p>
      </div>

      <ul className="hidden md:flex gap-8 text-sm text-indigo-200">
        <li onClick={() => scrollTo("home")} className="cursor-pointer hover:text-white">Home</li>
        <li onClick={() => scrollTo("features")} className="cursor-pointer hover:text-white">Features</li>
        <li onClick={() => scrollTo("footer")} className="cursor-pointer hover:text-white">Footer</li>
      </ul>

      <button
        onClick={() => scrollTo("features")}
        className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-full text-sm font-medium"
      >
        Get Started
      </button>
    </nav>
  );
}