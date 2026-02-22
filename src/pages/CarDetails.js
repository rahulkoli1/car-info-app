import { useParams } from "react-router-dom";
import carsData from "../data/carsData";

function CarDetails() {
  const { id } = useParams();
  const car = carsData.find((c) => c.id === parseInt(id));

  return (
    <div className="details">
      <img src={car.image} alt={car.model} />
      <h2>{car.brand} {car.model}</h2>
      <p>Price: {car.price}</p>
      <p>Fuel: {car.fuel}</p>
      <p>Engine: {car.engine}</p>
      <p>Mileage: {car.mileage}</p>
    </div>
  );
}

export default CarDetails;