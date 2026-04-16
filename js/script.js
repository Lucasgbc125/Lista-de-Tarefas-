// Pega o campo de input
const input = document.getElementById('taskInput');

// Pega o botão
const button = document.getElementById('addTaskBtn');

// Pega a lista
const list = document.getElementById('taskList');

// Evento de clique
button.addEventListener("click", function() {

    // Texto digitado
    const task = input.value;

    // Validação
    if (task === "") {
        alert("Digite uma tarefa!");
        return;
    }

    // Mensagem
    alert("Tarefa adicionada com sucesso!");

    // Cria o card
    const li = document.createElement("li");
    li.classList.add("task-item");

    // Texto
    const span = document.createElement("span");
    span.textContent = task;
    span.classList.add("task-text");

    // Container de botões
    const divButtons = document.createElement("div");
    divButtons.classList.add("task-buttons");

    // Botão excluir
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Excluir";

    deletebtn.addEventListener("click", function () {
        li.remove();
    });

    // Montagem
    divButtons.appendChild(deletebtn);
    li.appendChild(span);
    li.appendChild(divButtons);
    list.appendChild(li);

    // Limpa input
    input.value = "";
});