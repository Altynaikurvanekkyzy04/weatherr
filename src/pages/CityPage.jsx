import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getForecastByCity } from "../api/weatherApi";
import ForecastDay from "../components/ForecastDay";

export default function CityPage() {
  const { name } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getForecastByCity(name)
      .then(res => setData(res.data))
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) {
    return <div className="text-center mt-5">Загрузка...</div>;
  }

  const { location, current, forecast } = data;

  return (
    <div className="container">
      <div className="card shadow p-4 mb-4">
        <h3>{location.name}, {location.country}</h3>

        <div className="d-flex align-items-center">
          <img src={current.condition.icon} alt="" />
          <h2 className="ms-2">{current.temp_c}°C</h2>
        </div>

        <p>{current.condition.text}</p>

        <div className="row">
          <div className="col">Ощущается: {current.feelslike_c}°C</div>
          <div className="col">Влажность: {current.humidity}%</div>
          <div className="col">Ветер: {current.wind_kph} км/ч</div>
        </div>
      </div>
      <h4 className="mb-3">Прогноз на 7 дней</h4>
      <div className="row">
        {forecast.forecastday.map(day => (
          <ForecastDay key={day.date} day={day} />
        ))}
      </div>
    </div>
  );
}
