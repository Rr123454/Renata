const ctx = document.getElementById("tractionChart");

if (ctx && window.Chart) {
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Q2 2026", "Q3 2026", "Q4 2026", "Q1 2027"],
      datasets: [
        {
          label: "Milestone Completion (%)",
          data: [18, 46, 71, 100],
          borderColor: "#6de6ff",
          backgroundColor: "rgba(109, 230, 255, 0.25)",
          fill: true,
          tension: 0.35
        },
        {
          label: "Investor Pipeline",
          data: [5, 14, 23, 34],
          borderColor: "#8a8cff",
          backgroundColor: "rgba(138, 140, 255, 0.16)",
          fill: true,
          tension: 0.35
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: "#ecf3ff"
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: "#b7c2d6"
          },
          grid: {
            color: "rgba(255,255,255,0.08)"
          }
        },
        y: {
          ticks: {
            color: "#b7c2d6"
          },
          grid: {
            color: "rgba(255,255,255,0.08)"
          }
        }
      }
    }
  });
}
