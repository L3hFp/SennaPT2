import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

const NewsCard = ({ news }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <article className="news-card">
      <img 
        src={news.image} 
        alt={news.title} 
        className="news-image"
      />
      <div className="news-content">
        <div className="news-date">
          <FaCalendarAlt />
          {formatDate(news.publishedAt)}
        </div>
        <h3 className="news-title">{news.title}</h3>
        <p className="news-excerpt">{news.summary}</p>
        <Link to={`/noticias/${news._id}`} className="read-more">
          Ler mais <FaArrowRight />
        </Link>
      </div>
    </article>
  );
};

export default NewsCard;