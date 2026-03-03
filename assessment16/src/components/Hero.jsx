import Stats from "./Stats";

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const startBuilding = () => {
    alert("Start Building clicked ✅");
    console.log("User clicked Start Building");
  };

  return (
    <section id="home" className="px-8 py-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <span className="inline-block mb-4 px-4 py-1 text-xs rounded-full bg-white/10 text-indigo-200">
            Utility-first • Responsive • Modern UI
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Build a <span className="text-purple-400">Beautiful</span><br />
            <span className="text-purple-400">Purple Responsive</span><br />
            Layout
          </h2>

          <p className="text-indigo-200 mb-8 max-w-xl">
            Responsive Navbar, Hero, Card Grid, and Footer using Tailwind breakpoints.
          </p>

          <div className="flex gap-4">
            <button
              onClick={startBuilding}
              className="bg-purple-500 hover:bg-purple-600 px-6 py-3 rounded-lg font-medium"
            >
              Start Building
            </button>

            <button
              onClick={() => scrollTo("features")}
              className="border border-white/20 hover:bg-white/10 px-6 py-3 rounded-lg"
            >
              View Features
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <Stats />
      </div>
    </section>
  );
}