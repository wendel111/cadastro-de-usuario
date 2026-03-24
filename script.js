const form = document.getElementById("formulario")

const nome = document.getElementById("name")
const cep = document.getElementById("cep")
const estado = document.getElementById("estado")
const cidade = document.getElementById("cidade")
const bairro = document.getElementById("bairro")
const rua = document.getElementById("rua")
const numero = document.getElementById("numero")

const campos = [nome, cep, estado, cidade, bairro, rua, numero]

// =============================
// 🔹 BUSCAR CEP (COM VALIDAÇÃO)
// =============================
cep.addEventListener("blur", buscarCep)

async function buscarCep() {

    let valorCep = cep.value.replace(/\D/g, "") // remove tudo que não for número

    if (valorCep.length !== 8) {
        alert("CEP inválido")
        return
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${valorCep}/json/`)
        const dados = await resposta.json()

        if (dados.erro) {
            alert("CEP não encontrado")
            return
        }

        estado.value = dados.uf || ""
        cidade.value = dados.localidade || ""
        bairro.value = dados.bairro || ""
        rua.value = dados.logradouro || ""

        salvarAutomatico()

    } catch (erro) {
        alert("Erro ao buscar CEP")
        console.error(erro)
    }
}

// =============================
// 🔹 SALVAR AUTOMÁTICO
// =============================
campos.forEach(campo => {
    if (campo){
        campo.addEventListener("input", salvarAutomatico)
    }
})

function salvarAutomatico() {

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
}

// =============================
// 🔹 SUBMIT (OPCIONAL)
// =============================
form.addEventListener("submit", function (event) {
    event.preventDefault()
    salvarAutomatico()
    alert("Dados salvos com sucesso!")
})

// =============================
// 🔹 CARREGAR DADOS
// =============================
window.addEventListener("load", carregarDados)

function carregarDados() {

    const dados = localStorage.getItem("usuario")

    if (!dados) return

    try {
        const usuario = JSON.parse(dados)

        nome.value = usuario.nome || ""
        cep.value = usuario.cep || ""
        estado.value = usuario.estado || ""
        cidade.value = usuario.cidade || ""
        bairro.value = usuario.bairro || ""
        rua.value = usuario.rua || ""
        numero.value = usuario.numero || ""

    } catch {
        console.error("Erro ao carregar dados")
    }
}
