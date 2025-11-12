let userType = "usuario";
const userBtn = document.getElementById("userBtn");
const adminBtn = document.getElementById("adminBtn");
const username = document.getElementById("username");
const password = document.getElementById("password");

userBtn.addEventListener("click", () => {
  userType = "usuario";
  userBtn.classList.add("active");
  adminBtn.classList.remove("active");
  username.style.display = "none";
  password.style.display = "none";
});

adminBtn.addEventListener("click", () => {
  userType = "admin";
  adminBtn.classList.add("active");
  userBtn.classList.remove("active");
  username.style.display = "block";
  password.style.display = "block";
});

document.getElementById("loginBtn").addEventListener("click", async () => {
  if (userType === "usuario") {
    window.location.href = "home.html";
    return;
  }

  const user = username.value.trim();
  const pass = password.value.trim();

  if (user === "" || pass === "") {
    alert("Preencha usuário e senha para entrar como admin!");
    return;
  }
  try {
    const resp = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user, password: pass })
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      alert(err.message || 'Credenciais inválidas');
      return;
    }

    const data = await resp.json();
    if (data && data.token) {
      sessionStorage.setItem('token', data.token);
      window.location.href = 'cadastro.html';
    } else {
      alert(data.message || 'Credenciais inválidas');
    }
  } catch (err) {
    console.error(err);
    alert('Erro ao conectar com o servidor de autenticação.');
  }

});
