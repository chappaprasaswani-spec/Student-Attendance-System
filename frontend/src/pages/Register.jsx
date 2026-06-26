import "../styles/register.css";

export default function Register() {
  return (
    <div className="register-center">
      <form className="register-card">
        <h2>Register</h2>

        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}