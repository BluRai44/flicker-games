import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
        <nav className="navigation-left">
        <Link to="/" className="logo">
            <img className='logo-img'
              src='https://i.pinimg.com/originals/20/c3/31/20c331a25493cef60c9d11f7c6ccf3f8.png' 
              alt="Логотип"
              width="30"
              height="30"
            />
            FlickerGames
          </Link>
        </nav>
        
        <nav className="navigation-central">
          <Link to="/shop">Магазин</Link>
          <Link to="/servers">Сервера</Link>
          <Link to="/news">Новости</Link>
          <Link to="/discord">Дискорд</Link>
        </nav>

        <nav className="navigation-right1">
            <div className="Balance">Баланс: 
             {/* Добавить счетчик из аккаунта */}  

            <img className='almaz'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            />
            </div>
        </nav>
        <nav className="navigation-right2">
          <button type="button" class="btn btn-outline-warning" onClick={(e) => {e.preventDefault(); window.location.href="/payment";}} > Пополнить счет</button>
        </nav>
        <nav className="navigation-right3">
          <Link to="/account"><img className='account-icon'src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Windows_10_Default_Profile_Picture.svg/1024px-Windows_10_Default_Profile_Picture.svg.png?20221210150350' /></Link>
        </nav>
        <hr />
      </header>
  );
}

export default Header;