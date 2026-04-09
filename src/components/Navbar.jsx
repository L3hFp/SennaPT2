import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUserAstronaut } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <FaUserAstronaut />
          SENNA <span>FOREVER</span>
        </Link>
        
        <ul className="nav-links">
          <li><Link to="/">Início</Link></li>
          <li><Link to="/biografia">Biografia</Link></li>
          <li><Link to="/noticias">Notícias</Link></li>
          <li><Link to="/loja">Loja</Link></li>
          <li><Link to="/contato">Contato</Link></li>
          <li>
            <button 
              className="cart-icon"
              onClick={() => setIsCartOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <FaShoppingCart color="#FFE600" />
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;