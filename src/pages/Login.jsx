import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.trim()) login(name.trim()); // App then redirects to /game
  };

  return (
    <form className="login" onSubmit={handleSubmit}>
      <label>
        Username{" "}
        <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
      </label>
      <button type="submit">Login</button>
    </form>
  );
}
