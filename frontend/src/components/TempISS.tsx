import React, { useState, useEffect } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import StarryBackground from "./StarryBackground";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ForecastItem {
  ds: string;
  y: number;
}

const TemperatureForecast: React.FC = () => {
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const response = await axios.get<ForecastItem[]>(
          "http://127.0.0.1:5000/temperature"
        );
        setForecast(response.data);
      } catch (err) {
        setError("❌ Impossible de charger les données. Vérifiez que Flask est lancé.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchForecast();
  }, []);

  if (loading) return <p className="text-white">Chargement...</p>;
  if (error) return <p className="text-white">{error}</p>;
  if (forecast.length === 0) return <p className="text-white">Aucune donnée disponible.</p>;

  const labels = forecast.map((d) => d.ds);

  // Helper functions
  const getPointColor = (temp: number) => {
    if (temp >= 30) return "#f472b6"; // pink-400
    if (temp > 26) return "#a78bfa"; // violet-400
    if (temp >= 18 && temp <= 26) return "#38bdf8"; // sky-400
    if (temp >= 10 && temp < 18) return "#818cf8"; // indigo-400
    return "#fff"; // white for cold/extreme
  };

  const getComfortInfo = (temp: number) => {
    if (temp >= 30) return "Unusually warm for ISS, monitor systems.";
    if (temp > 26) return "Slightly warm, but safe.";
    if (temp >= 18 && temp <= 26)
      return "✅ Optimal range: ideal thermal comfort and cognitive stability.";
    if (temp >= 10 && temp < 18)
      return "A bit cool, but not dangerous.";
    return "Very cold: check heating systems.";
  };

  // Comfort zone summary
  const comfortTemps = forecast.filter((d) => d.y >= 18 && d.y <= 26);
  const comfortPercentage = ((comfortTemps.length / forecast.length) * 100).toFixed(1);

  const data = {
    labels,
    datasets: [
      {
        label: "Température prévue (°C)",
        data: forecast.map((d) => d.y),
        borderColor: "#38bdf8", // sky-400
        backgroundColor: "rgba(56,189,248,0.15)", // sky-400/15
        tension: 0.35,
        fill: true,
        pointBackgroundColor: forecast.map((d) => getPointColor(d.y)),
        pointRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const, labels: { color: "#fff" } },
      title: {
        display: true,
        text: "ISS Temperature Forecast 🚀",
        color: "#fff",
        font: { size: 20, weight: "bold" },
      },
      tooltip: {
        backgroundColor: "#18181b",
        titleColor: "#38bdf8",
        bodyColor: "#fff",
        borderColor: "#6366f1",
        borderWidth: 1,
        callbacks: {
          label: function (context: any) {
            const temp = context.raw;
            return [
              `🌡️ Température : ${temp}°C`,
              getComfortInfo(temp),
              temp >= 18 && temp <= 26
                ? "🌿 Within comfort zone — metabolism at peak efficiency."
                : "",
            ].filter(Boolean);
          },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#c7d2fe", maxRotation: 45, minRotation: 45 },
        grid: { color: "rgba(139,92,246,0.10)" },
      },
      y: {
        title: { display: true, text: "Température (°C)", color: "#fff" },
        ticks: { color: "#c7d2fe" },
        grid: { color: "rgba(139,92,246,0.10)" },
      },
    },
  };

  return (
    <div className="relative min-h-[400px] flex items-center justify-center">
      <StarryBackground />
      <div className="relative z-10 w-full max-w-2xl mx-auto p-6 bg-black/80 rounded-2xl shadow-xl border border-blue-900 text-white">
        <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          🌡️ ISS Temperature Forecast — Mission Bioclimatique
        </h2>
        <Line data={data} options={options} />

        {/* Comfort zone summary */}
        <div className="mt-6 text-center">
          {comfortTemps.length > 0 ? (
            <div className="p-4 bg-purple-900/60 border border-purple-700 rounded-lg text-purple-200">
              <strong>{comfortPercentage}%</strong> of upcoming readings fall within the
              <span className="font-semibold"> optimal comfort range (18–26°C)</span>.
              <br />
              Conditions are stable — ideal for biological performance and system efficiency.
            </div>
          ) : (
            <div className="p-4 bg-pink-900/60 border border-pink-700 rounded-lg text-pink-200">
              No data points in the 18–26°C comfort zone.
              Thermal conditions may affect human or biological activity.
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-sm text-gray-300 italic">
          “18°C to 26°C — where the body thrives, focus sharpens, and performance peaks.”
        </p>
      </div>
    </div>
  );
};

export default TemperatureForecast;