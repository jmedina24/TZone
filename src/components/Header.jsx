import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/header.css";
import Logo from "../images/logo-desktop.png";
import MenuList from "../subComponents/MenuList";
import SearchBar from "../subComponents/SearchBar";
import Favourites from "../pages/Favourites";
import Cart from "../pages/Cart";

const Header = () => {

  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="header">
      <div className="header__subContainer">
        <div className="header__container-menu">
          <button
            className="menu__btn"
            onClick={() => setIsOpen(true)}
          >
            <i className="bi bi-list"></i>
          </button>
          {isOpen && <MenuList closeMenu={() => setIsOpen(false)} />}
        </div>
        <div className="header__container-searchbar">
          <SearchBar />
        </div>
        <div className="header__container-logo">
          <Link to="/">
            <img className="header__logo" src={Logo} alt="Logo" />
          </Link>
        </div>
        <div className="header__container-favourite">
          <Favourites />
        </div>
        <div className="header__container-cart">
          <Cart />
        </div>
      </div>
    </div>
  );
};

export default Header;
