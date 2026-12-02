import { ArrowRight, ArrowUpRight, BadgeCheck, ClipboardCheck, Factory, Leaf, Mail, MapPin, MessageCircle, SlidersHorizontal, Zap } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'wouter';
import { Diagram, SystemDiagram } from '../components/diagrams';
import { Faq } from '../components/faq';
import { useSeo } from '../hooks/use-seo';
import { usePageMotion } from '../hooks/use-page-motion';
import { productMedia } from '../lib/product-media';
import { Footer, Header, SectionTag } from '../components/site';
import { address, categories, email, maps, products, whatsapp, type Category } from '../lib/catalog';

const applications = [
  { icon: Leaf, title: 'Transporte na colheita', copy: 'O cabo aéreo liga a área de colheita ao ponto de recebimento, conduzindo os frutos em suportes suspensos.' },
  { icon: Factory, title: 'Beneficiamento e embalagem', copy: 'Piscinas e esteiras integram etapas da pós-colheita, do beneficiamento ao embalamento.' },
  { icon: Zap, title: 'Linhas de eletrificação', copy: 'Soluções em equipamentos avaliadas conforme os requisitos de cada projeto.' },
];
const values = [
  { title: 'Missão', copy: 'Melhorar a automação dos processos produtivos dos clientes com novos produtos.' },
  { title: 'Visão', copy: 'Ser referência nacional na fabricação de equipamentos para agricultura e linhas de eletrificação.' },
  { title: 'Negócio', copy: 'Soluções em equipamentos para agricultura e linhas de eletrificação.' },
];
const strengths = [
  { icon: SlidersHorizontal, title: 'Projetos personalizados', copy: 'O projeto considera a cultura, o terreno e a rotina de trabalho de cada cliente.' },
  { icon: ClipboardCheck, title: 'Controle de qualidade', copy: 'Planejamento e execução seguem um sistema de qualidade interno.' },
  { icon: BadgeCheck, title: 'Garantia nos projetos', copy: 'Os termos aplicáveis são tratados diretamente com a equipe comercial.' },
];

