import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contato = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="section">
      <h2 className="section-title">Entre em Contato</h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '4rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div>
          <h3 style={{ color: '#FFE600', marginBottom: '2rem', fontSize: '1.8rem' }}>
            Informações de Contato
          </h3>
          
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <FaMapMarkerAlt size={24} color="#FFE600" />
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Endereço</strong>
                <span style={{ color: '#aaa' }}>Av. Senna, 1000 - São Paulo, SP</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <FaPhone size={24} color="#FFE600" />
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Telefone</strong>
                <span style={{ color: '#aaa' }}>(11) 9999-9999</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <FaEnvelope size={24} color="#FFE600" />
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Email</strong>
                <span style={{ color: '#aaa' }}>contato@sennaforever.com</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FaClock size={24} color="#FFE600" />
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Horário</strong>
                <span style={{ color: '#aaa' }}>Seg - Sex: 9h às 18h</span>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-group">
            <label>Nome Completo</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Assunto</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Mensagem</label>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              style={{ resize: 'vertical' }}
            />
          </div>
          
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            Enviar Mensagem
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contato;