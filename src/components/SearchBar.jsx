import { useEffect, useState } from "react";
import { searchCity } from "../api/weatherApi";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(() => {
      searchCity(query).then(res => {
        setResults(res.data);
      });
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  const handleSelect = (city) => {
    navigate(`/city/${encodeURIComponent(city.name)}`);
    setQuery("");
    setResults([]);
  };

  return (
    <div className="position-relative mb-4">
      <input
        type="text"
        className="form-control form-control-lg"
        placeholder="🔍 Введите город..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {results.length > 0 && (
        <ul className="list-group position-absolute w-100 shadow">
          {results.map((city) => (
            <li
              key={`${city.name}-${city.lat}`}
              className="list-group-item list-group-item-action"
              onClick={() => handleSelect(city)}
              style={{ cursor: "pointer" }}
            >
              {city.name}, {city.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
