const form = document.getElementById("formulario")

const nome = document.getElementById("name")
const cep = document.getElementById("cep")
const estado = document.getElementById("estado")
const cidade = document.getElementById("cidade")
const bairro = document.getElementById("bairro")
const rua = document.getElementById("rua")
const numero = document.getElementById("numero")


cep.addEventListener("blur", buscarcep)

function buscarcep(){
    const valorcep = cep.value

    fetch(`https://viacep.com.br/ws/${valorcep}/json/`)
    .then(resposta => resposta.json())
    .then(dados => {
        estado.value = dados.uf;
        cidade.value = dados.localidade;
        bairro.value = dados.bairro;
        rua.value = dados.logradouro;
    })
}

form.addEventListener("submit", salvarDados)

function salvarDados(event){
    event.preventDefault()

    const usuario = {

        nome: nome.value,
        cep: cep.value,
        estado: estado.value,
        cidade: cidade.value,
        bairro: bairro.value,
        rua: rua.value,
        numero: numero.value
    }

    localStorage.setItem("usuario", JSON.stringify(usuario))

    alert("Dados salvos com sucesso!")
}

window.addEventListener("load", carregarDados)

function carregarDados(){
    const dados = localStorage.getItem("usuario")

    if(dados){
        const usuario = JSON.parse(dados)

        nome.value = usuario.nome    
        cep.value = usuario.cep
        estado.value = usuario.estado
        cidade.value = usuario.cidade
        bairro.value = usuario.bairro
        rua.value = usuario.rua
        numero.value = usuario.numero
    }
}