import React from "react";
import { useLocation } from "react-router-dom";

export const AnnouncementBar: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div
      className={`text-xs md:text-sm py-2 text-center tracking-wide font-medium relative z-50 transition-colors duration-300 ${
        isHome ? "bg-transparent text-cacao" : "bg-cacao text-ivory"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
        <span>Free shipping on ritual boxes above ₹1499 • New Moon Kits now available</span>
      </div>
    </div>
  );
};
