import { ArrowUpRight, Plus } from 'lucide-react';
import { SectionTag } from './site';

const questions = [
  { title: 'Quais soluções a Agrocabo oferece?', answer: <>A Agrocabo oferece teleférico rural, componentes para cabo aéreo, esteiras para embalamento e piscinas para beneficiamento de frutos. A empresa também atua com equipamentos para linhas de eletrificação. Veja o <a href="#solucoes">portfólio de soluções</a>.</> },
  { title: 'Como funciona o teleférico rural?', answer: <>Os frutos são presos a suportes que deslizam pelo cabo aéreo até o ponto de recebimento. O traçado depende do terreno, da cultura e do local de destino da carga.</> },
  { title: 'É possível adaptar o projeto à minha operação?', answer: <>Sim. Os projetos consideram as características da operação. Informe a cultura, o espaço disponível e o que precisa movimentar ou processar para orientar a conversa inicial.</> },
  { title: 'Posso solicitar roldanas ou carretilhas de reposição?', answer: <>Entre em contato com a referência da peça ou do conjunto. Se tiver, envie também uma foto do componente e informações sobre o cabo, para que a equipe possa avaliar a compatibilidade.</> },
  { title: 'Como solicito um orçamento?', answer: <>Preencha o <a href="#orcamento">formulário de orçamento</a> com seu nome, e-mail e uma descrição da necessidade. Ele abre o WhatsApp com a mensagem pronta para você revisar e enviar.</> },
];

export function Faq() {
  return <section id="faq" className="section faq" aria-labelledby="faq-title"><div className="container faq-grid">
    <div data-reveal><SectionTag number="05">FAQ</SectionTag><h2 id="faq-title">Perguntas<br /> frequentes<span>.</span></h2><p className="intro">Tire dúvidas sobre os equipamentos, os projetos e como pedir um orçamento.</p><a className="return-link" href="#contato">Fale com a Agrocabo <ArrowUpRight size={17} /></a></div>
    <div className="faq-items" data-reveal>{questions.map(({ title, answer }, i) => <details key={title} name="agrocabo-faq">
      <summary><span className="faq-number" aria-hidden="true">0{i + 1}</span><span>{title}</span><Plus size={21} strokeWidth={1.6} aria-hidden="true" /></summary>
      <div className="faq-answer"><p>{answer}</p></div>
    </details>)}</div>
  </div></section>;
}
