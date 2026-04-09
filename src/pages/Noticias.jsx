import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NewsCard from '../components/NewsCard';

const Noticias = () => {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'Todas' },
    { id: 'historia', name: 'História' },
    { id: 'legado', name: 'Legado' },
    { id: 'atualidade', name: 'Atualidade' },
    { id: 'eventos', name: 'Eventos' }
  ];

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const url = category === 'all' 
          ? '/api/news' 
          : `/api/news?category=${category}`;
        const response = await axios.get(url);
        setNews(response.data);
      } catch (error) {
        console.error('Erro ao carregar notícias:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]);

  return (
    <div className="section">
      <h2 className="section-title">Notícias e Atualizações</h2>
      
      <div className="filters">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`filter-btn ${category === cat.id ? 'active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Carregando notícias...</div>
      ) : (
        <div className="news-grid">
          {news.map(item => (
            <NewsCard key={item._id} news={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Noticias;