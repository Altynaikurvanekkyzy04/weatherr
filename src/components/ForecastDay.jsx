export default function ForecastDay({ day }) {
  return (
    <div className="col-md-3 col-sm-6 mb-3">
      <div className="card text-center shadow-sm h-100">
        <div className="card-body">
          <h6>
            {new Date(day.date).toLocaleDateString("ru-RU", {
              weekday: "short",
              day: "numeric",
              month: "short"
            })}
          </h6>

          <img src={day.day.condition.icon} alt="weather" />

          <p className="mb-1">{day.day.condition.text}</p>

          <strong>
            {day.day.maxtemp_c}° / {day.day.mintemp_c}°
          </strong>

          <div className="small text-muted mt-2">
            💧 {day.day.avghumidity}% <br />
            💨 {day.day.maxwind_kph} км/ч
          </div>
        </div>
      </div>
    </div>
  );
}
