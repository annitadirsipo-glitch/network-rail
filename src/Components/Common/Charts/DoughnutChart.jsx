// ...existing code...
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { color } from "chart.js/helpers";
import { Doughnut } from "react-chartjs-2";
import { useUserCapabilities } from "../../../auth.capabilities";

ChartJS.register(ArcElement, Tooltip, Legend);

const centerText = {
  id: "centerText",
  beforeDraw(chart) {
    const { width, height, ctx } = chart;
    ctx.restore();
    const fontSize = "15px";
    ctx.font = `${fontSize}rem Inter`;
    ctx.textBaseline = "middle";

    const text = "4,258";
    const text2 = "Document";

    // Position
    const textX = Math.round(width / 2) - 10;
    const textY = Math.round(height / 2.85) - 10;

    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";

    ctx.fillText(text, textX, textY + 10);
    ctx.fillText(text2, textX, textY + 35);

    ctx.save();
  },
};

const optionsFunc = (filterPosition = "bottom") => {
  return {
    // make the ring thinner by increasing cutout (percent or px)
    cutout: "70%", // try 70-85% to get a slimmer ring
    // or use innerRadius / radius for pixel control in Chart.js v4
    innerRadius: 60,
    radius: 90,
    responsive: true,
    maintainAspectRatio: false,

    layout: {
      padding: {
        right: 10, // give extra room for the right-side legend
      },
    },

    plugins: {
      legend: {
        position: filterPosition, // show filters (legend) on the right
        align: "center",
        labels: {
          boxWidth: 12,
          padding: 24,
          color: "#fff",
          font: {
            size: 14,
            weight: "500",
          },
          generateLabels(chart) {
            const { data } = chart;
            const dataset = data.datasets[0];
            return data.labels.map((label, i) => {
              const value = dataset.data[i];
              const color = dataset.backgroundColor[i];
              return {
                text: `${label} ${value}%`,
                fillStyle: color,
                strokeStyle: color,
                font: {
                  size: 14,
                  weight: "600",
                },
                fontColor: "#fff",
                color: "#fff",
                pointStyle: "circle",
                hidden:
                  Number.isNaN(dataset.data[i]) ||
                  chart.getDatasetMeta(0).data[i].hidden,
                index: i,
              };
            });
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };
};

const data = {
  labels: ["Expired", "Active", "Pending"],
  datasets: [
    {
      label: "# of Votes",
      data: [30, 40, 30],
      backgroundColor: [
        "rgba(255, 99, 132)",
        "rgba(54, 162, 235)",
        "rgba(255, 206, 86)",
      ],
      borderColor: [
        "rgba(255, 99, 132)",
        "rgba(54, 162, 235)",
        "rgba(255, 206, 86)",
      ],
      borderWidth: 1,
    },
  ],
};

const DoughnutChart = ({ width = 370, height = 200, filterPosition }) => {
  const { hasAdminRights, hasInternalUserRights } = useUserCapabilities();

  return (
    <>
      {" "}
      {hasAdminRights && (
        <div
          style={{
            width,
            height,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: "7em",
          }}
        >
          <Doughnut data={data} options={optionsFunc(filterPosition)} />
        </div>
      )}
      {hasInternalUserRights && (
        <Doughnut
          data={data}
          options={optionsFunc("bottom")}
          plugins={[centerText]}
        />
      )}
    </>
  );
};
export default DoughnutChart;
// ...existing code...
