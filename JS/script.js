const slogan = document.getElementById("slogan")
const contador = document.getElementById("contador-tarefas")
const semTarefas = document.getElementById("sem-tarefas")
// Modifique o slogan a partir do nome que o usuário digitar

// const nomeUsuario = prompt("Digite o seu nome")
// if (nomeUsuario) {
    //     slogan.textContent += `, ${nomeUsuario}!`
    //     listaTarefas.style.backgroundColor = "blue"
    // } else {
        //     slogan.textContent += `, Visitante!`
        // }
console.dir(contador)
const listaTarefas = document.getElementById("lista-tarefas")
let continuar = true
while (continuar) {
    const novaTarefa = prompt("Digite o nome da nova tarefa")
    const novaLinha = document.createElement("li")
    novaLinha.textContent = novaTarefa
    novaLinha.className = "tarefa"
    listaTarefas.appendChild(novaLinha)
    continuar = confirm("Deseja adicionar uma nova tarefa?")
}

const qtdeTarefas = listaTarefas.children.length
if (qtdeTarefas > 1) {
    semTarefas.style.display = "none"
}
contador.innerText = `Total de Tarefas: ${qtdeTarefas - 1}`
