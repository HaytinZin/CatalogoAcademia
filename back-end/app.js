const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Simple hardcoded admin credentials for demo purposes
const ADMIN_USER = 'admin';
const ADMIN_PASS = '1234';

app.post('/login', (req, res) => {
  const { usuario, senha } = req.body || {};
  if (!usuario || !senha) {
    return res.status(400).json({ success: false, message: 'Usuário e senha são obrigatórios' });
  }

  if (usuario === ADMIN_USER && senha === ADMIN_PASS) {
    return res.json({ success: true, isAdmin: true });
  }

  // Example: any non-admin valid login could be allowed too
  if (usuario === 'user') {
    return res.json({ success: true, isAdmin: false });
  }

  return res.status(401).json({ success: false, message: 'Credenciais inválidas' });
});

app.listen(PORT, () => {
  console.log(`Catalogo backend rodando em http://localhost:${PORT}`);
});
