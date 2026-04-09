import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Ayrton Senna</h1>
        <p className="hero-subtitle">O Maior de Todos os Tempos</p>
        <blockquote className="hero-quote">
          "Se você não está disposto a arriscar o incomum, 
          terá que se contentar com o comum."
        </blockquote>
        <div>
          <Link to="/biografia" className="btn-primary">
            Conheça a História
          </Link>
          <Link to="/loja" className="btn-secondary">
            Visite a Loja
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;