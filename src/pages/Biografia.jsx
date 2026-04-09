import React from 'react';

const Biografia = () => {
  const milestones = [
    { year: '1960', event: 'Nascimento', desc: 'Ayrton Senna da Silva nasce em São Paulo, Brasil' },
    { year: '1973', event: 'Primeiro Kart', desc: 'Inicia sua carreira no kart aos 13 anos' },
    { year: '1981', event: 'Fórmula Ford', desc: 'Campeão da Fórmula Ford 1600 na Inglaterra' },
    { year: '1984', event: 'Fórmula 1', desc: 'Estreia na F1 pela equipe Toleman' },
    { year: '1985', event: 'Lotus', desc: 'Primeira vitória em Portugal, chuva de talento' },
    { year: '1988', event: 'Primeiro Título', desc: 'Campeão Mundial pela McLaren' },
    { year: '1990', event: 'Bicampeonato', desc: 'Segundo título mundial' },
    { year: '1991', event: 'Tricampeonato', desc: 'Terceiro título, o último' },
    { year: '1994', event: 'Imola', desc: 'Tragédia em Ímola, eterno herói' }
  ];

  return (
    <div className="bio-section">
      <div className="bio-container">
        <div className="bio-image">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ayrton_Senna_8_%28cropped%29.jpg/800px-Ayrton_Senna_8_%28cropped%29.jpg" 
            alt="Ayrton Senna"
          />
        </div>
        
        <div className="bio-content">
          <h2>A Lenda de Ayrton Senna</h2>
          <p>
            Ayrton Senna da Silva nasceu em São Paulo, em 21 de março de 1960. 
            Desde cedo, demonstru talento excepcional para o automobilismo, 
            começando no kart aos 13 anos.
          </p>
          <p>
            Sua carreira na Fórmula 1 foi marcada por três títulos mundiais 
            (1988, 1990 e 1991), 41 vitórias e 65 pole positions. Mas mais 
            do que números, Senna deixou um legado de paixão, determinação 
            e busca pela perfeição.
          </p>
          <p>
            Sua habilidade na chuva, sua capacidade de extrair o máximo de 
            qualquer máquina e sua conexão única com o público brasileiro o 
            transformaram no maior ídolo do esporte nacional.
          </p>
          
          <div className="timeline">
            <h3 style={{ color: '#FFE600', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
              Linha do Tempo
            </h3>
            {milestones.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h4>{item.event}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Biografia;