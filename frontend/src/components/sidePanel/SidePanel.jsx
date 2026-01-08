import { useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import ActivityDropdown from "./ActivityDropdown";
import SidebarToggle from "./SidebarToggle";
import dashboardIcon from "../../assets/icons/dashboard.svg";
import moviesIcon from "../../assets/icons/movies.svg";
import webSeriesIcon from "../../assets/icons/webseries.svg";
import activityIcon from "../../assets/icons/activity.svg";
import settingsIcon from "../../assets/icons/settings.svg";
import logoutIcon from "../../assets/icons/logout.svg";
import useClickOutside from "../../hooks/useClickOutside";
import { useNavigate } from "react-router-dom";

import "./SidePanel.css";
import "./SidebarToggle.css";

const SidePanel = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);
  const closeDropdown = () => setDropdownOpen(false);

  const activityRef = useRef(null);

  useClickOutside(activityRef, () => {
    if (dropdownOpen) closeDropdown();
  });

  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  return (
    <aside className={`sidepanel ${collapsed ? "collapsed" : ""}`}>
      <div className="sidepanel-top">
        <SidebarToggle collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>

      <ul className="menu-section">
        <li className="item-list">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              isActive ? "item-link active" : "item-link"
            }
          >
            <img src={dashboardIcon} alt="Dashboard" className="sidebar-icon" />
            <span className="link-text">Dashboard</span>
          </NavLink>
        </li>

        <li className="item-list">
          <NavLink
            to="/dashboard/movies"
            className={({ isActive }) =>
              isActive ? "item-link active" : "item-link"
            }
          >
            <img src={moviesIcon} alt="Movies" className="sidebar-icon" />
            <span className="link-text">Movies</span>
          </NavLink>
        </li>

        <li className="item-list">
          <NavLink
            to="/dashboard/web-series"
            className={({ isActive }) =>
              isActive ? "item-link active" : "item-link"
            }
          >
            <img
              src={webSeriesIcon}
              alt="Web Series"
              className="sidebar-icon"
            />
            <span className="link-text">Web Series</span>
          </NavLink>
        </li>

        {/* My Activity + Dropdown */}
        {/* <li className="item-list" ref={activityRef}>
          <NavLink
            to="/dashboard/activity"
            className={({ isActive }) =>
              isActive ? "item-link active" : "item-link"
            }
            onClick={toggleDropdown}
          >
            <img src={activityIcon} className="sidebar-icon" alt="Activity" />
            <span className="link-text">My Activity</span>
          </NavLink>

          <ActivityDropdown open={dropdownOpen} toggle={toggleDropdown} />
        </li> */}

        <li className="item-list" ref={activityRef}>
          <div className="item-link" onClick={toggleDropdown}>
            <img src={activityIcon} className="sidebar-icon" alt="Activity" />
            <span className="link-text">My Activity</span>
          </div>

          <ActivityDropdown open={dropdownOpen} />
        </li>

        <li className="item-list">
          <NavLink
            to="/dashboard/settings"
            className={({ isActive }) =>
              isActive ? "item-link active" : "item-link"
            }
          >
            <img src={settingsIcon} alt="Settings" className="sidebar-icon" />
            <span className="link-text">Settings</span>
          </NavLink>
        </li>
      </ul>

      <div className="logout-section">
        <li className="item-list">
          <div
            className="item-link logout-link"
            onClick={handleLogout}
            style={{ cursor: "pointer" }}
          >
            <img src={logoutIcon} alt="Logout" className="sidebar-icon" />
            <span className="link-text">Logout</span>
          </div>
        </li>
      </div>
    </aside>
  );
};

export default SidePanel;
