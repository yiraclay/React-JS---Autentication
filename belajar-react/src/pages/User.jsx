import { useNavigate } from "react-router-dom";

function User() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div>
      <h1>Dashboard User</h1>
      <p>Selamat datang User.</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default User;