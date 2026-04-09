import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Loja = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'roupas', name: 'Roupas' },
    { id: 'acessorios', name: 'Acessórios' },
    { id: 'miniaturas', name: 'Miniaturas' },
    { id: 'posters', name: 'Posters' },
    { id: 'livros', name: 'Livros' }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = '/api/products';
        const params = new URLSearchParams();
        
        if (category !== 'all') {
          params.append('category', category);
        }
        if (searchTerm) {
          params.append('search', searchTerm);
        }
        
        if (params.toString()) {
          url += `?${params.toString()}`;
        }
        
        const response = await axios.get(url);
        setProducts(response.data);
      } catch (error) {
        console.error('Erro ao carregar produtos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, searchTerm]);

  return (
    <div className="section">
      <h2 className="section-title">Loja Oficial</h2>
      
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '2rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <input
          type="text"
          placeholder="Buscar produtos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '0.8rem 1.5rem',
            borderRadius: '25px',
            border: '1px solid #FFE600',
            background: 'rgba(0,0,0,0.5)',
            color: '#fff',
            minWidth: '250px',
            fontSize: '1rem'
          }}
        />
      </div>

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
        <div className="loading">Carregando produtos...</div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#aaa' }}>
          Nenhum produto encontrado.
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Loja;