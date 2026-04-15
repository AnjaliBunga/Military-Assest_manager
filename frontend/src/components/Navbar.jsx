import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGaugeHigh,
  faRightLeft,
  faBoxOpen,
  faClipboardList,
  faRightFromBracket,
  faShieldHalved,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const links = [
    { to: "/", label: "Dashboard", icon: faGaugeHigh, roles: ["Admin", "Commander", "Logistics"] },
    { to: "/purchases", label: "Purchases", icon: faBoxOpen, roles: ["Admin"] },
    { to: "/transfers", label: "Transfers", icon: faRightLeft, roles: ["Admin", "Logistics"] },
    { to: "/assignments", label: "Assignments", icon: faClipboardList, roles: ["Admin", "Logistics"] },
  ].filter((link) => link.roles.includes(user.role));

  return (
    <nav className="navbar">
      <div className="brand">
        <FontAwesomeIcon icon={faShieldHalved} className="fa-icon" />
        Military Asset Management
      </div>
      <div className="nav-links">
        {links.map((link) => (
          <Link key={link.to} className={location.pathname === link.to ? "active-link" : ""} to={link.to}>
            <FontAwesomeIcon icon={link.icon} className="fa-icon" />
            {link.label}
          </Link>
        ))}
      </div>
      <div className="nav-user">
        <span>
          <FontAwesomeIcon icon={faUser} className="fa-icon" />
          {user.name} ({user.role}) - {user.base}
        </span>
        <button className="outline-btn" onClick={logout}>
          <FontAwesomeIcon icon={faRightFromBracket} className="fa-icon" />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
