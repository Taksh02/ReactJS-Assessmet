import React, { memo } from "react";
import Card from "./Card";

const data = [
  { title: "Fast Performance", desc: "Optimized React components." },
  { title: "Responsive Design", desc: "Works on all devices." },
  { title: "Modern UI", desc: "Clean Tailwind styling." },
  { title: "Reusable Code", desc: "Component based structure." },
];

const CardGrid = () => {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto grid gap-8
        sm:grid-cols-2
        lg:grid-cols-4">
        
        {data.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default memo(CardGrid);