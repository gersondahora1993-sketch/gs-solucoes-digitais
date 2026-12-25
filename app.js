const WA = "https://wa.me/5522997870184?text=";

// CONSTANTE DE CONTROLE DE LANÇAMENTO
// Se ler a chave VITE_LAUNCH_ENABLED do sistema GS Atende IA, descomente a linha abaixo e seta para true
// Se não conseguir ler, manter false (padrão). O portfólio vai conferir isto e mostrar/ocultar o selo automaticamente.
const ATENDE_IA_LANCADO = false; // TODO: Gerson alterar para true quando lançar

// Dados dos projetos/segmentos - estrutura tipada com preview, title, description, detailsUrl
const projects = [
  // Segmentos com dashboards ativos (subdomínios)
  { c:"Beleza", i:"💈", title:"BarberFlow", desc:"Dashboard de agendamento, fila de espera e comissão para barbeiros com lembrete automático no WhatsApp. Controle de horário e lucratividade em tempo real.", tech:["Node","Agendamento","WhatsApp"], preview:"logistica", details:"https://barbershop.gssolucoesdigitaisapp.com.br/"},
  { c:"Beleza", i:"💈", title:"Salão de Estética", desc:"Serviços de beleza e estética avançada com agendamento online, controle de agenda e histórico de clientes. Integração WhatsApp para confirmação de consultas.", tech:["Node","Agendamento","WhatsApp"], preview:"logistica", details:"https://salaoestetica.gssolucoesdigitaisapp.com.br/"},
  { c:"Pet", i:"🐾", title:"PetShop Gestão", desc:"Cadastro de tutores e pets, agenda de banho e tosa, vacinas com controle de reforço, prontuário veterinário e dashboard em tempo real. Multiempresa.", tech:["React","Agenda","Vacinas"], preview:"estoque", details:"https://petshop.gssolucoesdigitaisapp.com.br/"},
  { c:"Fitness", i:"💪", title:"GS Personal Pro", desc:"App para Personal e Instrutor de Academia: planos, matrícula, avaliação IMC, evolução com gráficos, financeiro em PDF, 100% offline.", tech:["Flutter","Offline","PDF"], preview:"financeiro", details:"https://gspersonalpro.gssolucoesdigitaisapp.com.br/"},
  { c:"Serviços", i:"❄️", title:"ClimaGs", desc:"Ordem de serviço, orçamento visita, manutenção preventiva e garantia. Controle de Ordens e agenda de manutenção preventiva para empresas de climatização.", tech:["OS","Orçamento","Agenda"], preview:"logistica", details:"https://climags.gssolucoesdigitaisapp.com.br/"},
  { c:"Esporte", i:"📊", title:"GS Stats", desc:"Props NBA, futebol 104 ligas, Poisson, odds, dashboard live. Probabilidades e live stats para análise esportiva com dados em tempo real.", tech:["API ESPN","Probabilidades","Live"], preview:"marketing", details:"https://gsstatspro.gssolucoesdigitaisapp.com.br/"},
  { c:"SaaS", i:"💬", title:"Nexo", desc:"Gestão de clientes, planos e mensalidades com régua de cobrança automática via WhatsApp, KPIs de receita/atraso e monitoramento online.", tech:["Node","SQLite","WhatsApp"], preview:"compras", details:"https://nexo.gssolucoesdigitaisapp.com.br/"},

  // Portfólio original (sem link ao vivo, apenas WhatsApp)
  { c:"Food & Delivery", i:"🍔", title:"Delivery Hamburgueria / Lanchonete / Pizzaria", desc:"Cardápio com fotos, carrinho, cupons, checkout no WhatsApp. Base pronta estilo iFood.", tech:["Flutter","WhatsApp","Cupons"]},
  { c:"Food & Delivery", i:"🍦", title:"Saborgest - Cardápio Digital", desc:"Cardápio digital e delivery para lanchonete/pizzaria com gestão de pedidos e integração WhatsApp.", tech:["Flutter","PDV","Delivery"], preview:"delivery", details:"https://saborgest.gssolucoesdigitaisapp.com.br/"},
 { c:"Food & Delivery", i:"🍦", title:"Sorveteria & Açaíteria", desc:"Montagem de copos/potes, adicionais, tamanhos, entrega + retirada. Ideal para stories. Gestão integrada.", tech:["Flutter","PDV","Delivery"], preview:"delivery", details:"https://sorveteria.gssolucoesdigitaisapp.com.br/"},
  { c:"Food & Delivery", i:"🍰", title:"Confeitaria & Doceria", desc:"Encomendas, catálogo, bolo no pote, festa. Pedido direto no WhatsApp.", tech:["Catálogo","WhatsApp","Encomendas"]},
  { c:"Food & Delivery", i:"🥖", title:"Padaria PDV", desc:"Venda por KG/UN, caixa rápido, cupom térmico 58/80mm, PWA mobile-first.", tech:["PWA","Supabase","Cupom térmico"]},
  { c:"Varejo", i:"👗", title:"Loja de Roupas", desc:"Variação cor/tamanho, estoque, vendas, dashboard + botão WhatsApp. Ex: Nyellen Fashion, Impera Modas.", tech:["React","Node","SQLite"]},
  { c:"Varejo", i:"👗", title:"Gestão Loja de Roupas", desc:"Painel de controle para gestão de estoque, vendas, clientes e fidelidade. Integração WhatsApp para promoções e pós-venda.", tech:["React","Node","SQLite"], preview:"estoque", details:"https://gestaolojaderoupas.gssolucoesdigitaisapp.com.br/"},
  { c:"Varejo", i:"🥫", title:"Supermercado PDV", desc:"Frente de caixa rápido, código de barras, fiado, fechamento de caixa.", tech:["PDV","Estoque","Caixa"]},
  { c:"Varejo", i:"🧱", title:"Material de Construção", desc:"Orçamento, venda por metro/unidade, entrega, contas a receber.", tech:["Orçamento","Entrega","Financeiro"]},
  { c:"Varejo", i:"🧴", title:"Loja de Utilidades", desc:"Catálogo geral, promoções, multi-empresa. Plataforma SaaS pronta.", tech:["SaaS","Multi-loja","Promoções"]},
  { c:"Varejo", i:"🔩", title:"Loja de Peças em Geral", desc:"Busca por peça/compatibilidade, orçamento, fiado, lucro por venda.", tech:["React","Supabase","Orçamento"]},
  { c:"Automotivo", i:"🚗", title:"Lava Jato & Estética Automotiva", desc:"Check-in/out com fotos ANTES/DURANTE/DEPOIS, acompanhamento realtime p/ cliente + financeiro.", tech:["Next.js","Supabase","Fotos"]},
  { c:"Fitness", i:"🏋️", title:"Personal Trainer", desc:"Treinos A-E, avaliação IMC, evolução com gráficos, financeiro em PDF, 100% offline.", tech:["Flutter","Offline","PDF"]},
  { c:"Distribuidoras", i:"🍬", title:"Distribuidora de Doces", desc:"Lotes, atacado por faixa, vendas, loja pública. Ex: EG Souza.", tech:["React","Atacado","Lotes"]},
  { c:"Distribuidoras", i:"🥤", title:"Depósito de Bebidas", desc:"Estoque, engradados/retornáveis, rota de entrega, WhatsApp.", tech:["Estoque","Rota","WhatsApp"]},
  { c:"Distribuidoras", i:"🔥", title:"Depósito de Gás", desc:"Pedido rápido, área de entrega, marketing automático com vídeo vertical 9x16.", tech:["Python","Vídeo Auto","Delivery"]},
  { c:"Serviços", i:"❄️", title:"Climatização / Ar-condicionado", desc:"Ordem de serviço, orçamento visita, manutenção preventiva, garantia.", tech:["OS","Orçamento","Agenda"]},
  { c:"Esporte", i:"📊", title:"Análise Esportiva", desc:"Props NBA, futebol 104 ligas, Poisson, odds, dashboard live.", tech:["API ESPN","Probabilidades","Live"]},
];

