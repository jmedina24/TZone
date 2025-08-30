import React, { useEffect, useState } from "react";
import "../css/menuList.css";
import UserMenu from "./UserMenu";
import { Link } from "react-router-dom";

const MenuList = ({ closeMenu }) => {
  const [isProductOpen, setIsProductOpen] = useState(false);
  const estado = true;

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="menuList">
      <div className="menuList__subcontainer">
        <div className="menuList__top-container">
          <div className="menuList__top-return-container" onClick={closeMenu}>
            <i className="bi bi-arrow-left"></i>
          </div>
          <div className="menuList__user-container">
            <UserMenu />
          </div>
        </div>

        <div className="menuList__down-container">
          <div className="menuList__down-container-title">
            <h2 className="menuList__down-title">Menú</h2>
          </div>
          <div className="menuList__option-container">
            <Link className="menuList__option" to="/">
              <i className="bi bi-house"></i>
              <span className="menuList__toption-text">Inicio</span>
            </Link>
            <Link className="menuList__option" to="#">
              <i className="bi bi-list-task"></i>
              <span className="menuList__toption-text">Categorías</span>
            </Link>
            <Link className="menuList__option" to="#">
              <i className="bi bi-tag"></i>
              <span className="menuList__toption-text">Ofertas</span>
            </Link>
            <Link className="menuList__option" to="#">
              <i className="bi bi-star"></i>
              <span className="menuList__toption-text">Más vendidos</span>
            </Link>
            {estado ? (
              <Link className="menuList__option" to="#">
                <i className="bi bi-bag"></i>
                <span className="menuList__toption-text">Mis compras</span>
              </Link>
            ) : (
              ""
            )}
            <Link className="menuList__option" to="/contact">
              <i className="bi bi-input-cursor"></i>
              <span className="menuList__toption-text">Contacto</span>
            </Link>
            <Link
              className="menuList__option"
              to="#"
              onClick={(e) => {
                e.preventDefault();
                setIsProductOpen(!isProductOpen);
              }}
            >
              <div className="menuList__option-content">
                <i className="bi bi-info-circle"></i>

                <span className="menuList__toption-text">Ayuda</span>
                <span className="menuList__arrow">
                  {isProductOpen ? (
                    <i className="bi-chevron-up"></i>
                  ) : (
                    <i className="bi-chevron-down"></i>
                  )}
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuList;
