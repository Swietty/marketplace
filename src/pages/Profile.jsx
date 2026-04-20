import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  // 🔐 проверка авторизации + загрузка данных
  useEffect(() => {
    const isAuth = localStorage.getItem("isAuth");
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!isAuth) {
      navigate("/login");
      return;
    }

    setUser(savedUser);

    const savedProfile = JSON.parse(localStorage.getItem("profile"));
    if (savedProfile) {
      setFirstName(savedProfile.firstName || "");
      setLastName(savedProfile.lastName || "");
      setAddress(savedProfile.address || "");
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const profileData = {
      firstName,
      lastName,
      address,
      verified: true, // статус верификации
    };

    localStorage.setItem("profile", JSON.stringify(profileData));

    alert("Profile saved!");
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/login");
  };

  return (
    <div>
      <h1>Profile</h1>

      {/* 👤 данные пользователя */}
      {user && (
        <div>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Name:</b> {user.name}</p>
        </div>
      )}

      <h2>Verification</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <br />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <br />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <br />

        <button type="submit">Save Profile</button>
      </form>

      <br />

      {/* 🚪 logout */}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Profile;