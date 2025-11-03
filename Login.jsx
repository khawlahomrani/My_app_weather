import React from "react";
import '../style/Login.css';

function Login({ onLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    if (onLogin) onLogin({ email, password });
    else console.log('Login:', { email, password });
    e.target.reset();
  };

  return (
    <div className="login">
      <h2>S'identifier</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Mot de passe" required />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}

export default Login;