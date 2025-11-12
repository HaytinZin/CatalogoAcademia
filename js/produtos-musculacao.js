const API_URL = "http://localhost:3000";
const CATEGORY_ID = 1; // ID da Categoria Musculação

/**
 * Cria o elemento HTML (card) de um produto.
 * @param {Object} product - O objeto produto retornado pelo backend.
 * @returns {string} O HTML do card do produto.
 */
function createProductCard(product) {
    const name = product.name;
    
    const price = parseFloat(product.price); 
    const image = product.image; 
    
    const oldPrice = price ? price * 1.25 : null;
    
    const formatPrice = (value) => (value && !isNaN(value) ? value.toFixed(2).replace('.', ',') : '0,00');

    return `
        <div class="product">
            <img src="${image || 'https://via.placeholder.com/200'}" alt="${name}">
            <h3>${name}</h3>
            ${
                oldPrice 
                ? `<p>De <s>R$ ${formatPrice(oldPrice)}</s></p>`
                : ""
            }
            <p><strong>Por R$ ${formatPrice(price)}</strong></p>
        </div>
    `;
}


async function loadAllMusculacaoProducts() {
    // Busca a div específica do HTML
    const container = document.getElementById('listagem-produtos'); 
    
    if (!container) {
        console.error("Contêiner de produtos (#listagem-produtos) não encontrado.");
        return;
    }

    container.innerHTML = 'Carregando produtos...'; 

    try {
        const response = await fetch(`${API_URL}/products/category/${CATEGORY_ID}`);
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: response.statusText }));
            throw new Error(`Erro ao buscar produtos: ${errorData.message}`);
        }
        
        const products = await response.json();

        // Limpa a mensagem de carregamento
        container.innerHTML = ''; 

        if (products.length === 0) {
            container.innerHTML = "<p>Nenhum produto de musculação cadastrado ainda.</p>";
            return;
        }
        
        // Renderiza todos os produtos
        products.forEach(product => {
            container.innerHTML += createProductCard(product);
        });
        
    } catch (error) {
        console.error("Erro ao carregar os produtos:", error);
        container.innerHTML = `❌ Erro ao carregar os produtos: ${error.message}. Verifique se o backend está rodando.`;
    }
}

loadAllMusculacaoProducts();