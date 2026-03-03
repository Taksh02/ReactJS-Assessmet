import React, { memo } from "react";

const Card = ({ title, desc }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
};

export default memo(Card);