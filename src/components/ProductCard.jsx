import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : null
  );

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize);
  };

  return (
    <div className="product-card">
      <Link to={`/loja/produto/${product._id}`}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
        />
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">
          R$ {product.price.toFixed(2)}
        </p>
        
        {product.sizes && product.sizes.length > 0 && (
          <div style={{ marginBottom: '1rem' }}>
            <select 
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem',
                background: '#1a1a1a',
                color: '#fff',
                border: '1px solid #FFE600',
                borderRadius: '5px'
              }}
            >
              {product.sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        )}
        
        <button 
          className="btn-add-cart"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <FaShoppingCart style={{ marginRight: '0.5rem' }} />
          {product.stock === 0 ? 'Esgotado' : 'Adicionar'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;