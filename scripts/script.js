const elementoInput = document.getElementById("cep");
const elementoButton = document.getElementById("buscar");
const elementoResultado = document.getElementById("resultado");
const elementoMensagem = document.getElementById("mensagem");


elementoButton.addEventListener("click", async function() {
    elementoMensagem.textContent = "Buscando Endereço...";
    elementoResultado.innerHTML = "";

    const cep = elementoInput.value.replace(/\D/g, "");

    if (cep === "") {
        elementoMensagem.textContent = "Campo CEP vazio, tente novamente.";
        elementoResultado.innerHTML = "";
        return
    }

    if (cep.length != 8) {
        elementoMensagem.textContent = "Digite um CEP válido com 8 números.";
        return
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!resposta.ok) {
            throw new Error("Erro na requisição.");
        }

        const dados = await resposta.json();

        if (dados.erro) {
            elementoMensagem.textContent = "CEP não encontrado.";
            return;
        }

        elementoMensagem.textContent = "";
        elementoResultado.innerHTML = `
            <li><strong>Cep:</strong> ${dados.cep}</li>
            <li><strong>Logradouro:</strong> ${dados.logradouro}</li>
            <li><strong>Bairro:</strong> ${dados.bairro}</li>
            <li><strong>Cidade:</strong> ${dados.localidade}</li>
            <li><strong>Estado:</strong> ${dados.estado}</li>
        `;
    } catch (erro) {
        elementoMensagem.textContent = "Falha ao buscar o CEP. Tente novamente.";
        console.error(erro);
    }

});