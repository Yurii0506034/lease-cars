import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Header = () => {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      
      // Логіка: показуємо хедер, якщо крутимо вгору або якщо ми в самому верху сторінки
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  // Стилі для фіксації та анімації появи/зникнення
  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: '#151515', // Темний фон як в оригіналі
    transition: 'transform 0.3s ease-in-out',
    transform: visible ? 'translateY(0)' : 'translateY(-100%)'
  };

  return (
    <header className="header" style={headerStyle}>
      <div className="container">
        <div className="header__inner">
          <Link className="logo" to="/">
            <img className="logo__img" src="/images/logo.svg" alt="D&M Leasing" />
          </Link>
          <nav className="menu">
            <button className="menu__btn">
              <span></span>
              <span></span>
              <span></span>
            </button>
            <ul className="menu__list">
              <li className="menu__list-item">
                <NavLink 
                  to="/new-cars" 
                  className={({ isActive }) => isActive ? "menu__list-link menu__list-link--active" : "menu__list-link"}
                >
                  NEW CARS
                </NavLink>
              </li>
              <li className="menu__list-item">
                <NavLink 
                  to="/pre-owned" 
                  className={({ isActive }) => isActive ? "menu__list-link menu__list-link--active" : "menu__list-link"}
                >
                  PRE-OWNED CARS
                </NavLink>
              </li>
              <li className="menu__list-item">
                <NavLink 
                  to="/finance" 
                  className={({ isActive }) => isActive ? "menu__list-link menu__list-link--active" : "menu__list-link"}
                >
                  FINANCE
                </NavLink>
              </li>
              <li className="menu__list-item">
                <NavLink 
                  to="/lease-vs-buy" 
                  className={({ isActive }) => isActive ? "menu__list-link menu__list-link--active" : "menu__list-link"}
                >
                  LEASE VS BUY
                </NavLink>
              </li>
              <li className="menu__list-item">
                <NavLink 
                  to="/contacts" 
                  className={({ isActive }) => isActive ? "menu__list-link menu__list-link--active" : "menu__list-link"}
                >
                  CONTACT US
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;