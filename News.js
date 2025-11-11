import React from 'react';
import './News.css';


function News() {
  return (
    <div className="container-news">
      <h1 className='news-heading'>Новости</h1>
      <div className="card mb-3">
        <section className="card-body">
          <h5 className="card-title">Запуск нового сервера!</h5>
          <p className="card-text"><small>1 день назад</small></p>
          <p className="card-text">Мы запустили новый RPG сервер Pearl с уникальной системой классов и квестов!</p>
        </section>
      </div>
      
      <div className="card mb-3">
        <section className="card-body">
          <h5 className="card-title">Обновление экономики</h5>
          <p className="card-text"><small>3 дня назад</small></p>
          <p className="card-text">Добавлена новая система торговли алмазами!</p>
        </section>
      </div>
    </div>
  );
}

export default News;