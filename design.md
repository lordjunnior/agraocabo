# Agrocabo — direção de design aprovada

Site institucional em português; sete seções e uma rota por item do catálogo. Tom industrial e editorial, sem alegações ornamentais. Ação de orçamento: validar nome, e-mail e mensagem no navegador e abrir conversa com texto codificado; sem servidor, persistência de dados ou alegação de envio.

## Identidade e composição
- Paleta derivada da logo fornecida: verde floresta `#135c38`, verde folha `#25955f`, verde profundo `#1e3229` e prata `#e4e4e6`. Superfícies, texto, bordas e estados derivados com `color-mix()` em tokens CSS. Sem overlay escuro na foto e sem gradientes decorativos.
- Display com Outfit em 800, ajuste visual mais compacto nas manchetes; Inter em corpo e controles. Metadados em caixa alta, levemente espaçados. Títulos com entrelinha próxima de 1.1, corpo 1.6.
- Cabeçalho marfim: marca tipográfica com o símbolo oficial verde fornecido pela Agrocabo, links Empresa/Soluções/FAQ/Contato, orçamento com contorno, menu compacto no celular.
- Hero: fotografia de borda a borda, com painel editorial sólido marfim à esquerda, ocupando cerca de 40% da composição útil. À direita, cena visível de equipamento em operação. Faixa inferior com nota explícita de imagem ilustrativa e local institucional. No celular, painel legível sobre parte da fotografia, sem filtro escuro.
- Catálogo: cartões sem cantos arredondados, com traços técnicos conceituais em fundo quadriculado, legenda, categoria, título e link. Não usar fotos de catálogo de terceiros. 3 colunas no desktop, 2 no tablet, 1 no celular.
- Engenharia: duas metades com aplicações em três blocos e diagrama conceitual. Empresa: história e missão/visão/negócio em duas colunas. Diferenciais documentados; contato: telefone/WhatsApp, e-mail, mapa e formulário. Sem redes sociais ou horários não confirmados.
- Bordas finas, microtransições CSS, foco visível e suporte a movimento reduzido.

## Revisão editorial — fotos, FAQ e movimento
- Hero original restaurado: cena ilustrativa de cabo aéreo no bananal, com recorte responsivo e nota clara de imagem gerada por IA. A E-5000 em operação permanece no catálogo.
- Catálogo prioriza os registros fornecidos da E-5000 e do conjunto GB.01. Extrair e tratar os recortes sem alterar o produto. Usar desenhos identificados para os itens sem foto inequívoca. Extrair informações do material técnico para texto legível.
- Imagem institucional de campo fornecida, sem identificação das pessoas. FAQ em acordeão nativo, entre diferenciais e contato.
- GSAP para entrada coordenada e revelações no scroll; barra superior de progresso. Rolagem nativa suave para âncoras, sem interceptar gestos. Hover em cards, links e botões; movimento reduzido respeitado.

## Faixa editorial e navegação em rolagem
- Após a foto de abertura, um letreiro horizontal contínuo em verde-sálvia conecta a foto ao fundo claro do catálogo. Frases baseadas nas soluções e na história da empresa. O aviso sobre a origem da imagem fica fixo abaixo da faixa. Para movimento reduzido, os dizeres ficam estáticos, sem cortar o conteúdo.
- Ao rolar, o cabeçalho fixo adota fundo verde-floresta translúcido, blur e links claros; a barra de progresso permanece visível.

## Revisão comercial e SEO
- Remover o texto longo sob a faixa. Manter somente a distinção visual mínima «Cena ilustrativa» dentro da imagem de abertura; fotos editoriais de produtos têm identificação própria.
- Mais contraste entre superfícies: sálvia no catálogo, engenharia em verde-floresta com trama técnica, papel mineral em empresa/FAQ e seção de contato verde profundo. Páginas de produto ganham abertura imersiva, conteúdo técnico em papel claro e atalhos para soluções relacionadas.
- Copy comercial: partir da etapa da operação, explicar a aplicação, dar ao visitante um próximo passo concreto para cotar; linguagem natural e sensorial sem promessa não comprovada. SEO: metadados de página, dados estruturados da empresa, breadcrumbs e links internos por categoria.

## Revisão de UI/UX — fotografia e hierarquia (referências do cliente)
- Abertura editorial em tela cheia na largura: foto original e texto na mesma composição, sem caixa opaca. Gradiente seletivo na área da leitura, um título específico e um único CTA compacto. No celular o assunto da fotografia fica acima do texto. Selo de ilustração discreto e legível; a faixa em movimento deixa de competir com a abertura.
- Verde pinho na abertura, engenharia e contato; papel quente na empresa e no catálogo; um tom de sálvia no FAQ/diferenciais. Tipografia menos pesada, espaçamento mais regular, blocos com bordas suaves e sem padronizar todas as seções como cartões.
- Catálogo com duas vitrines fotográficas (cabo aéreo ilustrativo e E-5000 real), seguidas de cards técnicos e uma linha de representação. A imagem, a descrição e o indicador de navegação têm papéis próprios; o card inteiro é um link. Fotos oficiais e esquemas identificados. Filtros flexíveis, estados selecionados visíveis e resultado anunciado.
- Botões em pílula com texto em caixa natural e área acionável de ao menos 44 px; links de leitura com foco visível. Menu móvel fecha ao navegar ou apertar Escape. Preservar orçamento via WhatsApp, FAQ, SEO e movimentos discretos conforme a preferência do visitante.
