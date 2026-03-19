import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

const ChartView = ({ hourly }) => {
  const temps = hourly.temperature_2m.slice(0, 12);

  const data = {
    labels: temps.map((_, i) => `${i}h`),
    datasets: [
      {
        label: "Temperature (°C)",
        data: temps,
      }
    ]
  };

  return (
  <div className="chart-container">
    <h3>temperature chart</h3>
    <Line data={data} />
  </div>
);
};

export default ChartView;