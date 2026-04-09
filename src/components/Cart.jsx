import React from 'react';
import { FaTimes, FaTrash, FaPlus, FaMinus, FaShoppingBag } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity,
    totalPrice,
    clearCart
  } = useCart();
  
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/contato');
  };

  return (
    <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2><FaShoppingBag /> Seu Carrinho</h2>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>
            <FaTimes />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: '#aaa' }}>
            <FaShoppingBag size={50} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>Seu carrinho está vazio</p>
            <button 
              className="btn-primary" 
              style={{ marginTop: '1rem' }}
              onClick={() => {
                setIsCartOpen(false);
                navigate('/loja');
              }}
            >
              Ir à Loja
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div key={`${item._id}-${item.size}`} className="cart-item">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="cart-item-image"
                  />
                  <div className="cart-item-details">
                    <div className="cart-item-name">{item.name}</div>
                    {item.size && (
                      <div style={{ color: '#aaa', fontSize: '0.9rem' }}>
                        Tamanho: {item.size}
                      </div>
                    )}
                    <div className="cart-item-price">
                      R$ {item.price.toFixed(2)}
                    </div>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item._id, item.size, item.quantity - 1)}
                      >
                        <FaMinus size={12} />
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)}
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                  </div>
                  <button 
                    className="remove-item"
                    onClick={() => removeFromCart(item._id, item.size)}
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <span>R$ {totalPrice.toFixed(2)}</span>
              </div>
              <button className="btn-checkout" onClick={handleCheckout}>
                Finalizar Compra
              </button>
              <button 
                onClick={clearCart}
                style={{
                  width: '100%',
                  marginTop: '1rem',
                  padding: '0.8rem',
                  background: 'transparent',
                  border: '1px solid #e10600',
                  color: '#e10600',
                  borderRadius: '10px',
                  cursor: 'pointer'
                }}
              >
                Limpar Carrinho
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;