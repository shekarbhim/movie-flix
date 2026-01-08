import React, { useState } from "react";
import "./Login.css";
import bannerImage from "../../assets/banner-image-bg.jpg";
import { NavLink, useNavigate } from "react-router-dom";
import { validateLogin } from "../../utils/validations";
import api from "../../api/api";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const navigate = useNavigate();
  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    // Run validation
    const validationErrors = validateLogin(updatedForm);
    setErrors(validationErrors);
  };

  // 🔹 When field loses focus
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
  };

  // 🔹 Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);
    setTouched({ username: true, password: true });

    if (Object.keys(validationErrors).length !== 0) return;

    try {
      // prepare data for backend
      const payload = {
        email: formData.username, // backend expects 'email'
        password: formData.password,
      };

      // send request to backend
      const response = await api.post("/login", payload);

      alert(response.data.message);

      // save login data (for session use)
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // redirect to dashboard
      navigate("/dashboard");
    } catch (error) {
      if (error.response && error.response.data) {
        alert(error.response.data.message); // show backend error
      } else {
        alert("Something went wrong, please try again.");
      }
    }
  };

  return (
    <div
      className="main-container"
      style={{ backgroundImage: `url(${bannerImage})` }}
    >
      <div className="login-container">
        <form onSubmit={handleSubmit}>
          <h2>Sign In</h2>

          <form autoComplete="on">
            {/* === Username === */}
            <div className="input-row">
              <label>User Name :</label>
              <input
                type="text"
                name="username"
                placeholder="Enter User Name"
                autoComplete="email"
                value={formData.username}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {/* show error only if field touched */}
            {touched.username && errors.username && (
              <span className="error-text">{errors.username}</span>
            )}

            {/* Password */}
            <div className="input-row">
              <label>Password :</label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
          </form>
          {touched.password && errors.password && (
            <span className="error-text">{errors.password}</span>
          )}

          {/* === Options === */}
          <div className="options">
            <label className="show-password-container">
              <input type="checkbox" />
              <span className="show-password">Show password</span>
            </label>
            <a href="#" className="forgot-link">
              Forgot Password ?
            </a>
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>

          <label className="keep-login">
            <input type="checkbox" />
            Keep Me Signed In
          </label>

          <div className="register">
            <p>Don’t have an account?</p>
            <NavLink to="/register" className="register-link">
              Register Here
            </NavLink>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
