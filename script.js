const input = document.getElementById("tarefa");
const btn = document.getElementById("adicionar");
let test = 0;
const pendentes = document.getElementById("pendentes");
const realizadas = document.getElementById("realizadas");

btn.addEventListener("click", criarTarefa);
const tarefasRealizadas = JSON.parse(localStorage.getItem('realizados'));
if (tarefasRealizadas) {
    tarefasRealizadas.forEach(element => {
        const li = document.createElement("li");
 li.classList.add("realizada");
        li.innerHTML = `<span>${element}</span>`;

        realizadas.append(li)

    });
}
function criarTarefa() {
    const texto = input.value.trim();

    if (!texto) return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${texto}</span>
        <button>Realizar</button>
    `;

    const botao = li.querySelector("button");

    botao.addEventListener("click", () => {
        botao.remove();

        li.classList.add("realizada");
        realizadas.appendChild(li);

        let list = [];

        realizadas.querySelectorAll("li").forEach(element => {
            list.push(element.textContent.trim());
        });

        localStorage.setItem("realizados", JSON.stringify(list));
    });

    pendentes.appendChild(li);
    input.value = "";
}

