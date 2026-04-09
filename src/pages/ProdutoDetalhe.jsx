import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaTruck, FaShieldAlt } from 'react-icons/fa';

const ProdutoDetalhe = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
        if (response.data.sizes && response.data.sizes.length > 0) {
          setSelectedSize(response.data.sizes[0]);
        }
      } catch (error) {
        console.error('Erro ao carregar produto:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
  };

  if (loading) return <div className="loading">Carregando...</div>;
  if (!product) return <div>Produto não encontrado</div>;

  return (
    <div className="section">
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '4rem',
        alignItems: 'start'
      }}>
        <div>
          <img 
            src={product.image} 
            alt={product.name}
            style={{
              width: '100%',
              borderRadius: '15px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}
          />
        </div>
        
        <div>
          <span style={{
            color: '#FFE600',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            fontSize: '0.9rem'
          }}>
            {product.category}
          </span>
          
          <h1 style={{
            fontSize: '2.5rem',
            margin: '1rem 0',
            color: '#fff'
          }}>
            {product.name}
          </h1>
          
          <p style={{
            fontSize: '2rem',
            color: '#FFE600',
            fontWeight: 'bold',
            marginBottom: '1.5rem'
          }}>
            R$ {product.price.toFixed(2)}
          </p>
          
          <p style={{
            color: '#aaa',
            lineHeight: '1.8',
            marginBottom: '2rem',
            fontSize: '1.1rem'
          }}>
            {product.description}
          </p>

          {product.sizes && product.sizes.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                color: '#FFE600'
              }}>
                Tamanho:
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      padding: '0.5rem 1rem',
                      border: `2px solid ${selectedSize === size ? '#FFE600' : '#333'}`,
                      background: selectedSize === size ? '#FFE600' : 'transparent',
                      color: selectedSize === size ? '#000' : '#fff',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#FFE600'
            }}>
              Quantidade:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid #FFE600',
                  background: 'transparent',
                  color: '#FFE600',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '1.2rem'
                }}
              >
                -
              </button>
              <span style={{ fontSize: '1.2rem', minWidth: '40px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid #FFE600',
                  background: 'transparent',
                  color: '#FFE600',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '1.2rem'
                }}
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            style={{
              width: '100%',
              padding: '1.2rem',
              background: product.stock === 0 ? '#333' : '#FFE600',
              color: product.stock === 0 ? '#666' : '#000',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginBottom: '2rem'
            }}
          >
            <FaShoppingCart />
            {product.stock === 0 ? 'Produto Esgotado' : 'Adicionar ao Carrinho'}
          </button>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '10px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#aaa' }}>
              <FaTruck color="#FFE600" />
              <span>Envio para todo Brasil</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#aaa' }}>
              <FaShieldAlt color="#FFE600" />
              <span>Compra 100% Segura</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProdutoDetalhe;