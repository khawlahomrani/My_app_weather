
import React from "react";
import '../style/card.css';
import '../style/Weather.css';



function WeatherCard({ city = "—", temperature = null, icon = null }) {
  const tempText = typeof temperature === "number" ? `${temperature} °C` : (temperature ?? "N/A");

  return (
    <div className="weather-card">
      <h3>{city}</h3>
      <p className="weather-temp">{tempText}</p>
      {icon ? (

        <img src={icon} alt="icon météo" />     ) : (
        <div className="weather-icon-placeholder" aria-hidden="true" />
      )}
    </div>
  );
}

export default WeatherCard;


