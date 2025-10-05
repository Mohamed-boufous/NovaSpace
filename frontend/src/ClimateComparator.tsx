// src/ClimateComparator.tsx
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface TelemetryData {
  date: string;
  Temp_degC_Ground: number;
  RH_percent_Ground: number;
  Temp_degC_ISS: number;
  RH_percent_ISS: number;
}

const ClimateComparator: React.FC = () => {
  const [telemetryData, setTelemetryData] = useState<TelemetryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<TelemetryData[]>(
          "http://127.0.0.1:5000/api/telemetry"
        );
        setTelemetryData(response.data);
      } catch (err) {
        setError(
          "Failed to load data. Please make sure the Flask backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <p className="text-xl text-gray-600">Loading data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-50">
        <p className="text-xl text-red-600">{error}</p>
      </div>
    );
  }

  if (telemetryData.length === 0) {
    return <p className="text-center mt-10">No data available.</p>;
  }

  // --- Prepare chart data ---
  const labels = telemetryData.map((d) =>
    new Date(d.date).toLocaleDateString()
  );
  const issHumidity = telemetryData.map((d) => d.RH_percent_ISS);

  const minHumidity = Math.min(...issHumidity);
  const maxHumidity = Math.max(...issHumidity);

  // --- Color each point depending on humidity zone ---
  const pointColors = issHumidity.map((h) => {
    if (h < 40) return "rgba(0, 38, 255, 1)"; // 🟠 too dry
    if (h > 60) return "rgba(255,0,0,1)"; // 🔴 too humid
    return "rgba(100, 235, 37, 1)"; // 🔵 ideal
  });

  const data = {
    labels,
    datasets: [
      {
        label: "ISS Humidity (%)",
        data: issHumidity,
        borderColor: (ctx: any) => {
          const firstValue = ctx.chart.data.datasets[0].data[ctx.p0DataIndex];
          if (firstValue < 40) return "rgba(255,165,0,1)";
          if (firstValue > 60) return "rgba(255,0,0,1)";
          return "rgba(37,99,235,1)";
        },
        backgroundColor: "rgba(37,99,235,0.2)",
        pointBackgroundColor: pointColors,
        pointBorderColor: pointColors,
        borderWidth: 2,
        tension: 0.3,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "ISS Humidity Evolution (%)",
      },
      tooltip: {
        callbacks: {
          afterBody: (context: any) => {
            const h = context[0].parsed.y;
            if (h < 40)
              return "⚠️ Too dry: may cause skin irritation or dry eyes.";
            if (h > 60)
              return "⚠️ Too humid: risk of mold and bacterial growth.";
            return "✅ Ideal humidity zone.";
          },
        },
      },
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        title: {
          display: true,
          text: "Humidity (%)",
        },
      },
    },
  };

  return (
    <div className="relative z-10 bg-transparent min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-5xl mx-auto bg-black/80 rounded-xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row gap-8 border border-purple-900">
        {/* --- Chart Section --- */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            ISS Humidity Evolution 🛰️
          </h2>
          <Line data={data} options={options} />
        </div>

        {/* --- Cards Section --- */}
        <div className="flex flex-col gap-6 justify-center items-center md:w-64 w-full">
          <div className="bg-blue-50 border border-blue-200 rounded-lg shadow p-6 w-full text-center">
            <div className="text-sm text-gray-500 mb-2 font-semibold">
              Minimum Humidity
            </div>
            <div className="text-3xl font-bold text-blue-700">
              {minHumidity.toFixed(1)}%
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg shadow p-6 w-full text-center">
            <div className="text-sm text-gray-500 mb-2 font-semibold">
              Maximum Humidity
            </div>
            <div className="text-3xl font-bold text-yellow-600">
              {maxHumidity.toFixed(1)}%
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg shadow p-6 w-full text-center">
            <div className="text-sm text-gray-500 mb-2 font-semibold">
              Relationship
            </div>
            <p className="text-md text-green-700 font-medium">
              As temperature rises, relative humidity decreases — an inverse
              relationship.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClimateComparator;
