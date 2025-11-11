// App.js - обновленная версия
//Иконка Магазин Сервера Новости Дискорд Алмазы+ Пополнить счет Личный кабинет
//Сервера - 3 шт. ruby, pearl, jade он же нефрит (при наведении курсора подсвечивается). Игровой режим, счетчик игроков, IP адрес, кнопка зайти на сервер.
//Магазин - голд вип, серебряный вип, бронзовый вип, админка, вход без очереди, кейсы 3 шт. Кейс с ресурсами, с оружием и с инструментами. На каждый айтем всплывашка.
//Дискорд - ссылка на голосовой канал
//Новости - новостная лента
//Аккаунт - форма регистрации, баланс
//Поддержка - tbd
//Cookies - tbd

//Корневая
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';

//Структура страниц
import Home from './pages/Home';
import Shop from './pages/Shop';
import Servers from './pages/Servers';
import News from './pages/News';
import Discord from './pages/Discord';
import Payment from './pages/Payment';
import Account from './pages/Account';

function App() {
  return (
    <Router>
    <div className="app">
      <Header />
      <main>
        {/* Маршруты */}
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/servers" element={<Servers />} />
            <Route path="/news" element={<News />} />
            <Route path="/discord" element={<Discord />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/account" element={<Account />} />
        </Routes>
      </main>
      <Footer />
    </div>
    </Router>
  );
}

export default App;