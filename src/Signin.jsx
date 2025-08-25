import { React, useState } from "react";
import "./Signup.css";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const Login = () => {
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div className="signup">
      <h2>LogIn Here!</h2>
      <input
        type="text"
        value={email}
        className="email"
        name="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        className="password"
        name="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={Login}>Log In</button>
    </div>
  );
};

export default Signin;
