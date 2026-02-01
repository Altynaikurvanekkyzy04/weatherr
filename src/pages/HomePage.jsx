import CityCard from "../components/CityCard";
import SearchBar from "../components/SearchBar";

const cities = [
  { name: "Ош", query: "Osh Kyrgyzstan" },
  { name: "Бишкек", query: "Bishkek" },
  { name: "Ысык-Көл", query: "Issyk-Kul" },
  { name: "Лондон", query: "London" },
  { name: "Нью-Йорк", query: "New York" }
];

export default function HomePage() {
  return (
    <div className="container py-5">

      <div className="text-center mb-4">
        <h1 className="fw-bold">🌤 Прогноз погоды</h1>
        <p className="text-muted">
          Найдите любой город или выберите из списка
        </p>
      </div>
      <SearchBar />
      <br />
      <div className="row g-4 justify-content-center">
        {cities.map(city => (
          <div key={city.query} className="col-lg-3 col-md-4 col-sm-6">
            <CityCard city={city} />
          </div>
        ))}
      </div>

    </div>
  );
}
