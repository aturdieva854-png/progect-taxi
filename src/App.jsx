import React, { useState } from "react";
import "./App.css";

const TARIFFS = {
  Porter: 800,
  Sprinter: 1200,
  "ГАЗель": 1500,
};

export default function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    from: "",
    to: "",
    car: "Porter",
  });

  const price = TARIFFS[form.car];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: form.name,
      phone: form.phone,
      from: form.from,
      to: form.to,
      car: form.car,
      price,
    };

    try {
      await fetch("http://localhost:5000/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      alert("Заявка отправлена! Мы скоро свяжемся с вами.");
    } catch (error) {
      alert("Ошибка отправки. Попробуйте позже.");
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Грузовое такси Бишкек</h1>
          <p>Porter • Sprinter • Чуйская область</p>
        </div>
        <a href="tel:+996700000000" className="call-btn">📞 Позвонить</a>
      </header>

      <section className="main">
        <div className="info">
          <h2>Онлайн-заказ грузового такси</h2>
          <p>
            Перевозка мебели, техники и стройматериалов по Бишкеку и Чуйской области.
            Заявка сразу уходит диспетчеру в Telegram.
          </p>

          <ul>
            <li>🚚 Porter — от 800 сом</li>
            <li>🚛 Sprinter — от 1200 сом</li>
            <li>🚛 ГАЗель — от 1500 сом</li>
          </ul>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <h3>Оставить заявку</h3>

          <input name="name" placeholder="Ваше имя" required onChange={handleChange} />
          <input name="phone" placeholder="Телефон" required onChange={handleChange} />
          <input name="from" placeholder="Откуда" required onChange={handleChange} />
          <input name="to" placeholder="Куда" required onChange={handleChange} />

          <select name="car" onChange={handleChange}>
            <option>Porter</option>
            <option>Sprinter</option>
            <option>ГАЗель</option>
          </select>

          <div className="price">Цена от: {price} сом</div>

          <button type="submit">Отправить в Telegram</button>

          <a href="https://wa.me/996700000000" className="whatsapp">
            Написать в WhatsApp
          </a>
        </form>
      </section>

      <section className="advantages">
        <h2>Почему выбирают нас</h2>
        <ul>
          <li>✔ Подача машины 30–60 минут</li>
          <li>✔ Работаем 24/7</li>
          <li>✔ Честные цены без доплат</li>
        </ul>
      </section>

      <footer className="footer">
        © 2026 Грузовое такси Бишкек
      </footer>
    </div>
  );
}
