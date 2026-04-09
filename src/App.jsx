import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Biografia from './pages/Biografia';
import Noticias from './pages/Noticias';
import Loja from './pages/Loja';
import ProdutoDetalhe from './pages/ProdutoDetalhe';
import Contato from './pages/Contato';
import Cart from './components/Cart';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/biografia" element={<Biografia />} />
              <Route path="/noticias" element={<Noticias />} />
              <Route path="/loja" element={<Loja />} />
              <Route path="/loja/produto/:id" element={<ProdutoDetalhe />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/carrinho" element={<Cart />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;