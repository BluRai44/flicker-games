import React from 'react';
import './Servers.css';

function Servers() {
  return (
    <div> 
      <div className="servers-main-cont">
        <h1 className="servers-heading">Наши сервера</h1>
        <p className="servers-start-info">Выберите сервер по душе</p>
      </div>
      <div className="servers-cards">
        <div className="card text-bg-dark">
          <img 
            src="https://avatars.mds.yandex.net/i?id=150874fb18b7218a56362b70b1b0230e_l-5289271-images-thumbs&ref=rim&n=13&w=1024&h=605" 
            className="card-img" 
            alt="ruby" 
          />
          <div className="card-img-overlay">
            <h5 className="card-title">RUBY</h5>
            <p className="card-text">47/100 игроков</p>
            <p className="card-text">IP: ruby.flicker.games</p>
            <button type="button" className="btn btn-outline-light">Подключиться</button>
          </div>
        </div>
        
        <div className="card text-bg-dark">
          <img 
            src="https://avatars.mds.yandex.net/i?id=150874fb18b7218a56362b70b1b0230e_l-5289271-images-thumbs&ref=rim&n=13&w=1024&h=605" 
            className="card-img" 
            alt="pearl" 
          />
          <div className="card-img-overlay">
            <h5 className="card-title">PEARL</h5>
            <p className="card-text">63/100 игроков</p>
            <p className="card-text">IP: pearl.flicker.games</p>
            <button type="button" className="btn btn-outline-light">Подключиться</button>
          </div>
        </div>
        
        <div className="card text-bg-dark">
          <img 
            src="https://avatars.mds.yandex.net/i?id=150874fb18b7218a56362b70b1b0230e_l-5289271-images-thumbs&ref=rim&n=13&w=1024&h=605" 
            className="card-img" 
            alt="jade" 
          />
          <div className="card-img-overlay">
            <h5 className="card-title">JADE</h5>
            <p className="card-text">80/100 игроков</p>
            <p className="card-text">IP: jade.flicker.games</p>
            <button type="button" className="btn btn-outline-light">Подключиться</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Servers;