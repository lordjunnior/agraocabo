import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import { useScrollProgress } from '../hooks/use-page-motion';
import { email } from '../lib/catalog';

export function Brand() {
  return <a className="brand" href="/" aria-label="Agrocabo — início">
    <img src="/images/agrocabo-logo.webp" alt="" width={44} height={44} />
    <span>AGROCABO</span>
  </a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const update = () => header.current?.toggleAttribute('data-scrolled', window.scrollY > 38);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useScrollProgress(progress);
  return <header className="site-header" ref={header} onKeyDown={(event) => {
    if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); }
  }}>
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <div className="container header-inner">
      <Brand />
      <button className="icon-button menu-button" ref={menuButton} type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-controls="site-nav" aria-expanded={open}>{open ? <X size={23} /> : <Menu size={23} />}</button>
      <nav id="site-nav" aria-label="Navegação principal" className={open ? 'nav open' : 'nav'}>
        <a href="/#solucoes" onClick={() => setOpen(false)}>Soluções</a>
        <a href="/#empresa" onClick={() => setOpen(false)}>Empresa</a>
        <a href="/#faq" onClick={() => setOpen(false)}>FAQ</a>
        <a href="/#contato" onClick={() => setOpen(false)}>Contato</a>
      </nav>
      <a href="/#orcamento" className="button button-outline header-cta">Orçamento <ArrowUpRight size={16} /></a>
    </div>
    <div className="scroll-progress" ref={progress} aria-hidden="true" />
  </header>;
}

export function SectionTag({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-tag"><span>{number}</span><i aria-hidden="true" />{children}</div>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-main"><div><Brand /><p>Agrocabo Indústria Metalúrgica Ltda.<br />Schroeder, Santa Catarina</p></div><nav aria-label="Links do rodapé"><a href="/#empresa">Empresa</a><a href="/#solucoes">Soluções</a><a href="/#faq">FAQ</a><a href="/#contato">Contato</a></nav><a className="footer-email" href={`mailto:${email}`}>{email} <ArrowUpRight size={16} /></a></div>
    <div className="footer-end"><small>© {new Date().getFullYear()} Agrocabo</small><small>CNPJ 12.843.929/0001-61</small></div>
  </div></footer>;
}
