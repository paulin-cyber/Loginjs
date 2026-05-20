const usuarios = [
    {
        nome: "admin",
        senha: "1234"
    },

    {
        nome: "Paulo",
        senha: "6769"
    },

    {
        nome: "Joao",
        senha: "4321"
    }
]
function login() {
    const nome = document.getElementById('nome').value
    const senha = document.getElementById('senha').value
    const resultado = document.getElementById('resultado')

    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.nome == nome && usuario.senha == senha
    )

    if (usuarioEncontrado) {
        resultado.innerHTML = "Login correto"
        resultado.style.color = "lightgreen"

        setTimeout(() => {
            window.location.href = "https://paulin-cyber.github.io/Portfolio2.0/"
        }, 1000)

    } else {
        resultado.innerHTML = "Nome ou senha incorretos"
        resultado.style.color = "red"
    }
}