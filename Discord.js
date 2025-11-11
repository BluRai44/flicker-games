import React from 'react';
import './Discord.css';

function Discord() {
  return (
    <div className="container mt-4 text-center">
      <div className='discord-main-info'>
      <h1>Присоединяйтесь к нашему Discord!</h1>
      <p>Общайтесь с другими игроками, получайте помощь и будьте в курсе всех событий</p>
      </div>
      <div className="card mx-auto" style={{maxWidth: '400px'}}>
        <section className="card-body">
          <h5 className="card-title">Наш Discord сервер</h5>
          <p className="card-text">Присоединяйтесь по ссылке ниже</p>
          <a href="https://discord.gg/ваша-ссылка" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Вступить в Discord
          </a>
        </section>
      </div>
    </div>
  );
}

export default Discord;