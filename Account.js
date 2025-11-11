import React, { useState } from 'react';
import './Account.css';


function Account({ onClose, onSwitchToRegister }) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', formData);
    // Здесь будет логика входа
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="auth-form">
      <h2>Вход в аккаунт</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className='login' htmlFor="username">Игровой никнейм</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Введите ваш никнейм"
            required
          />
        </div>

        <div className="form-group">
          <label className='password' htmlFor="password">Пароль</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Введите пароль"
            required
          />
        </div>
        <div className='account-enter-buttons'>
          <div className='enter-button'>
        <button type="button" class="btn btn-outline-warning">
          Войти
        </button>
        </div>

        <div className="auth-switch">
          <span>Нет аккаунта? </span>
          <button type="button" class="btn btn-outline-secondary"
            onClick={onSwitchToRegister}
          >
            Зарегистрироваться
          </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Account;