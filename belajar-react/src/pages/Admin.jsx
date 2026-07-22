import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div>
      <h1>Dashboard Admin</h1>
      <p>Selamat datang Admin.</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Admin;