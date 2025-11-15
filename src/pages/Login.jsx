import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-container">
      <h2>Welcome Back 👋</h2>
      <p>Login to your City Helper account to continue exploring.</p>

      <form>
        <label>Email</label>
        <input type="email" placeholder="ramana@gmail.com" />

        <label>Password</label>
        <input type="password" placeholder="••••••••" />

        <button type="submit">Login</button>
      </form>

      <div className="login-bottom">
        <p>
          Don’t have an account? <a href="#">Sign Up</a>
        </p>
        <p>
          <a href="#">Forgot Password?</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
