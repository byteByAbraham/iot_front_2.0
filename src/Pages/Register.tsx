import React, { useState } from 'react';
import { register } from '../Services/api';
import { Link } from 'react-router-dom';
import '../Styles/Register.css';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    try {
      const response = await register(email, password);
      console.log('Registro exitoso:', response);
      setSuccess('Usuario registrado exitosamente');
    } catch (error) {
      setError('Error al registrar el usuario');
    }
  };

  return (
    <div className="register-container">
      {/* Logo */}
      <div className="register-logo"></div>
      
      <h2 className="register-title">Registrar Usuario</h2>
      <form className="register-form" onSubmit={handleSubmit}>
        <div className="register-form-group">
          <label className="register-form-label">Email</label>
          <input
            className="register-form-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="usuario@gmail.com"
          />
        </div>
        <div className="register-form-group">
          <label className="register-form-label">Contraseña</label>
          <input
            className="register-form-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
          />
        </div>
        <div className="register-form-group">
          <label className="register-form-label">Confirmar Contraseña</label>
          <input
            className="register-form-input"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="••••••••"
          />
        </div>
        <button className="register-submit-btn" type="submit">Registrar</button>
      </form>
      {error && <p className="register-error-message">{error}</p>}
      {success && <p className="register-success-message">{success}</p>}

      <p className="register-redirect-text">
        ¿Ya tienes cuenta?{' '}
        <Link to="/" className="register-redirect-link">
          Inicia sesión aquí
        </Link>
      </p>
    </div>
  );
};

export default Register;