// Categorias para filtros (mantendo compatibilidade)
const cats = ["Todos","Food & Delivery","Varejo","Beleza","Pet","Automotivo","Fitness","Distribuidoras","Serviços","Esporte","SaaS"];

// Elementos do DOM
const grid = document.getElementById('grid');
const filters = document.getElementById('filters');
let active = "Todos";

// Renderiza filtros
function renderFilters(){
  filters.innerHTML="";
  cats.forEach(c=>{
    const b = document.createElement('button');
    b.textContent = c;
    if(c === active) b.classList.add('on');
    b.onclick = () => {
      active = c;
      renderFilters();
      render();
    };
    filters.appendChild(b);
  });
}

// Renderiza cards - NOVO FORMATO
function render(){
  grid.innerHTML = "";
  const filtered = active === "Todos"
    ? projects
    : projects.filter(x => x.c === active);

  filtered.forEach(s => {
    // Determinar classe de preview e ícone baseado na categoria
    let previewClass = "card-logistica";
    let previewIcon = "📊";
    if (s.c === "Beleza") { previewClass = "card-logistica"; previewIcon = "💈"; }
    else if (s.c === "Pet") { previewClass = "card-estoque"; previewIcon = "🐾"; }
    else if (s.c === "Fitness" && s.t.includes("Personal")) { previewClass = "card-financeiro"; previewIcon = "💪"; }
    else if (s.c === "Automotivo") { previewClass = "card-logistica"; previewIcon = "🚗"; }
    else if (s.c === "Distribuidoras") { previewClass = "card-compras"; previewIcon = "📦"; }
    else if (s.c === "Esporte") { previewClass = "card-marketing"; previewIcon = "📈"; }
    else if (s.c === "SaaS" && s.t.includes("Nexo")) { previewClass = "card-compras"; previewIcon = "💬"; }

    // Se tem detailsUrl, usa botão "Ver detalhes"; senão, botão WhatsApp
    const hasDetails = !!s.details;
    const btnHtml = hasDetails
      ? `<a class="btn btn-indigo w-100" href="${s.details}" style="justify-content:center;">Ver detalhes <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>`
      : `<a class="btn ${s.demo?"ghost":"btn-wa"} w-100" target="_blank" href="${WA+encodeURIComponent('Olá! Quero demonstração do sistema: '+s.t)}">${s.demo?"Falar no WhatsApp":"Pedir demonstração"}</a>`;

    const el = document.createElement('div');
    el.className = `project-card ${previewClass}`;
    el.innerHTML = `
      <div class="preview">
        <span>${previewIcon}</span>
      </div>
      <div class="body">
        <h3 class="title">${s.title}</h3>
        <p class="desc">${s.desc}</p>
      </div>
      <div class="footer">
        ${btnHtml}
      </div>
    `;
    grid.appendChild(el);
  });
}

