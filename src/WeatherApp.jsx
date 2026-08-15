import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feelslike: 13.97,
    temp: 14.05,
    tempMax: 14.05,
    tempMin: 14.05,
    humidity: 94,
    weather: "mist",
  });

  let updateIfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>
        Weather App by <i>Hritik</i>
      </h2>
      <SearchBox updateIfo={updateIfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
