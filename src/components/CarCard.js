import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="card">
      <img src={car.image} alt={car.model} />
      <h3>{car.brand} {car.model}</h3>
      <p>Price: {car.price}</p>
      <p>Fuel: {car.fuel}</p>
      <Link to={`/car/${car.id}`}>View Details</Link>
    </div>
  );
}

export default CarCard;