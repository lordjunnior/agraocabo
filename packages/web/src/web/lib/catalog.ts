export type Category = 'Transporte aéreo' | 'Beneficiamento' | 'Componentes' | 'Representação';

export const categories: Category[] = ['Transporte aéreo', 'Beneficiamento', 'Componentes', 'Representação'];

export const products = [
  { slug: 'teleferico-rural', title: 'Teleférico Rural – Cabo Aéreo', category: 'Transporte aéreo', art: 'cable', summary: 'Transporte suspenso de frutos entre a área de colheita e o ponto de recebimento.', application: 'Os frutos são suspensos em suportes que percorrem um cabo aéreo. O traçado depende do terreno, da cultura e do ponto de destino da carga.' },
  { slug: 'esteiras-para-embalamento', title: 'Esteiras para embalamento de frutos', category: 'Beneficiamento', art: 'belt', summary: 'Movimentação de frutos entre as etapas de seleção e embalagem.', application: 'A esteira desloca os frutos entre os postos de trabalho da linha. A configuração depende do espaço disponível e das etapas do processo.' },
  { slug: 'piscinas-para-beneficiamento', title: 'Piscinas para beneficiamento de frutos', category: 'Beneficiamento', art: 'pool', summary: 'Equipamentos para a etapa de beneficiamento na linha de pós-colheita.', application: 'A piscina compõe a etapa de processamento dos frutos em água. Consulte a Agrocabo para avaliar como integrar o equipamento à sua operação.' },
  { slug: 'tracionador-aereo', title: 'Tracionador Aéreo', category: 'Transporte aéreo', art: 'drive', summary: 'Equipamento de tração para sistemas de teleférico rural.', application: 'O tracionador auxilia no deslocamento da carga ao longo do cabo aéreo. A escolha depende do trajeto, da carga e da configuração da linha.' },
  { slug: 'trator-aereo', title: 'Trator Aéreo', category: 'Transporte aéreo', art: 'tractor', summary: 'Solução para movimentação de cargas em linhas de cabo aéreo.', application: 'O equipamento atua na movimentação das cargas ao longo da linha suspensa. Consulte a equipe comercial para avaliar a aplicação no seu projeto.' },
  { slug: 'freio-para-cabo-aereo', title: 'Freio para Cabo Aéreo', category: 'Componentes', art: 'brake', summary: 'Componente para controlar o deslocamento em linhas de cabo aéreo.', application: 'O freio auxilia no controle do movimento da carga. Confirme os requisitos da instalação e a compatibilidade com o sistema antes de selecionar o componente.' },
  { slug: 'roldanas', title: 'Roldanas', category: 'Componentes', art: 'wheel', summary: 'Componentes de rolamento e apoio para sistemas de cabo aéreo.', application: 'A roda com canaleta gira sobre o eixo e trabalha em contato com o cabo. Consulte a equipe para confirmar o encaixe e a compatibilidade com a linha.' },
  { slug: 'carretilhas-para-cabo-aereo', title: 'Carretilhas para Cabo Aéreo', category: 'Componentes', art: 'trolley', summary: 'Conjuntos móveis para deslocar cargas suspensas ao longo do cabo.', application: 'A carretilha percorre a linha enquanto sustenta o suporte da carga. A escolha do modelo depende do cabo, do engate e da carga a movimentar.' },
  { slug: 'representacao-bamak', title: 'Representação BAMAK', category: 'Representação', art: 'bamak', summary: 'Representação comercial da BAMAK para soluções de cabo aéreo.', application: 'Converse com a Agrocabo para saber quais soluções BAMAK estão disponíveis e quais são compatíveis com a sua operação.' },
] as const satisfies readonly { slug: string; title: string; category: Category; art: string; summary: string; application: string }[];

export type Product = (typeof products)[number];
export const whatsapp = 'https://wa.me/554733740778';
export const email = 'agrocabo@agrocabo.com';
export const address = 'Rua Beira Rio, 46 – Centro';
export const maps = 'https://www.google.com/maps/search/?api=1&query=Rua%20Beira%20Rio%2C%2046%2C%20Centro%2C%20Schroeder%20SC%2089275-000';
