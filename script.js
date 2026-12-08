// JavaScript - interação do botão "Inscreva-se"

const botao = document.getElementById("btnInscrever");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function () {
    // Mostra a mensagem usando uma classe de alerta do Bootstrap
    mensagem.className = "mt-4 mx-auto caixa-mensagem alert alert-success fw-bold aparecer";
    mensagem.textContent = "🎉 Inscrição realizada com sucesso!";
});
