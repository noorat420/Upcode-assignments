import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../login/LoginSlice";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, status, error } = useSelector((state) => state.login);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (status === "successful") {
      navigate("/dashboard");                                                                                                                                                                                                                                                                                                                  
    }
  }, [status, navigate]);
  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser({ username, password }));
  };

  return (
    <div>
      {status === "successful" && user && (
        <h3 style={{ color: "darkblue", textAlign: "initial" }}>
          Welcome back !! , {user.firstName}
        </h3>
      )}
      {status === "loading" && <p>Loading.....</p>}

      {status === "failed" && (
        <p style={{ color: "red", tabSize: "20px" }}>Login Failed : {error}</p>
      )}
      <div className="container mt-5" style={{ maxWidth: "400px" }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
