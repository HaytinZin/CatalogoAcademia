(function(){
  async function fetchProducts(categoryId) {
    try {
      const url = categoryId ? `http://localhost:3000/products/category/${categoryId}` : 'http://localhost:3000/products';
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('Falha ao buscar produtos');
      return await resp.json();
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  function formatPrice(val){
    if (val === null || val === undefined) return '';
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function makeProductCard(p){
    const div = document.createElement('div');
    div.className = 'product';

    const img = document.createElement('img');
    img.src = p.image || 'https://via.placeholder.com/300x180?text=No+Image';
    img.alt = p.name || 'Produto';
    div.appendChild(img);

    const h3 = document.createElement('h3');
    h3.textContent = p.name || '';
    div.appendChild(h3);

    if (p.description) {
      const desc = document.createElement('p');
      desc.textContent = p.description;
      div.appendChild(desc);
    }

  const priceP = document.createElement('p');
  const strong = document.createElement('p');

  if (p.previous_price != null) {
    priceP.innerHTML = `De <s>${formatPrice(Number(p.previous_price))}</s>`;
  }

  const value = p.current_price != null ? Number(p.current_price) : (p.price != null ? Number(p.price) : null);
  strong.innerHTML = `<strong>${formatPrice(value)}</strong>`;
  div.appendChild(priceP);
  div.appendChild(strong);

    return div;
  }

  async function renderAll(){
    const containers = document.querySelectorAll('.products');
    if (!containers || containers.length === 0) return;

    const allProducts = await fetchProducts();


    containers.forEach(container => {
      const catId = container.getAttribute('data-category-id');
      const catName = container.getAttribute('data-category-name');
      let products = allProducts;
      if (catId) {
        products = allProducts.filter(p => p.category && String(p.category.id) === String(catId));
      } else if (catName) {
        const target = catName.trim().toLowerCase();
        products = allProducts.filter(p => p.category && String(p.category.name).trim().toLowerCase() === target);
      }

      container.innerHTML = '';
      if (!products || products.length === 0) {
        container.innerHTML = '<p>Nenhum produto encontrado.</p>';
        return;
      }

      products.forEach(p => {
        container.appendChild(makeProductCard(p));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll);
  } else {
    renderAll();
  }
})();
