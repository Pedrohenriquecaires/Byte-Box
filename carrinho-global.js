// carrinho-global.js

function getCarrinho() {
    return JSON.parse(localStorage.getItem('bytebox_carrinho') || '[]');
}

function salvarCarrinho(carrinho) {
    localStorage.setItem('bytebox_carrinho', JSON.stringify(carrinho));
    atualizarContador();
}

function atualizarContador() {
    const carrinho = getCarrinho();
    const total = carrinho.reduce((acc, item) => acc + item.qty, 0);
    const elementosContador = document.querySelectorAll('.cart-count');
    elementosContador.forEach(el => {
        el.textContent = total;
    });
}

function adicionarAoCarrinho(btn) {
    // 1. Tenta achar o container do produto (o "pai" mais próximo que agrupa as infos)
    const card = btn.closest('.card') || btn.closest('.pop-item') || btn.parentElement;
    
    // 2. Busca o nome (pode estar em h3 ou h5 dependendo de onde o card está)
    const nomeEl = card.querySelector('h3') || card.querySelector('h5') || card.querySelector('.nome-produto');
    const nome = nomeEl ? nomeEl.textContent.trim() : "Produto sem nome";
    
    // 3. Busca o preço
    const precoEl = card.querySelector('.preco-atual') || card.querySelector('.preco') || card.querySelector('span');
    const preco = precoEl ? precoEl.textContent.trim() : 'R$ 0,00';
    
    // 4. Busca a imagem
    const imgEl = card.querySelector('img');
    const img = imgEl ? imgEl.src : '';

    // Lógica do LocalStorage
    let carrinho = getCarrinho();
    const existe = carrinho.find(i => i.nome === nome);

    if (existe) {
        existe.qty += 1;
    } else {
        carrinho.push({ 
            nome, 
            preco, 
            img, 
            qty: 1, 
            selecionado: true 
        });
    }

    salvarCarrinho(carrinho);

    // --- FEEDBACK VISUAL (O que você pediu) ---
    const originalText = btn.innerHTML;
    const originalBg = btn.style.background;

    // Aplica o estilo de sucesso em todos os botões clicados
    btn.innerHTML = '✓ Adicionado!';
    btn.style.background = 'linear-gradient(90deg, #22c55e, #16a34a)';
    btn.style.color = '#ffffff';

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = originalBg;
        btn.style.color = ''; // Reseta para o padrão do CSS
    }, 1500);
}

// Inicialização ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    atualizarContador();

    // Delegação de evento: Escuta cliques no documento todo
    // Assim, se o botão for da sidebar ou do grid principal, ele funciona igual
    document.addEventListener('click', (e) => {
        // Verifica se o clique foi no botão ou em algum ícone dentro do botão
        const targetBtn = e.target.closest('.card-btn') || 
                         (e.target.classList.contains('card-btn') ? e.target : null);
        
        if (targetBtn) {
            adicionarAoCarrinho(targetBtn);
        }
    });
});