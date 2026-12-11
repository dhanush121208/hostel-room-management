import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", confirm: "", role: "RESIDENT" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await register(form.username, form.password, form.role);
      navigate("/login", { state: { message: "Registered! Please log in." } });
    } catch (err) {
      setError(
        err.response?.status === 409 ? "Username already exists" : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card auth">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required minLength={4} />
        <input name="confirm" type="password" placeholder="Confirm Password" value={form.confirm} onChange={handleChange} required />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="RESIDENT">Resident</option>
          <option value="WARDEN">Warden</option>
        </select>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}

export default Register;
