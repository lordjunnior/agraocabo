import { Pause, Play } from 'lucide-react';
import { useState } from 'react';

const phrases = [
  'Engenharia aplicada à agricultura',
  'Cabo aéreo para o transporte da colheita',
  'Da colheita à embalagem',
  'Projetos pensados para cada operação',
  'Equipamentos para linhas de eletrificação',
  'Desde 2010 em Schroeder, SC',
];

export function HeroTicker() {
  const [paused, setPaused] = useState(false);
  return <div className="hero-ticker" data-paused={paused}>
      <div className="ticker-viewport">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((cycle) => <div className="ticker-group" key={cycle}>{phrases.map((phrase) => <span key={phrase}><i />{phrase}</span>)}</div>)}
        </div>
        <ul className="ticker-static container" aria-label="A Agrocabo em poucas palavras">{phrases.map((phrase) => <li key={phrase}>{phrase}</li>)}</ul>
      </div>
      <button className="ticker-control" type="button" aria-label={paused ? 'Retomar faixa de frases' : 'Pausar faixa de frases'} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
  </div>;
}
