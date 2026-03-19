import axios from "axios";

//const API_KEY = "";
export const fetchWeather = async (lat, lon) => {
  const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  
const res = await axios.get(
  `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m&daily=temperature_2m_max`
);
  localStorage.setItem("weatherData", JSON.stringify(res.data));
  return res.data;
};
export const getCachedWeather = () => {
  const data = localStorage.getItem("weatherData");
  return data ? JSON.parse(data) : null;
};