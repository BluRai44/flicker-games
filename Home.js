import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="container-home">
    <section className="welcome-info-home">
      <h1>Добро пожаловать на FlickerGames!</h1>
      <p>Лучшие сервера Minecraft ждут вас!</p>
      </section>
      <br></br>
      <section className="welcome-add-info-home">
      <h3>Присоединяйся к нашему миру прямо сейчас!</h3>
            <p>Мы ждем именно тебя.</p>
            <button type="button" class="btn btn-outline-light btn-lg" onClick={(e) => {e.preventDefault(); window.location.href="/servers";}} >Играть на сервере</button>
      <h4 className='discord-p'>А также загляни в наш <Link className='welcome-to-our-discord' to="/discord">Дискорд</Link>, чтобы быть в курсе всех новостей!</h4> 
      </section>
      </div>
  );
}

export default Home;