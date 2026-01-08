import React, { useState, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { validateField } from "../../utils/validations";
import api from "../../api/api";
import "./register.css";
import bannerImage from "../../assets/banner-image-bg.jpg";
import cameraIcon from "../../assets/icons/camera-icon.svg";

function Register() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    mobile: "",
    password: "",
    confirmpassword: "",
    profile: null,
  });

  const [preview, setPreview] = useState(null);
  const [error, setError] = useState({});
  const [focused, setFocused] = useState("");

  const navigate = useNavigate();
  const profileRef = useRef();

  // Handle input + live validation
  function handleInput(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    const msg = validateField(name, value, { ...form, [name]: value });
    setError((prev) => ({ ...prev, [name]: msg }));
  }

  // Focus and blur effects
  function handleFocus(name) {
    setFocused(name);
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    const msg = validateField(name, value, form);
    setError((prev) => ({ ...prev, [name]: msg }));
    setFocused("");
  }

  // Handle profile upload
  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
      setForm((prev) => ({ ...prev, profile: file }));
      setError((prev) => ({ ...prev, profile: "" }));
    } else {
      setError((prev) => ({
        ...prev,
        profile: "Please upload a profile picture",
      }));
    }
  }

  async function handleForm(e) {
    e.preventDefault();

    let isValid = true;

    // Frontend validation
    Object.keys(form).forEach((field) => {
      if (field !== "profile") {
        const msg = validateField(field, form[field], form);
        if (msg) {
          isValid = false;
        }
      }
    });

    if (!form.profile) {
      isValid = false;
    }

    if (!isValid) {
      alert("Form is incomplete — please check again.");
      return;
    }

    try {
      // Create FormData (IMPORTANT)
      const formDataToSend = new FormData();
      formDataToSend.append("firstname", form.firstname);
      formDataToSend.append("lastname", form.lastname);
      formDataToSend.append("email", form.email);
      formDataToSend.append("mobile", form.mobile);
      formDataToSend.append("password", form.password);
      formDataToSend.append("confirmpassword", form.confirmpassword);
      formDataToSend.append("profile", form.profile);

      // Send using axios
      const response = await api.post("/register", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(response.data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong.");
    }
  }

  return (
    <div
      className="main-container"
      style={{ backgroundImage: `url(${bannerImage})` }}
    >
      <div className="register-container">
        <div className="form-block">
          <form onSubmit={handleForm}>
            {/* Profile Upload */}
            <div className="profile">
              <div
                className="image-block"
                onClick={() => profileRef.current.click()}
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Profile"
                    className="profile-image"
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                    }}
                  />
                ) : (
                  <img src={cameraIcon} alt="Upload" className="camera-icon" />
                )}
              </div>
              <p className="error">{error?.profile}</p>
              <div className="file-upload-loc">
                <input
                  type="file"
                  accept="image/*"
                  name="profile"
                  id="profile"
                  ref={profileRef}
                  onChange={handleImageUpload}
                  style={{ display: "none" }}
                />
                <label htmlFor="profile">Upload Image</label>
              </div>
            </div>

            {/* Input Fields */}
            {[
              {
                label: "First Name",
                name: "firstname",
                type: "text",
                placeholder: "Enter First Name",
              },
              {
                label: "Last Name",
                name: "lastname",
                type: "text",
                placeholder: "Enter Last Name",
              },
              {
                label: "Email",
                name: "email",
                type: "email",
                placeholder: "Enter Email",
              },
              {
                label: "Mobile No",
                name: "mobile",
                type: "text",
                placeholder: "Enter Mobile Number",
              },
              {
                label: "Password",
                name: "password",
                type: "password",
                placeholder: "Enter Password",
              },
              {
                label: "Confirm Password",
                name: "confirmpassword",
                type: "password",
                placeholder: "Re-enter Password",
              },
            ].map((field) => (
              <div id="field" key={field.name}>
                <label>
                  {field.label} <span>:</span>
                </label>
                <div>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleInput}
                    onFocus={() => handleFocus(field.name)}
                    onBlur={handleBlur}
                    className={`${
                      error[field.name]
                        ? "error-border"
                        : focused === field.name
                        ? "focus-border"
                        : ""
                    }`}
                  />
                  <p className="error">{error?.[field.name]}</p>
                </div>
              </div>
            ))}

            {/* Submit Button */}
            <button type="submit" id="sign-btn">
              Register
            </button>

            {/* Redirect to login */}
            <div id="sign_in">
              <span>Already have an account? </span>
              <NavLink to="/login">Sign In</NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
