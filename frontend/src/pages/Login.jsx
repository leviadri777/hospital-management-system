import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Login button clicked");

    try {
      const response = await api.post("token/", {
        username: username,
        password: password,
      });

      console.log("Success:", response.data);
      console.log("Access Token Saved:", response.data.access);
      // Save Tokens
      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      console.log("From LocalStorage:", localStorage.getItem("access"));

      navigate("/dashboard");

    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow">

            <div className="card-header bg-primary text-white">
              <h3 className="text-center">Doctor Login</h3>
            </div>

            <div className="card-body">

              <form onSubmit={handleLogin}>

                <div className="mb-3">
                  <label>Username</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label>Password</label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Login
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Login;