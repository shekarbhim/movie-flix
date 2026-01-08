import "./ActivityDropdown.css";
import dropdownSidePanelIcon from "../../assets/icons/dropdown-sidepanel.svg";
import bellIcon from "../../assets/icons/bell.png";
import { useNavigate } from "react-router-dom";

const ActivityDropdown = ({ open, toggle }) => {
  const navigate = useNavigate();

  const goToSubscription = () => {
    navigate("/dashboard/subscription");
    toggle(); // close dropdown after click (optional)
  };

  return (
    <div className="activity-dropdown-container">
      <img
        src={dropdownSidePanelIcon}
        onClick={(e) => {
          e.stopPropagation();
          toggle();
        }}
        className={open ? "down-arrow rotate-180" : "down-arrow"}
        alt="dropdown"
        style={{ cursor: "pointer" }}
      />

      {open && (
        <div className="activity-dropdown-menu">
          <div
            className="dropdown-row"
            onClick={goToSubscription}
            style={{ cursor: "pointer" }}
          >
            <img
              src={bellIcon}
              alt="subscription"
              className="subscription-icon"
            />
            <span className="dropdown-item">Subscription</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityDropdown;
