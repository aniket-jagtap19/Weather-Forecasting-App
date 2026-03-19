import { useEffect, useState } from "react";
import { fetchWeather, getCachedWeather } from "../services/api";
import Forecast from "./Forecast";
import ChartView from "./ChartView";

const Weather = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetchWeather(
            pos.coords.latitude,
            pos.coords.longitude
          );
          setData(res);
        } catch (err) {
          console.log("Offline mode activated");
          const cached = getCachedWeather();
          if (cached) setData(cached);
        }
      },
      () => {
        const cached = getCachedWeather();
        if (cached) setData(cached);
      }
    );
  }, []);
  if (!data) return <h2>Loading...soon..</h2>;
  return (
  <div>
    <div className="card">
      <h2>{data.current_weather.temperature}°C</h2>
      <p>current weather (on your location)</p>
    </div>

    <div className="card">
      <ChartView hourly={data.hourly} />
    </div>

    <div className="card">
      <Forecast daily={data.daily} />
    </div>
  </div>
);
};

export default Weather;