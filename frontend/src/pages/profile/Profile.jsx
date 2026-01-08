import React, { useEffect, useState } from "react";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <>
      <h2 className="title-category">My Profile</h2>
      <div className="profile-container">
        <div className="profile-card">
          {/* Profile Image Section */}
          <div className="profile-image-wrapper">
            {user?.profile ? (
              <img src={user.profile} alt="Profile" className="profile-image" />
            ) : (
              <div className="profile-avatar-placeholder">
                {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
              </div>
            )}
          </div>

          {/* User Details Section */}
          <div className="profile-info">
            {/* First Name */}
            <div className="info-row">
              <span className="info-label">First Name</span>
              <span className="info-value">{user?.firstname || "N/A"}</span>
            </div>

            {/* Last Name */}
            <div className="info-row">
              <span className="info-label">Last Name</span>
              <span className="info-value">{user?.lastname || "N/A"}</span>
            </div>

            {/* Email */}
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">{user?.email || "N/A"}</span>
            </div>

            {/* Mobile Number */}
            <div className="info-row">
              <span className="info-label">Mobile Number</span>
              <span className="info-value">{user?.mobile || "N/A"}</span>
            </div>

            {/* Full Name */}
            <div className="info-row">
              <span className="info-label">Full Name</span>
              <span className="info-value">{user?.fullname || "N/A"}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
