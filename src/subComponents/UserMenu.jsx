import React, { useEffect, useRef, useState } from "react";
import userPhoto from "../images/user.webp";
import "../css/userMenu.css";
import { useNavigate } from "react-router-dom";

const UserMenu = () => {
  const [estado, setEstado] = useState(true);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleDropdown = () => {
    if (estado) setIsOpen(!isOpen);
    else alert("Iniciar sesión");
  };

  const handleLogout = () => {
    setIsOpen(false);
    setEstado(false);

    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="userMenu" ref={menuRef}>
      <div className="userMenu__subContainer" onClick={toggleDropdown}>
        <div className="userMenu__user-container">
          <div className="userMenu__user-container-img">
            <img className="userMenu__user-photo" src={userPhoto} />
          </div>
          {estado ? "Hola, Jonatan Medina" : "Mi cuenta"}
        </div>
      </div>

      {isOpen && estado && (
        <ul className="userMenu__profile-options">
          <li className="userMenu__option">
            <i className="bi bi-person"></i>
            <span className="userMenu__option-text">Administrar perfil</span>
          </li>
          <li className="userMenu__option" onClick={handleLogout}>
            <i className="bi bi-box-arrow-left"></i>
            <span className="userMenu__option-text">Cerrar sesión</span>
          </li>
        </ul>
      )}
    </div>
  );
};

export default UserMenu;
