import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import NewsCard from '../components/NewsCard';
import { Link } from 'react-router-dom';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, newsRes] = await Promise.all([
          axios.get('/api/products?featured=true&limit=4'),
          axios.get('/api/news?limit=3')
        ]);
        
        setFeaturedProducts(productsRes.data);
        setLatestNews(newsRes.data);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <Hero />
      
      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <span className="stat-number">3x</span>
            <span className="stat-label">Campeão Mundial</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">41</span>
            <span className="stat-label">Vitórias</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">65</span>
            <span className="stat-label">Pole Positions</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">161</span>
            <span className="stat-label">GPs Disputados</span>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <h2 className="section-title">Produtos em Destaque</h2>
        {loading ? (
          <div className="loading">Carregando...</div>
        ) : (
          <>
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/loja" className="btn-primary">
                Ver Todos os Produtos
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Latest News */}
      <section className="section" style={{ background: '#0a0a0a' }}>
        <h2 className="section-title">Últimas Notícias</h2>
        {loading ? (
          <div className="loading">Carregando...</div>
        ) : (
          <>
            <div className="news-grid">
              {latestNews.map(news => (
                <NewsCard key={news._id} news={news} />
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/noticias" className="btn-secondary">
                Ver Todas as Notícias
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Quote Section */}
      <section style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(https://www.transparenttextures.com/patterns/carbon-fibre.png)',
        textAlign: 'center'
      }}>
        <blockquote style={{
          fontSize: '2rem',
          fontStyle: 'italic',
          color: '#FFE600',
          maxWidth: '800px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          "O segundo é sempre o primeiro dos perdedores."
        </blockquote>
        <p style={{
          marginTop: '1.5rem',
          color: '#aaa',
          fontSize: '1.2rem'
        }}>
          — Ayrton Senna
        </p>
      </section>
    </div>
  );
};

export default Home;