import React, { useState } from "react";
import Header from "../components/Header";
import "../css/contact.css";

const Contact = () => {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const sendForm = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <Header />
      <div className="contact">
        <div className="contact__subContainer">
          <div className="contact__container-title">
            <h2 className="contact__title">Contacto</h2>
          </div>
          <div className="contact__container-form">
            <>
              <form onSubmit={(e) => sendForm(e)}>
                <input
                  type="text"
                  placeholder="Nombre..."
                  className="contact__form"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Apellido..."
                  className="contact__form"
                  name="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                <input
                  type="email"
                  placeholder="Correo electrónico..."
                  className="contact__form"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="Teléfono..."
                  className="contact__form"
                  pattern="[0-9]{10}"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Asunto..."
                  className="contact__form"
                  name="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                  className="contact__form"
                  placeholder="Ingrese su mensaje..."
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
                <button type="submit" className="contact__btn">
                  Enviar consulta
                </button>
              </form>
            </>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
