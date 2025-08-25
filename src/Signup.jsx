import { React, useState } from "react";
import "./Signup.css";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [userName, setuserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");

  const sign = () => {
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("User Name:", userName);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Confirm Password:", confirmPassword);
  };

  return (
    <div className="signup">
      <h2>Signup Here!</h2>
      <input
        type="text"
        value={firstName}
        className="firstName"
        name="firstName"
        placeholder="FirstName"
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        type="text"
        value={lastName}
        className="lastName"
        name="lastName"
        placeholder="LastName"
        onChange={(e) => setlastName(e.target.value)}
      />
      <input
        type="text"
        value={userName}
        className="userName"
        name="userName"
        placeholder="UserName"
        onChange={(e) => setuserName(e.target.value)}
      />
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
      <input
        type="password"
        value={confirmPassword}
        className="confirmPassword"
        name="confirmPassword"
        placeholder="Confirm Password"
        onChange={(e) => setconfirmPassword(e.target.value)}
      />

      <button onClick={sign}>Sign Up</button>
    </div>
  );
};

export default Signup;
