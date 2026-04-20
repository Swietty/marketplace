import { Link } from "react-router-dom";
import "./Navbar.css";

// Navigation bar component
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/">Home</Link>        
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
   </nav>
  );
}

export default Navbar;
