const formulario = document.getElementById("formulario");
const campoCEP = document.getElementById("CEP");
const statusCEP = document.getElementById("statusCEP");
const popup = document.getElementById("popup_form");

campoCEP.addEventListener("blur", async () => {
    
    const cep = campoCEP.value.replace(/\D/g, "");
    
    if (cep.length !== 8) {
        statusCEP.style.display = "contents";
        statusCEP.style.color = "red";
        statusCEP.textContent = "CEP Inválido!"
        return;
    }
    
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        
        const dados = await resposta.json();
        
        if (dados.erro) {
            statusCEP.style.display = "contents";
            statusCEP.style.color = "red";
            statusCEP.textContent = "CEP Inválido!"
            return;
        }
        
        document.getElementById("rua").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        
    } catch (erro) {
        console.error("Erro ao buscar o CEP:", erro);
        alert("Erro ao consultar o CEP.");
    }
    
    statusCEP.style.display = "none"
    
});

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    popup.style.display = "block";
});

document.querySelector("#popup_form span").onclick = () => {
            popup.style.display = "none";
        }