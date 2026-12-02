import type { Product } from './catalog';

type ProductMedia = { src: string; alt: string; label: string; caption: string; treatment: 'site' | 'studio' };

export const productMedia: Partial<Record<Product['slug'], ProductMedia>> = {
  'esteiras-para-embalamento': { src: '/images/esteira-e5000.webp', alt: 'Esteira azul E-5000 movimentando bananas em uma unidade de embalamento', label: 'Modelo E-5000', caption: 'Esteira E-5000 em operação na linha de embalamento de bananas.', treatment: 'site' },
  'carretilhas-para-cabo-aereo': { src: '/images/carretilha-gb01.webp', alt: 'Carretilha GB.01 com gancho curvo, duas roldanas e placa metálica', label: 'Conjunto GB.01', caption: 'Carretilha do conjunto GB.01. Recorte do catálogo Agrocabo.', treatment: 'studio' },
  roldanas: { src: '/images/roldanas-gb01.webp', alt: 'Vista aproximada das roldanas do conjunto GB.01', label: 'Detalhe GB.01', caption: 'Detalhe das roldanas no conjunto GB.01. Recorte do catálogo Agrocabo.', treatment: 'studio' },
};

export const productNotes: Partial<Record<Product['slug'], { title: string; text: string }[]>> = {
  roldanas: [
    { title: 'Material', text: 'Rodas em ferro fundido.' },
    { title: 'Acabamento', text: 'As rodas passam por oxidação negra.' },
    { title: 'Substituição', text: 'As rodas desgastadas podem ser substituídas com reaproveitamento dos demais componentes.' },
  ],
  'carretilhas-para-cabo-aereo': [
    { title: 'Referência', text: 'Conjunto GB.01 do catálogo Agrocabo.' },
    { title: 'Espaçador', text: 'Fabricado em tubo de aço galvanizado.' },
    { title: 'Corrente', text: 'Consulte a opção de fornecimento da carretilha com corrente para o engate.' },
  ],
};
