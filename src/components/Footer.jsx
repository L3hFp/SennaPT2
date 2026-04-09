import React from 'react';
import { FaInstagram, FaTwitter, FaFacebook, FaYoutube, FaUserAstronaut } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3><FaUserAstronaut /> SENNA FOREVER</h3>
          <p>
            Celebrando o legado do maior piloto de todos os tempos. 
            Ayrton Senna vive em nossos corações para sempre.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Links Rápidos</h3>
          <p><Link to="/">Início</Link></p>
          <p><Link to="/biografia">Biografia</Link></p>
          <p><Link to="/noticias">Notícias</Link></p>
          <p><Link to="/loja">Loja Oficial</Link></p>
        </div>
        
        <div className="footer-section">
          <h3>Categorias</h3>
          <p><Link to="/loja?category=roupas">Roupas</Link></p>
          <p><Link to="/loja?category=miniaturas">Miniaturas</Link></p>
          <p><Link to="/loja?category=acessorios">Acessórios</Link></p>
          <p><Link to="/loja?category=livros">Livros</Link></p>
        </div>
        
        <div className="footer-section">
          <h3>Contato</h3>
          <p>Email: contato@sennaforever.com</p>
          <p>Tel: (11) 9999-9999</p>
          <p>São Paulo, Brasil</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Senna Forever. Todos os direitos reservados.</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
          Este é um projeto de homenagem. Não afiliado oficialmente à Família Senna.
        </p>
      </div>
    </footer>
  );
};

export default Footer;