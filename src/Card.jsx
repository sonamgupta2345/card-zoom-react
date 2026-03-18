import React, { useState } from "react";

export default function Card({ zoom }) {
  const [isHover, setIsHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{
        transform: isHover ? `scale(${zoom})` : "scale(1)",
        transition: "0.3s"
      }}
      className="w-64 rounded-2xl overflow-hidden shadow-lg"
    >
      <img
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"
        alt="food"
        className="w-full h-48 object-cover"
      />
    </div>
  );
}
