import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useClickOutside from "../../hooks/useClickOutside"; // ⬅️ import hook
import "./UserDropdown.css";

const UserDropdown = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  useClickOutside(dropdownRef, () => setOpen(false));

  const options = ["View Profile", "Edit Profile", "Profile Setting", "Logout"];

  const handleSelect = (item) => {
    setOpen(false);

    if (item === "Logout") {
      const confirmLogout = window.confirm("Are you sure you want to logout?");
      if (confirmLogout) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login");
      }
      return;
    }

    if (item === "View Profile") navigate("/dashboard/profile");
    if (item === "Edit Profile") navigate("/edit-profile");
    if (item === "Profile Setting") navigate("/settings");
  };

  return (
    <div className="user-dropdown-container" ref={dropdownRef}>
      {/* Dropdown Header */}
      <div className="user-dropdown-header" onClick={() => setOpen(!open)}>
        <span>{user?.fullname || "User"}</span>
        <img
          src="/src/assets/icons/dropdown.svg"
          className={open ? "arrow rotate" : "arrow"}
          alt="dropdown"
        />
      </div>

      {/* Dropdown Menu */}
      {open && (
        <div className="user-dropdown-menu">
          {options.map((item) => (
            <div
              key={item}
              className="menu-item"
              onClick={() => handleSelect(item)}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDropdown;
