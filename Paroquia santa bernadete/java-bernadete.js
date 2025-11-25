// ========================
// FUNÇÃO PARA TROCAR PÁGINAS
// ========================
function mostrarPagina(id) {
  // Oculta todas as páginas
  document.querySelectorAll('.pagina').forEach(p => {
    p.style.display = 'none';
    p.classList.remove('ativa');
  });

  // Mostra a página selecionada com efeito suave
  const pagina = document.getElementById(id);
  if (pagina) {
    pagina.style.display = 'block';
    pagina.classList.add('ativa');
    pagina.scrollIntoView({ behavior: 'smooth' });
  }
}

// ========================
// FUNÇÃO PARA CAPELAS
// ========================
function mostrarCapela(id) {
  // Oculta todas as capelas
  document.querySelectorAll('.capela').forEach(c => c.style.display = 'none');
  
  // Mostra a capela selecionada
  const capela = document.getElementById(id);
  if (capela) {
    capela.style.display = 'block';
    capela.scrollIntoView({ behavior: 'smooth' });
  }

  // Oculta a seção principal de paróquia ao abrir capela
  mostrarPagina('capelas-detalhe');
}

// ========================
// FORMULÁRIO DE PEDIDO DE ORAÇÃO
// ========================
const pedidoForm = document.getElementById('pedidoOracaoForm');
if (pedidoForm) {
  pedidoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Seu pedido de oração foi enviado com sucesso! 🙏');
    pedidoForm.reset();
  });
}

// ========================
// FORMULÁRIO DE CONTATO
// ========================
const contatoForm = document.getElementById('formContato');
if (contatoForm) {
  contatoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    contatoForm.reset();
  });
}

// ========================
// SCROLL SUAVE PARA ANCORAS
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ========================
// ANIMAÇÕES ADICIONAIS
// ========================
function animarCards() {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'all 0.6s ease';
      card.style.opacity = 1;
      card.style.transform = 'translateY(0)';
    }, index * 150);
  });
}

// Chama animação ao carregar página
window.addEventListener('load', animarCards);
