
/* =================================
   SAMUEL.EXE - BIRTHDAY EDITION
   Sistema de manifestações oficiais
================================= */

// ELEMENTOS DO SITE

const botao = document.getElementById("botaoInicio");
const mensagem = document.getElementById("mensagem");
const teste = document.getElementById("teste");
const fotoAmizade = document.getElementById("fotoAmizade");

// CONTROLE DO BOTÃO

botao.addEventListener("click", function() {

    // ALTERA A MENSAGEM

    mensagem.innerHTML = `
        <strong>PROTOCOLO APROVADO!</strong><br><br>

        Sua manifestação foi registrada com sucesso.

        Informamos que, a partir deste momento,
        Vossa Senhoria encontra-se oficialmente
        obrigado a aceitar os parabéns recebidos.

        <br><br>

        Não serão aceitas reclamações,
        recursos ou pedidos de reembolso.
        tmj pae

        <br><br>

        Feliz aniversário, kengoo!
        Amo tu um pouco.. 💜
    `;

    // ALTERA O BOTÃO

    botao.textContent = "TERMO ACEITO ✓";
    botao.disabled = true;

    // MUDA A APARÊNCIA DO BOTÃO

    botao.style.backgroundColor = "#4b8b68";
    botao.style.borderColor = "#326347";
    botao.style.cursor = "default";

    // REVELA O TERMO

    teste.hidden = false;

    // REVELA A FOTO

    fotoAmizade.hidden = false;

    // DESLOCA A TELA ATÉ O TERMO

    teste.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
