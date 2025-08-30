import React, { useState } from "react";
import "../css/menu.css";
import MenuList from "./MenuList";

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="menu">
      <div className="menu__subContainer">
        {!isOpen && (
          <button
            className="menu__btn"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir menú"
          >
            <i className="bi bi-list"></i>
          </button>
        )}

        {isOpen && (
          <MenuList closeMenu={() => setIsOpen(false)} />
        )}
      </div>
    </div>
  );
};

export default Menu;