renderFilters();
render();

// --- CONTROLE DO CARD GS ATENDE IA ---
const atendeiaCard = document.getElementById('atende-ia');
const atendeiaLink = document.getElementById('atende-ia-link');
const seloEmBrevo = document.querySelector('.selo-em-bruto');

if (atendeiaCard) {
  // Se o lançamento já estiver liberado, remove o selo e garante o link funcionando
  if (ATENDE_IA_LANCADO) {
    if (seloEmBrevo) seloEmBrevo.remove();
    // O link já aponta para a página de cadastro, nada mais precisa fazer
  } else {
    // Lançamento desligado: mostra selo "Em breve" e garante que o link NÃO abra cadastro automático
    // (O link já existe no HTML, mas pode adicionar um aviso ou desabilitar temporarily)
    atendeiaLink.setAttribute('data-lancado', 'false');
    // Manter o selo visível
  }
  
  // Click no card: abre a página do produto
  atendeiaCard.addEventListener('click', (e) => {
    // Impede ação padrão se houver algum elemento interno
    e.stopPropagation();
    // Always opens the product page - the landing page handles the launch state
    window.location.href = atendeiaLink.href;
  });
  
  // Responsivo: ajustar height do card em mobile
  function ajustarHeight() {
    const width = window.innerWidth;
    if (width < 768) {
      atendeiaCard.style.gridTemplateRows = 'auto';
    } else {
      atendeiaCard.style.gridTemplateRows = 'initial';
    }
  }
  ajustarHeight();
  window.addEventListener('resize', ajustarHeight);
}

// Marquee inicial - apenas texto das categorias ativas
document.getElementById('track').innerHTML = "💈 BARBEARIA &nbsp;•&nbsp; 🐾 PETSHOP &nbsp;•&nbsp; 💪 PERSONAL &nbsp;•&nbsp; ❄️ CLIMA &nbsp;•&nbsp; 📊 ESPORTE &nbsp;•&nbsp; ".repeat(2);

// Botão copiar bio
document.getElementById('copyBio').onclick = () => {
  const bio = "⚡ GS Soluções Digitais\n🚀 Dashboards p/ gestão, loja, barbearia, pet e + \n📲 Demonstração gratuita 👇\nhttps://gssolucoesdigitaisapp.com.br";
  navigator.clipboard.writeText(bio); alert("Bio copiada! Cola no Instagram/TikTok.");
};

// --- Mobile Menu Toggle ---
const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');
let menuOpen = false;

menuBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileNav.classList.toggle('open', menuOpen);
  menuBtn.setAttribute('aria-expanded', menuOpen);
  menuBtn.setAttribute('aria-label', menuOpen ? 'Fechar menu' : 'Abrir menu');
});