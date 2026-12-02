import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import { useParams } from 'wouter';
import { Diagram } from '../components/diagrams';
import { Footer, Header, SectionTag } from '../components/site';
import { useSeo } from '../hooks/use-seo';
import { productMedia, productNotes } from '../lib/product-media';
import { products, type Product } from '../lib/catalog';

const tones = {
  'Transporte aéreo': 'cabo',
  Beneficiamento: 'beneficiamento',
  Componentes: 'componentes',
  Representação: 'representacao',
} as const;

const quoteGuides = {
  'Transporte aéreo': 'Informe o tipo de carga, a cultura e o trajeto que você precisa cobrir.',
  Beneficiamento: 'Descreva o fruto, as etapas da linha e o espaço disponível na área de processamento.',
  Componentes: 'Se tiver a referência da peça ou do conjunto, inclua na mensagem para a equipe verificar a compatibilidade.',
  Representação: 'Informe qual equipamento BAMAK procura e onde pretende utilizá-lo.',
} as const;

export function NotFound() {
  useSeo('Página não encontrada | Agrocabo', 'Volte ao catálogo de equipamentos agrícolas da Agrocabo.', '/images/agrocabo-logo.webp', undefined, true);
  return <><Header /><main id="conteudo" className="section not-found"><div className="container"><h1>Página não encontrada.</h1><a className="return-link" href="/#solucoes"><ArrowLeft size={18} /> Voltar ao catálogo</a></div></main><Footer /></>;
}

function ProductDetail({ product }: { product: Product }) {
  const photo = productMedia[product.slug];
  const notes = productNotes[product.slug];
  const title = product.slug === 'roldanas' ? 'Roldanas para cabo aéreo' : product.title;
  const quoteUrl = `/?solucao=${encodeURIComponent(product.title)}#orcamento`;
  const related = products.filter((item) => item.slug !== product.slug).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 3);
  const origin = window.location.origin;
  const breadcrumb = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Soluções', item: `${origin}/#solucoes` },
      { '@type': 'ListItem', position: 3, name: title, item: `${origin}/solucoes/${product.slug}` },
    ],
  });
  useSeo(`${title} | Agrocabo`, `${product.summary} Veja a aplicação e solicite um orçamento com a Agrocabo.`, photo?.src ?? '/images/agrocabo-logo.webp', breadcrumb);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [product]);
  return <><Header /><main id="conteudo" className="product-detail">
    <div className="detail-hero" data-tone={tones[product.category]}><div className="container">
      <nav className="detail-crumb" aria-label="Caminho da página"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/#solucoes">Soluções</a><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
      <div className="detail-grid"><div><SectionTag number={String(products.indexOf(product) + 1).padStart(2, '0')}>{product.category}</SectionTag><h1>{title}</h1><p className="intro">{product.summary}</p><a className="button button-solid" href={quoteUrl}>Solicitar orçamento <ArrowUpRight size={18} /></a></div>
      <figure className={`art-surface detail-art${photo ? ` detail-photo ${photo.treatment}` : ''}`}>{photo ? <img src={photo.src} alt={photo.alt} /> : <Diagram kind={product.art} />}<figcaption>{photo?.caption ?? 'Esquema conceitual, sem escala.'}</figcaption></figure></div>
    </div></div>
    <div className="container detail-content">
      <section className="detail-application"><div><h2>Como se aplica<span>.</span></h2><p>{product.application}</p></div><aside><h3>O que incluir no orçamento?</h3><p>{quoteGuides[product.category]}</p><a className="return-link" href={quoteUrl}>Enviar detalhes para a Agrocabo <ArrowUpRight size={16} /></a></aside></section>
      {notes && <section className="detail-notes"><h2>Notas técnicas<span>.</span></h2><dl className="technical-notes">{notes.map(({ title: note, text }) => <div key={note}><dt>{note}</dt><dd>{text}</dd></div>)}</dl></section>}
      <section className="detail-related"><h2>Veja também<span>.</span></h2><div>{related.map((item) => <a key={item.slug} href={`/solucoes/${item.slug}`}><span><small>{item.category}</small><strong>{item.title}</strong></span><ArrowUpRight size={18} /></a>)}</div></section>
    </div>
  </main><Footer /></>;
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((entry) => entry.slug === slug);
  return product ? <ProductDetail product={product} /> : <NotFound />;
}
