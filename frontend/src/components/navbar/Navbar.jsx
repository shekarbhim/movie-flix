import { useEffect, useState } from "react";
import "./Navbar.css";
import UserDropdown from "./userDropdown";

const Navbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <nav className="navbar-container d-flex align-items-center">
      {/* Left: Brand */}
      <div className="brand-name">
        <h4 className="mb-0">Movie Flix</h4>
      </div>

      {/* Spacer */}
      <div className="flex-grow-1" />

      {/* Right: User avatar + dropdown */}
      <div className="user-section d-flex align-items-center">
        {/* Avatar Logic */}
        {user?.profile ? (
          <img src={user.profile} alt="profile" className="avatar-image" />
        ) : (
          <div className="avatar-circle">
            {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
          </div>
        )}

        {/* Username + dropdown */}
        <UserDropdown user={user} />
      </div>
    </nav>
  );
};

export default Navbar;
