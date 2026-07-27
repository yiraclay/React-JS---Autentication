import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {                                  

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      if (token) {
        if (role === "admin") {
          navigate("/admin");
        } else if (role === "user") {
          navigate("/user");
        } else {
          navigate("/dashboard");
        }
      }
    }, [navigate]);

    const handleLogin = async (e) => {
      e.preventDefault();

      if (email === "") {
        alert("Email wajib diisi!");
        return;
      }

      if (password === "") {
        alert("Password wajib diisi!");
        return;
      }

      setLoading(true);

      try {

        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (email === "admin@gmail.com" && password === "admin123") {

          localStorage.setItem("token", "abc123");
          localStorage.setItem("role", "admin");

          navigate("/admin");
          return;
        }

        if (email === "user@gmail.com" && password === "user123") {

          localStorage.setItem("token", "abc123");
          localStorage.setItem("role", "user");

          navigate("/user");
          return;
        }

        throw new Error("Email atau Password salah");

      } catch (error) {

        alert(error.message);

      } finally {

        setLoading(false);

      }
    };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
        <div>
          <label>Email</label>
          <br />
          <input
                type="email"
                placeholder="Masukkan Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
        </div>

        <br />

        <div>
          <label>Password</label>
          <br />
          <input
                type="password"
                placeholder="Masukkan Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
        </div>

        <br />

        <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Login"}
        </button>

      </form>
    </div>
  );
}

export default Login;