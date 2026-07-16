import { useState } from "react";
import axios from 'axios';
import {Link} from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
 const navigate= useNavigate();
  // Handle Input Change
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
   
    axios.post("http://localhost:3001/login", {
    email: user.email,
    password: user.password,
})
  
    .then(result => {console.log(result)
      if(result.data === "Success"){
          console.log("Navigating...");
        navigate('/home')
      }
      
    })
   
    .catch(err => console.log(err))
    
    console.log(user);
    // API Call will be added later
  };


  

  // Handle Form Submit

    
  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <div
        className="card shadow-lg p-4 rounded-4"
        style={{ width: "420px" }}
      >
        <h2 className="text-center text-primary mb-3">Welcome Back</h2>

        <p className="text-center text-muted mb-4">
          Login to your Notes App
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email Address</label>

            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>

            <input
              type="password"
              className="form-control"
              name="password"
              placeholder="Enter your password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Remember Me */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="remember"
              />
              <label className="form-check-label" htmlFor="remember">
                Remember Me
              </label>
            </div>

            <a href="#" className="text-decoration-none">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            Don't have an account?{" "}
            <a href="/register" className="text-decoration-none">
              Sign Up
            </a>
          </small>
        </div>
      </div>
    </div>
  );
}

export default Login;