function buscarCEP() {
    const cepInput = document.getElementById("cepInput");
    const resultado = document.getElementById("resultado");

    const cep = cepInput.value.trim();

    if (cep === "") {
        resultado.innerHTML = "<p>Digite um CEP válido.</p>";
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {

            if (data.erro) {
                resultado.innerHTML = "<p>CEP não encontrado.</p>";
                return;
            }

            resultado.innerHTML = `
                <p><strong>Logradouro:</strong> ${data.logradouro}</p>
                <p><strong>Bairro:</strong> ${data.bairro}</p>
                <p><strong>Cidade:</strong> ${data.localidade}</p>
                <p><strong>Estado:</strong> ${data.uf}</p>
            `;
        })
        .catch(error => {
            resultado.innerHTML = "<p>Erro ao buscar CEP.</p>";
            console.error(error);
        });
}

function limparCampo() {
    document.getElementById("cepInput").value = "";
    document.getElementById("resultado").innerHTML = "";
}