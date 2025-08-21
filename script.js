// Efeito ao rolar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});


// Impedir letras em 'tel'
const telefoneInput = document.getElementById("telefone");
telefoneInput.addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, ""); // remove tudo que não for número
});


// Validação do formulário
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();


  // Verifica nome
  if (!/^\S+\s+\S+/.test(nome)) {
    alert("Por favor, digite seu nome completo (primeiro e último nome).");
    return;
  }


  // Verifica telefone
  if (!/^\d{10,11}$/.test(telefone)) {
    alert("Digite um número de telefone válido com 10 ou 11 dígitos (apenas números).");
    return;
  }

  alert("Cadastro realizado com sucesso!");
  this.reset();
});
