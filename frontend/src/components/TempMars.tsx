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

interface MarsTempItem {
  ds: string;
  y: number;
}

const TempMars: React.FC = () => {
  const [marsTemp, setMarsTemp] = useState<MarsTempItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMarsTemp = async () => {
      try {
        const response = await axios.get<MarsTempItem[]>(
          "http://127.0.0.1:5000/mars"
        );
        setMarsTemp(response.data);
      } catch (err) {
        setError("❌ Impossible de charger les données martiennes. Vérifiez que Flask est lancé.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMarsTemp();
  }, []);

  if (loading) return <p className="text-white">Chargement des températures martiennes...</p>;
  if (error) return <p className="text-white">{error}</p>;
  if (marsTemp.length === 0) return <p className="text-white">Aucune donnée disponible pour Mars.</p>;

  const labels = marsTemp.map((d) => d.ds);

  // Helper: color by "danger" level (bleu/violet/rose)
  const getPointColor = (temp: number) => {
    if (temp > -30) return "#a78bfa"; // violet-400
    if (temp > -80) return "#38bdf8"; // sky-400
    if (temp > -120) return "#f472b6"; // pink-400
    return "#fff"; // white for extreme
  };

  const getInfo = (temp: number) => {
    if (temp > -30)
      return "Unusual Martian warmth — rare, but still cold for humans.";
    if (temp > -80)
      return "Cold zone: equipment operates in endurance mode.";
    if (temp > -120)
      return "Critical cold: most systems in standby or powered down.";
    return "Lethal cold: electronics at failure threshold.";
  };

  // Compute safe equipment operation window (-80°C to -30°C)
  const safeTemps = marsTemp.filter((d) => d.y >= -80 && d.y <= -30);
  const safePercentage = ((safeTemps.length / marsTemp.length) * 100).toFixed(1);

  const data = {
    labels,
    datasets: [
      {
        label: "Température sur Mars (°C)",
        data: marsTemp.map((d) => d.y),
        borderColor: "#a78bfa", // violet-400
        backgroundColor: "rgba(168,139,250,0.15)", // violet-400/15
        fill: true,
        tension: 0.35,
        pointRadius: 6,
        pointBackgroundColor: marsTemp.map((d) => getPointColor(d.y)),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const, labels: { color: "#fff" } },
      title: {
        display: true,
        text: "Mars Temperature Forecast 🪐",
        color: "#fff",
        font: { size: 20, weight: "bold" },
      },
      tooltip: {
        backgroundColor: "#18181b",
        titleColor: "#a78bfa",
        bodyColor: "#fff",
        borderColor: "#6366f1",
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: function (context: any) {
            const temp = context.raw;
            return [
              `🌡️ Température : ${temp}°C`,
              getInfo(temp),
              temp >= -80 && temp <= -30
                ? "🧠 Within equipment endurance zone — instruments stable."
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
        ticks: { color: "#c7d2fe" },
        title: { display: true, text: "Température (°C)", color: "#fff" },
        grid: { color: "rgba(139,92,246,0.10)" },
      },
    },
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center">
      <StarryBackground />
      <div className="relative z-10 w-full max-w-2xl mx-auto p-6 bg-black/80 rounded-2xl shadow-xl border border-purple-900 text-white">
        <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Mars Temperature Forecast — Space Engineering
        </h2>

        <Line data={data} options={options} />

        {/* Summary block */}
        <div className="mt-6 text-center">
          {safeTemps.length > 0 ? (
            <div className="p-4 bg-purple-900/60 border border-purple-700 rounded-lg text-purple-200">
              <strong>{safePercentage}%</strong> of readings fall within the
              <span className="font-semibold"> operational endurance zone (-80°C to -30°C)</span>.
              <br />
              Systems remain stable for scientific observation — monitoring continues.
            </div>
          ) : (
            <div className="p-4 bg-pink-900/60 border border-pink-700 rounded-lg text-pink-200">
              No data points in the -80°C to -30°C range.  
              Extreme cold detected — critical for electronics and rover mobility.
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-sm text-gray-300 italic">
          “-80°C to -30°C — the fragile window where science still functions on Mars.”
        </p>
      </div>
    </div>
  );
};

export default TempMars;