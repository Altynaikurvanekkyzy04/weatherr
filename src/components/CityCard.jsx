import { Link } from "react-router-dom";

export default function CityCard({ city }) {
  return (
    <div className="card h-100 shadow-sm border-0 city-card">
      <div className="card-body text-center">

        <h4 className="fw-semibold">{city.name}</h4>
        <p className="text-muted small">
          Посмотреть погоду и прогноз
        </p>

        <Link
          to={`/city/${encodeURIComponent(city.query)}`}
          className="btn btn-primary mt-3"
        >
          🌦 Смотреть
        </Link>

      </div>
    </div>
  );
}
