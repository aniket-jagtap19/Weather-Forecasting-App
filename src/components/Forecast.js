const Forecast = ({ daily }) => {
  const temps = daily.temperature_2m_max;

  return (
    <div>
      <h3> This week forecast</h3>
      <div className="forecast">
        {temps.slice(0, 7).map((temp, index) => (
          <div key={index} className="forecast-item">
            <p>Day {index + 1}</p>
            <h4>{temp}°C</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;