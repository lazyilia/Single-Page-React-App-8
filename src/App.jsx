import { useEffect, useState, useRef } from "react";

export default function App() {
  const [country, setCountry] = useState("");
  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const inputRef = useRef();
  useEffect(function () {
    async function getCountry() {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,population,region,cca3,cca2"
        );
        if (!res.ok) throw new Error("Failed to fetch country data.");
        const data = await res.json();
        setCountries(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getCountry();
  }, []);

  useEffect(function () {
    inputRef.current.focus();
  }, []);
  const filteredCountries = countries.filter((c) =>
    c.name.common.toLowerCase().includes(country.toLowerCase())
  );
  return (
    <>
      <div>
        <h1 className="title">Search The Country</h1>
        <input
          className="inputField"
          placeholder="Name of the country..."
          type="text"
          onChange={(e) => setCountry(e.target.value)}
          value={country}
          ref={inputRef}
        />
      </div>

      {loading && (
        <p className="loadingText" style={{ color: "gray" }}>
          Loading...
        </p>
      )}
      {error && (
        <p className="errorText" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {!loading && !error && country !== "" && (
        <>
          {filteredCountries.length === 0 && country !== "" ? (
            <p className="warningText" style={{ color: "orange" }}>
              No country found with that name.
            </p>
          ) : (
            <ul className="countryList">
              {filteredCountries.map((c, index) => (
                <li key={c.cca3 || c.cca2 || index} className="countryItem">
                  <img
                    src={c.flags.png}
                    alt={c.name.common}
                    width="40"
                    style={{ verticalAlign: "middle" }}
                    className="flagImg"
                  />
                  <strong className="countryName">{c.name.common}</strong>
                  <p className="countryInfo">
                    👥 Population:{" "}
                    {c.population ? c.population.toLocaleString() : "Unknown"}
                  </p>
                  <p className="countryInfo">
                    🌍 Region: {c.region || "Unknown"}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
