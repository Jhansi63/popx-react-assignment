import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <h1 className="title">
        Signin to your <br /> PopX account
      </h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit.
        </p>

      <div style={{ marginTop: "30px" }}>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          className="input-field"
        />

        <label style={{ marginTop: "20px", display: "block" }}>
          Password
        </label>
        <input
          type="password"
          placeholder="Enter password"
          className="input-field"
        />

        <button
          className="login-btn"
          onClick={() => navigate("/profile")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;