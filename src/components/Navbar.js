import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Car Info</h2>
      <Link to="/">Home</Link>
    </nav>
  );
}

export default Navbar;