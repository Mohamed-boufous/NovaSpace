// src/components/NextWeekKpi.tsx
import React from "react";
import StarryBackground from "./StarryBackground";

interface NextWeekKpiProps {
  title: string;
  date: string;
  value: number;
  unit?: string;
}

const NextWeekKpi: React.FC<NextWeekKpiProps> = ({ title, date, value, unit }) => {
  return (
    <div className="relative min-h-[200px] bg-black flex items-center justify-center">
      <StarryBackground />
      <div className="relative z-10 bg-black/80 shadow-lg rounded-xl p-6 w-64 text-center text-white">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-300 mb-1">Date: {date}</p>
        <p className="text-2xl font-bold">
          {value} {unit ?? "°C"}
        </p>
      </div>
    </div>
  );
};

export default NextWeekKpi;