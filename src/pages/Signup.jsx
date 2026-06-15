import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {

  if (
    !formData.fullName ||
    !formData.phone ||
    !formData.email ||
    !formData.password
  ) {
    alert("Please fill all required fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify(formData));
  navigate("/profile");
};

  return (
    <div className="mobile-container">
      <h1 className="title">
        Create your <br /> PopX account
      </h1>
      <div className="signup-form">
        <label>Full Name*</label>
        <input
        className="input-field"
        name="fullName"
        placeholder="Enter full name"
        onChange={handleChange}
        />

        <label>Phone Number*</label>
        <input
          className="input-field"
          name="phone"
          placeholder="Enter phone number"
          onChange={handleChange}
        />

        <label>Email Address*</label>
        <input
          className="input-field"
          name="email"
          placeholder="Enter email address"
          onChange={handleChange}
        />

        <label>Password*</label>
        <input
          type="password"
          className="input-field"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
        />

        <label>Company Name</label>
        <input
          className="input-field"
          name="company"
          placeholder="Enter company name"
          onChange={handleChange}
        />

        <p style={{ marginTop: "15px" }}>
          Are you an Agency?*
        </p>
          <div className="radio-group">
             <label className="radio-label">
              <input
              type="radio"
              name="agency"
              value="Yes"
              checked={formData.agency === "Yes"}
              onChange={handleChange}
              />
              Yes
              </label>
              <label className="radio-label">
                <input
                type="radio"
                name="agency"
                value="No"
                checked={formData.agency === "No"}
                onChange={handleChange}
                />
                No
                </label>
                </div>
        

        <button
          className="primary-btn"
          style={{ marginTop: "40px" }}
          onClick={handleSubmit}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;