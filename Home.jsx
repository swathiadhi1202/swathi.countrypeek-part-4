import { useState } from "react";
import FilterBar from "../components/FilterBar";
import CountryCard from "../components/CountryCard";

const Home = ({ countries }) => {
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("");

  const filtered = countries.filter((c) =>
    region ? c.region === region : true
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "population") return b.population - a.population;
    return 0;
  });

  return (
    <div>
      <FilterBar region={region} setRegion={setRegion} sort={sort} setSort={setSort} />
      <div className="cards">
        {sorted.map((country) => (
          <CountryCard key={country.name} country={country} />
        ))}
      </div>
    </div>
  );
};

export default Home;
