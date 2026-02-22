import { useState } from "react";
import carsData from "../data/carsData";
import CarList from "../components/CarList";
import SearchBar from "../components/SearchBar";

function Home() {
  const [search, setSearch] = useState("");

  const filteredCars = carsData.filter((car) =>
    car.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <CarList cars={filteredCars} />
    </div>
  );
}

export default Home;