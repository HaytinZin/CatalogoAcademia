(function(){
  const form = document.getElementById('cadastroForm');
  const categoriaSelect = document.getElementById('categoria');
  const mensagem = document.getElementById('mensagem');

  async function loadCategories(){
    try{
      const resp = await fetch('http://localhost:3000/categories');
      if(!resp.ok) throw new Error('Falha ao carregar categorias');
      const categories = await resp.json();
      categoriaSelect.innerHTML = '<option value="">Selecione</option>';
      categories.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat.id;
        opt.textContent = cat.name;
        categoriaSelect.appendChild(opt);
      });
    }catch(err){
      console.error(err);
      mensagem.textContent = 'Não foi possível carregar categorias.';
    }
  }

  async function submitForm(e){
    e.preventDefault();
    mensagem.textContent = '';

    const name = document.getElementById('nome').value.trim();
    const categoryId = document.getElementById('categoria').value;
  const price = document.getElementById('precoAtual').value;
  const oldPrice = document.getElementById('precoAntigo').value;
    const fileInput = document.getElementById('imagem');

    if(!name || !categoryId || !price){
      mensagem.textContent = 'Preencha os campos obrigatórios.';
      return;
    }

    let image = '';
    // If a file is provided, upload it first to /upload to get a URL
    if (fileInput.files && fileInput.files[0]) {
      const token = sessionStorage.getItem('token');
      if (!token) {
        mensagem.textContent = 'Usuário não autenticado. Faça login como admin.';
        return;
      }

      const fd = new FormData();
      fd.append('image', fileInput.files[0]);

      try {
        const upResp = await fetch('http://localhost:3000/upload', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + token },
          body: fd
        });

        if (!upResp.ok) {
          const e = await upResp.json().catch(()=>({}));
          mensagem.textContent = e.message || 'Falha ao enviar imagem.';
          return;
        }

        const upData = await upResp.json();
        image = upData.url || '';
      } catch (err) {
        console.error(err);
        mensagem.textContent = 'Erro ao enviar imagem.';
        return;
      }
    }

    const token = sessionStorage.getItem('token');
    if(!token){
      mensagem.textContent = 'Usuário não autenticado. Faça login como admin.';
      return;
    }

    try{
      const resp = await fetch('http://localhost:3000/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({
          name,
          image,
          description: document.getElementById('descricao').value.trim(),
          previous_price: document.getElementById('precoAntigo').value ? parseFloat(oldPrice) : null,
          current_price: document.getElementById('precoAtual').value ? parseFloat(price) : null,
          categoryId: parseInt(categoryId,10)
        })
      });

      if(resp.status === 201){
        mensagem.textContent = 'Produto cadastrado com sucesso.';
        form.reset();
      } else {
        const err = await resp.json().catch(()=>({}));
        mensagem.textContent = err.message || 'Erro ao cadastrar produto.';
      }
    }catch(err){
      console.error(err);
      mensagem.textContent = 'Erro de conexão ao cadastrar produto.';
    }
  }

  form.addEventListener('submit', submitForm);
  loadCategories();
})();
