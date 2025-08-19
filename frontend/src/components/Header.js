import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { FaGavel, FaBars, FaTimes } from 'react-icons/fa';

const HeaderContainer = styled.header`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  font-size: 24px;
  font-weight: 700;
  color: #1a365d;
  
  svg {
    margin-right: 10px;
    color: #3182ce;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 30px;
  
  @media (max-width: 768px) {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 20px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
    transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
    transition: transform 0.3s ease;
    z-index: 999;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #2d3748;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    color: #3182ce;
    background: rgba(49, 130, 206, 0.1);
  }
  
  ${props => props.active && `
    color: #3182ce;
    background: rgba(49, 130, 206, 0.1);
    
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 2px;
      background: #3182ce;
      border-radius: 1px;
    }
  `}
`;

const MenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 20px;
  color: #2d3748;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/" onClick={closeMenu}>
          <FaGavel />
          ЛексПрофи
        </Logo>
        
        <NavLinks isOpen={isMenuOpen}>
          <NavLink 
            to="/" 
            active={location.pathname === '/' ? 1 : 0}
            onClick={closeMenu}
          >
            Главная
          </NavLink>
          <NavLink 
            to="/consultation" 
            active={location.pathname === '/consultation' ? 1 : 0}
            onClick={closeMenu}
          >
            Консультация
          </NavLink>
          <NavLink 
            to="/services" 
            active={location.pathname === '/services' ? 1 : 0}
            onClick={closeMenu}
          >
            Услуги
          </NavLink>
          <NavLink 
            to="/about" 
            active={location.pathname === '/about' ? 1 : 0}
            onClick={closeMenu}
          >
            О нас
          </NavLink>
          <NavLink 
            to="/contacts" 
            active={location.pathname === '/contacts' ? 1 : 0}
            onClick={closeMenu}
          >
            Контакты
          </NavLink>
        </NavLinks>
        
        <MenuToggle onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </MenuToggle>
      </Nav>
    </HeaderContainer>
  );
}

export default Header;