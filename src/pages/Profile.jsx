import { FaCamera } from "react-icons/fa";
function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="mobile-container">
      <h2
      style={{
        marginBottom: "20px",
        fontSize: "18px",
        fontWeight: "500",
        }}
        ></h2>

      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-wrapper">
            <img
            src="https://i.pravatar.cc/150?img=32"
            alt="profile"
            className="profile-avatar"
            />
            <div className="camera-icon">
              <FaCamera size={10} />
              </div>
              </div>

          <div>
            <h3 className="profile-name">
              {user?.fullName || "Marry Doe"}
            </h3>

            <p className="profile-email">
              {user?.email || "marrydoe@gmail.com"}
            </p>
          </div>
        </div>
        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam.
          </p>
      </div>
    </div>
  );
}

export default Profile;