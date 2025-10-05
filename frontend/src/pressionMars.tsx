import React, { useState, useEffect } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface MarsMonthlyData {
  month: string;
  average_pressure: number;
}

const PressionMars: React.FC = () => {
  const [marsData, setMarsData] = useState<MarsMonthlyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<MarsMonthlyData[]>(
          "http://127.0.0.1:5000/api/pression_mars"
        );
        setMarsData(response.data);
      } catch (err) {
        setError(
          "Failed to load data. Please ensure the Flask backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[40vh] bg-transparent">
        <p className="text-xl text-gray-300">Loading data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[40vh] bg-transparent">
        <p className="text-xl text-red-400">{error}</p>
      </div>
    );
  }

  if (marsData.length === 0) {
    return <p className="text-center mt-10 text-gray-300">No data available.</p>;
  }

  // --- Prepare data for the chart ---
  const labels = marsData.map((d) => d.month);
  const averagePressures = marsData.map((d) => d.average_pressure);

  const minPressure = Math.min(...averagePressures);
  const maxPressure = Math.max(...averagePressures);

  const data = {
    labels,
    datasets: [
      {
        label: "Average Atmospheric Pressure on Mars (Pa)",
        data: averagePressures,
        backgroundColor: "rgba(236,72,153,0.7)", // rose-500
        borderColor: "rgba(139,92,246,1)", // violet-500
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: "rgba(59,130,246,0.8)", // blue-500
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "#fff",
          font: { size: 16, weight: "bold" },
        },
      },
      title: {
        display: true,
        text: "Monthly Average Atmospheric Pressure on Mars",
        color: "#fff",
        font: { size: 22, weight: "bold" },
      },
      tooltip: {
        backgroundColor: "#18181b",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#6366f1",
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: "Average Pressure (Pascals)",
          color: "#fff",
          font: { size: 16 },
        },
        ticks: { color: "#c7d2fe" },
        grid: { color: "rgba(139,92,246,0.1)" },
      },
      x: {
        title: {
          display: true,
          text: "Month",
          color: "#fff",
          font: { size: 16 },
        },
        ticks: { color: "#c7d2fe" },
        grid: { color: "rgba(139,92,246,0.1)" },
      },
    },
  };

  return (
    <div className="relative z-10 min-h-[80vh] bg-transparent flex items-center justify-center p-4">
      <div className="w-full max-w-5xl mx-auto bg-black/80 rounded-2xl shadow-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 border border-purple-900">
        {/* --- Chart Section --- */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Atmospheric Pressure on Mars 🪐
          </h2>
          <Bar data={data} options={options} />
        </div>

        {/* --- Info Cards --- */}
        <div className="flex flex-col gap-6 justify-center items-center md:w-64 w-full">
          <div className="bg-pink-900/60 border border-pink-700 rounded-lg shadow p-6 w-full text-center">
            <div className="text-sm text-pink-200 mb-2 font-semibold">
              Lowest Monthly Average
            </div>
            <div className="text-3xl font-bold text-pink-300">
              {minPressure.toFixed(2)} Pa
            </div>
          </div>

          <div className="bg-blue-900/60 border border-blue-700 rounded-lg shadow p-6 w-full text-center">
            <div className="text-sm text-blue-200 mb-2 font-semibold">
              Highest Monthly Average
            </div>
            <div className="text-3xl font-bold text-blue-300">
              {maxPressure.toFixed(2)} Pa
            </div>
          </div>

          <div className="bg-purple-900/60 border border-purple-700 rounded-lg shadow p-6 w-full text-center">
            <div className="text-sm text-purple-200 mb-2 font-semibold">
              Fun Fact
            </div>
            <p className="text-md text-purple-100 font-medium">
              The atmospheric pressure on Mars is about 100 times lower than on Earth —
              that’s why liquid water can’t exist on its surface!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PressionMars;
