import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";   // ✅ IMPORTANT

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="brand">OpsMind AI</div>

      <div className="nav-right">
        {role && <span className="role-badge">{role.toUpperCase()}</span>}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
