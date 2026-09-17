import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export function DoughnutChart({ data }) {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 16,
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: "circle",
          font: {
            size: 11,
            weight: "500",
          },
        },
      },
      tooltip: {
        padding: 10,
        cornerRadius: 6,
      },
    },
  };

  return (
    <div style={{ padding: "16px", height: "300px", position: "relative" }}>
      <Doughnut data={data} options={options} />
    </div>
  );
}