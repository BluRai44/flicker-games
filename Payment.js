import React from 'react';
import './Payment.css'

function Payment() {
  return (
    <section className="container-payment">
      <h1>Ваш кошелек</h1>
      <p>Текущий баланс: 50 <img className='almaz-shop'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            /></p>
      <p>1 <img className='almaz-shop'
              src='https://i.pinimg.com/originals/b4/fc/ee/b4fceec2eb82c6f3be04f8a56d42d2ae.png' 
              alt="Алмаз"
              width="30"
              height="23"
            /> = 25 руб.</p>
      <button type="button" class="btn btn-outline-warning">Пополнить</button>
    </section>
  );
}

export default Payment;