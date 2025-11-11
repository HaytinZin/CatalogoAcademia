let userType = "usuario";
const userBtn = document.getElementById("userBtn");
const adminBtn = document.getElementById("adminBtn");
const username = document.getElementById("username");
const password = document.getElementById("password");

// Alterna entre usuário e admin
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

// Botão de login
document.getElementById("loginBtn").addEventListener("click", () => {
  if (userType === "usuario") {
    // Usuário entra direto
    window.location.href = "home.html";
  } else {
    // Admin precisa preencher os campos (sem validação ainda)
    const user = username.value.trim();
    const pass = password.value.trim();

    if (user === "" || pass === "") {
      alert("Preencha usuário e senha para entrar como admin!");
      return;
    }
    
    window.location.href = "cadastro.html";
  }
});
