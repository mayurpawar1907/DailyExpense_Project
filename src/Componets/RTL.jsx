// src/pages/ExpenseGraphPage.jsx
import React, { useState, useEffect } from "react";
import Sidebar from "../Componets/Sidebar";
import { motion } from "framer-motion";
import Chart from "react-apexcharts";

function ExpenseGraphPage() {
  const [chartData, setChartData] = useState([]);
  const [chartOptions, setChartOptions] = useState({});
  const [selectedRange, setSelectedRange] = useState("WEEK");

  const weekDays = ["MON", "TUE", "WED", "THR", "FRI", "SAT", "SUN"];
  const monthDays = ["WK1", "WK2", "WK3", "WK4"];
  const yearMonths = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  useEffect(() => {
    // Sample data
    let data = [];
    let categories = [];

    if (selectedRange === "WEEK") {
      data = [
        { name: "Current Week", data: [800, 300, 500, 700, 900, 1200, 1300] },
        { name: "Last Week", data: [600, 400, 450, 500, 700, 900, 1000] }
      ];
      categories = weekDays;
    } else if (selectedRange === "MONTH") {
      data = [
        { name: "This Month", data: [3000, 4200, 3800, 4600] },
        { name: "Last Month", data: [2800, 3900, 3500, 4000] }
      ];
      categories = monthDays;
    } else if (selectedRange === "YEAR") {
      data = [
        { name: "This Year", data: [5000, 6000, 7500, 8000, 8500, 9000, 9500, 10000, 10500, 11000, 11500, 12000] },
        { name: "Last Year", data: [4000, 5000, 6000, 6200, 7000, 7500, 8000, 8500, 9000, 9500, 9700, 10000] }
      ];
      categories = yearMonths;
    }

    setChartData(data);
    setChartOptions({
      chart: {
        type: "area",
        height: 350,
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      colors: ["#FFA500", "#888888"],
      stroke: {
        curve: "smooth",
        width: 3
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "dark",
          type: "vertical",
          shadeIntensity: 0.2,
          opacityFrom: 0.5,
          opacityTo: 0
        }
      },
      markers: {
        size: 5,
        colors: ["#FFA500", "#888888"],
        strokeColors: "#1F2937",
        hover: { size: 7 }
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: categories,
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "13px"
          }
        }
      },
      yaxis: {
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "12px"
          },
          formatter: val => `₹${val}`
        }
      },
      tooltip: {
        theme: "dark",
        y: {
          formatter: val => `₹${val}`
        }
      },
      legend: {
        show: false
      },
      grid: {
        borderColor: "#374151",
        strokeDashArray: 4
      },
      theme: {
        mode: "dark"
      }
    });
  }, [selectedRange]);

  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-white mb-2"
        >
          📈 Expense Overview
        </motion.h1>

        

        {/* Range Selector */}
        <div className="flex justify-end items-center text-white mb-4 space-x-2">
          {["YEAR", "MONTH", "WEEK"].map(range => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`px-4 py-1 rounded-full text-sm font-semibold ${
                selectedRange === range
                  ? "bg-orange-500 text-black"
                  : "bg-gray-700 text-white"
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900 rounded-2xl shadow-xl p-6"
        >
          <Chart
            options={chartOptions}
            series={chartData}
            type="area"
            height={350}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default ExpenseGraphPage;
