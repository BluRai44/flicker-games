import React from 'react';
import './Shop.css';

function Shop() {
  return (
  <div> 
    <div className="shop-main-cont">
      <h1 className="shop-heading">Магазин</h1>
      <p className="shop-start-info">Приобретите привилегии для вашего игрового опыта! </p>
      <p className="shop-description">Все привилегии действуют 7 дней. Пополняйте счет алмазами и получайте эксклюзивные возможности на наших серверах!</p>
    </div>
    <div className="shop-cards">
    <div className="card text-bg-dark">
      <img src="https://avatars.mds.yandex.net/i?id=99b07ea087bec7680a14e94ea36c9ee9_l-5334710-images-thumbs&ref=rim&n=13&w=1600&h=900" className="card-img" alt="goldvip" />
      <div className="card-img-overlay">
        <h5 className="card-title">Gold VIP</h5>
        <p className="card-text">65 <img className='almaz-shop'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            /></p>
        <p className="card-text">⭐ Доступ к VIP-зонам спавна</p>
        <p className="card-text">⭐ Префикс [GOLD] в чате</p>
        <button type="button" class="btn btn-outline-light">Купить</button>
      </div>
    </div>
        <div className="card text-bg-dark">
      <img src="https://avatars.mds.yandex.net/i?id=99b07ea087bec7680a14e94ea36c9ee9_l-5334710-images-thumbs&ref=rim&n=13&w=1600&h=900" className="card-img" alt="goldvip" />
      <div className="card-img-overlay">
        <h5 className="card-title">Silver VIP</h5>
        <p className="card-text"> 40 <img className='almaz-shop'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            /></p>
        <p className="card-text">⭐ Доступ к Silver-зоне спавна</p>
        <p className="card-text">⭐ Префикс [SILVER] в чате</p>
        <button type="button" class="btn btn-outline-light">Купить</button>
      </div>
    </div>
        <div className="card text-bg-dark">
      <img src="https://avatars.mds.yandex.net/i?id=99b07ea087bec7680a14e94ea36c9ee9_l-5334710-images-thumbs&ref=rim&n=13&w=1600&h=900" className="card-img" alt="goldvip" />
      <div className="card-img-overlay">
        <h5 className="card-title">Bronze VIP</h5>
        <p className="card-text">25 <img className='almaz-shop'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            /></p>
        <p className="card-text">⭐ Доступ к Bronze-зоне спавна</p>
        <p className="card-text">⭐ Префикс [BRONZE] в чате</p>
        <button type="button" class="btn btn-outline-light">Купить</button>
      </div>
    </div>
        <div className="card text-bg-dark">
      <img src="https://avatars.mds.yandex.net/i?id=99b07ea087bec7680a14e94ea36c9ee9_l-5334710-images-thumbs&ref=rim&n=13&w=1600&h=900" className="card-img" alt="goldvip" />
      <div className="card-img-overlay">
        <h5 className="card-title">Админка</h5>
        <p className="card-text">80 <img className='almaz-shop'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            /></p>
        <p className="card-text">⚡ Полный доступ к командам</p>
        <p className="card-text">⚡ Возможность банить игроков</p>
        <button type="button" class="btn btn-outline-light">Купить</button>
      </div>
    </div>
        <div className="card text-bg-dark">
      <img src="https://avatars.mds.yandex.net/i?id=99b07ea087bec7680a14e94ea36c9ee9_l-5334710-images-thumbs&ref=rim&n=13&w=1600&h=900" className="card-img" alt="goldvip" />
      <div className="card-img-overlay">
        <h5 className="card-title">Вход без очереди</h5>
        <p className="card-text">2 <img className='almaz-shop'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            /></p>
        <p className="card-text">🚀 Приоритетный вход на сервер</p>
        <p className="card-text">🚀 Пропуск очереди при рестарте</p>
        <button type="button" class="btn btn-outline-light">Купить</button>
      </div>
      </div>
    </div>
  </div>
  );
}

export default Shop;