function QuoteForm({ solution }: { solution: string }) {
  const [status, setStatus] = useState('');
  const [fallback, setFallback] = useState('');
  const initialMessage = products.some((p) => p.title === solution) ? `Gostaria de solicitar um orçamento para: ${solution}.` : '';
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const contact = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !contact || !message) {
      setStatus('Preencha o nome, o e-mail e a mensagem.');
      setFallback('');
      return;
    }
    const text = `Olá, Agrocabo! Gostaria de solicitar um orçamento.\n\nNome: ${name}\nE-mail: ${contact}\nMensagem: ${message}`;
    const url = `${whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setFallback(url);
    setStatus('Finalize o envio no WhatsApp.');
  }
  return <form id="orcamento" className="quote-form" onSubmit={submit}>
    <h3>Solicite um orçamento</h3>
    <p>Informe a cultura, a etapa da operação e o que precisa movimentar ou processar. Se for reposição, inclua a referência da peça.</p>
    <div className="form-row"><label>Nome<input name="name" autoComplete="name" placeholder="Seu nome" required maxLength={120} /></label><label>E-mail<input name="email" type="email" autoComplete="email" placeholder="voce@empresa.com" required maxLength={180} /></label></div>
    <label>Mensagem<textarea name="message" placeholder="Descreva sua necessidade" rows={4} required maxLength={1200} defaultValue={initialMessage} /></label>
    <button className="button button-solid" type="submit">Continuar no WhatsApp <ArrowUpRight size={18} /></button>
    <small>Você poderá revisar e enviar a mensagem no WhatsApp.</small>
    <p className="form-status" role="status">{status}{fallback && <> Se a janela não abrir, <a className="fallback-link" href={fallback} target="_blank" rel="noreferrer">abra a mensagem aqui</a>.</>}</p>
  </form>;
}

export default function Index() {
  const main = useRef<HTMLElement>(null);
  usePageMotion(main);
  useSeo('Cabo aéreo e equipamentos agrícolas | Agrocabo', 'Conheça o teleférico rural, as esteiras para embalamento, as piscinas para beneficiamento e os componentes da Agrocabo, em Schroeder, SC. Solicite um orçamento.', '/images/esteira-e5000.webp');
  const [filter, setFilter] = useState<Category | 'Todas'>('Todas');
  const filtered = filter === 'Todas' ? products : products.filter((product) => product.category === filter);
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' }));
  }, []);
  const solution = new URLSearchParams(window.location.search).get('solucao') ?? '';
  return <>
    <Header />
    <main id="conteudo" ref={main}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-stage">
          <div className="hero-picture"><img className="hero-photo" src="/images/cabo-aereo-ilustrativo.webp" alt="Cena ilustrativa de cachos de banana transportados por cabo aéreo em uma plantação" fetchPriority="high" width={2560} height={1440} /></div>
          <span className="hero-scene">Cena ilustrativa</span>
          <div className="container hero-inner">
            <div className="hero-panel">
              <div className="eyebrow"><i aria-hidden="true" />Cabo aéreo e equipamentos agrícolas</div>
              <h1 id="hero-title">Engenharia para<br className="hero-break" /> a sua <em>colheita.</em></h1>
              <p>Soluções para transportar, beneficiar e embalar sua produção, da lavoura à linha de embalagem.</p>
              <a className="button button-solid" href="#solucoes">Explorar soluções <ArrowRight size={17} /></a>
            </div>
            <div className="hero-origin"><MapPin size={15} aria-hidden="true" /> Schroeder, SC <span aria-hidden="true">·</span> Desde 2010</div>
          </div>
        </div>
      </section>
      <section id="solucoes" className="section catalog"><div className="container">
        <SectionTag number="01">Portfólio de soluções</SectionTag>
        <div className="section-heading" data-reveal><h2>Equipamentos agrícolas<span>.</span></h2><p>Encontre a solução para a sua etapa: transporte da colheita, beneficiamento, embalagem ou reposição de componentes.</p></div>
        <div className="filters" role="group" aria-label="Filtrar soluções">
          {(['Todas', ...categories] as const).map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <p className="sr-only" role="status">{filtered.length} {filtered.length === 1 ? 'solução encontrada' : 'soluções encontradas'}</p>
        <div className="product-grid" data-catalog-view={filter === 'Todas' ? 'all' : 'filtered'}>
          {filtered.map((product) => {
            const media = productMedia[product.slug];
            const cable = product.slug === 'teleferico-rural';
            const isFeatured = cable || product.slug === 'esteiras-para-embalamento';
            const visual = cable ? 'landscape' : media?.treatment ?? 'schematic';
            const className = `product-card${isFeatured ? ' product-featured' : ''}${product.slug === 'representacao-bamak' ? ' product-partner' : ''}`;
            return <Link key={product.slug} to={`/solucoes/${product.slug}`} className={className} aria-labelledby={`card-${product.slug}`}>
              <div className={`art-surface product-art product-art-${visual}${cable || media ? ' photo-card' : ''}`}>
                {cable ? <img src="/images/cabo-aereo-ilustrativo.webp" alt="Cachos de banana transportados por cabo aéreo, em cena ilustrativa" loading="lazy" decoding="async" /> : media ? <img src={media.src} alt={media.alt} loading="lazy" decoding="async" /> : <Diagram kind={product.art} />}
                <span className="art-note">{media?.label ?? (cable ? 'Cena ilustrativa' : 'Esquema conceitual')}</span>
              </div>
              <div className="product-copy"><div className="product-category">{product.category}</div><h3 id={`card-${product.slug}`}>{product.title}</h3><p>{product.summary}</p><span className="card-link" aria-hidden="true">Ver detalhes <ArrowUpRight size={16} /></span></div>
            </Link>;
          })}
        </div>
      </div></section>
      <section id="engenharia" className="section engineering"><div className="container engineering-grid">
        <div data-reveal><SectionTag number="02">Engenharia e aplicações</SectionTag><h2>Da colheita<br /> à embalagem<span>.</span></h2><p className="intro">Trace o caminho do fruto na sua operação. Da área de colheita à embalagem, cada etapa pede um equipamento diferente.</p>
          <ul className="application-list">{applications.map(({ icon: Icon, title, copy }) => <li key={title}><Icon size={21} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ul>
        </div>
        <figure className="engineering-figure art-surface" data-reveal><div><span>ESQUEMA DE APLICAÇÃO</span><span>01 / CABO AÉREO</span></div><SystemDiagram /><figcaption>Transporte suspenso de frutos · Esquema conceitual, sem escala.</figcaption></figure>
      </div></section>
      <section id="empresa" className="section company"><div className="container company-grid">
        <div data-reveal><SectionTag number="03">A empresa</SectionTag><h2>Engenharia feita<br /> em Santa Catarina<span>.</span></h2><p className="intro">Desde 2010, a Agrocabo fabrica equipamentos e desenvolve projetos de automação para a agricultura em Schroeder, no norte de Santa Catarina.</p><div className="company-location"><MapPin size={17} /> Schroeder · Santa Catarina</div></div>
        <div className="values" data-reveal>{values.map(({ title, copy }, index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
      </div><figure className="container company-photo" data-reveal><img src="/images/agrocabo-campo.webp" alt="Grupo de pessoas com camisetas Agrocabo diante de uma lavoura" width={1440} height={804} loading="lazy" decoding="async" /><figcaption><span>AGROCABO / NO CAMPO</span><span>Imagem institucional</span></figcaption></figure></section>
      <section id="diferenciais" className="section strengths"><div className="container"><SectionTag number="04">Diferenciais</SectionTag><h2>Como trabalhamos<span>.</span></h2><div className="strength-grid" data-reveal>{strengths.map(({ icon: Icon, title, copy }) => <article key={title}><div className="strength-icon"><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></div><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      <Faq />
      <section id="contato" className="section contact"><div className="container contact-grid">
        <div data-reveal><SectionTag number="06">Contato comercial</SectionTag><h2>Fale com<br /> a Agrocabo<span>.</span></h2><p className="intro">Vai instalar uma linha, adaptar um processo ou repor uma peça? Conte o que precisa para conversarmos sobre a solução mais adequada.</p>
          <address className="contacts">
            <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19} /><span><strong>WhatsApp</strong><span>(47) 3374-0778</span></span><ArrowUpRight size={16} /></a>
            <a href={`mailto:${email}`}><Mail size={19} /><span><strong>E-mail</strong><span>{email}</span></span><ArrowUpRight size={16} /></a>
            <a href={maps} target="_blank" rel="noreferrer"><MapPin size={19} /><span><strong>Endereço</strong><span>{address}<br />CEP 89275-000 · Schroeder – SC</span></span><ArrowUpRight size={16} /></a>
          </address>
        </div><QuoteForm solution={solution} />
      </div></section>
    </main>
    <Footer />
  </>;
}
