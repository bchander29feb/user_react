import { useState } from "react";
import { data } from "../data/data";

const Cascading = () => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Country → States
  const states =
    data.countries.find((c) => c.name === selectedCountry)?.states || [];

  // State → Cities
  const cities = states.find((s) => s.name === selectedState)?.cities || [];

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {/* COUNTRY */}
      <select
        value={selectedCountry}
        onChange={(e) => {
          setSelectedCountry(e.target.value);
          setSelectedState("");
          setSelectedCity("");
        }}
      >
        <option value="">Select Country</option>

        {data.countries.map((c) => (
          <option key={c.id} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>

      {/* STATE */}
      <select
        value={selectedState}
        onChange={(e) => {
          setSelectedState(e.target.value);
          setSelectedCity("");
        }}
        disabled={!selectedCountry}
      >
        <option value="">Select State</option>

        {states.map((s) => (
          <option key={s.id} value={s.name}>
            {s.name}
          </option>
        ))}
      </select>

      {/* CITY */}
      <select
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.target.value)}
        disabled={!selectedState}
      >
        <option value="">Select City</option>

        {cities.map((c, i) => (
          <option key={i} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Cascading;
