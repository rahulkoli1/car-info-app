import CarCard from "./CarCard";

function CarList({ cars }) {
  return (
    <div className="car-container">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

export default CarList;