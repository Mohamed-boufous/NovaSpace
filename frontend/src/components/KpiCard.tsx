import React from "react";
import StarryBackground from "./StarryBackground";

interface KpiCardProps {
  min: number;
  max: number;
  mean: number;
  colorMin?: string;
  colorMax?: string;
  colorMean?: string;
  iconMin?: string;
  iconMax?: string;
  iconMean?: string;
  descriptionMin?: string;
  descriptionMax?: string;
  descriptionMean?: string;
}

const KpiCard: React.FC<KpiCardProps> = ({
  min,
  max,
  mean,
  colorMin = "bg-gray-300",
  colorMax = "bg-gray-400",
  colorMean = "bg-gray-500",
  iconMin = "",
  iconMax = "",
  iconMean = "",
  descriptionMin = "",
  descriptionMax = "",
  descriptionMean = "",
}) => {
  return (
    <div className="relative min-h-[300px] bg-black flex items-center justify-center">
      <StarryBackground />
      <div className="relative z-10 flex flex-col bg-black/80 shadow-lg rounded-xl p-4 space-y-3 text-white">
        <h3 className="text-lg font-bold text-gray-700 text-center">Temperature KPI</h3>

        <div className={`flex justify-between items-center p-2 rounded ${colorMin}`}>
          <span className="font-medium">{iconMin} Min</span>
          <span className="font-bold">{min.toFixed(1)}°C</span>
        </div>

        {descriptionMin && <p className="text-xs text-gray-600">{descriptionMin}</p>}

        <div className={`flex justify-between items-center p-2 rounded ${colorMax}`}>
          <span className="font-medium">{iconMax} Max</span>
          <span className="font-bold">{max.toFixed(1)}°C</span>
        </div>

        {descriptionMax && <p className="text-xs text-gray-600">{descriptionMax}</p>}

        <div className={`flex justify-between items-center p-2 rounded ${colorMean}`}>
          <span className="font-medium">{iconMean} Mean</span>
          <span className="font-bold">{mean.toFixed(1)}°C</span>
        </div>

        {descriptionMean && <p className="text-xs text-gray-600">{descriptionMean}</p>}
      </div>
    </div>
  );
};

export default KpiCard;