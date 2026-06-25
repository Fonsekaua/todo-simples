const input = document.getElementById( "tarefa" );
const btn = document.getElementById( "adicionar" );
let test = 0;
const pendentes = document.getElementById( "pendentes" );
const realizadas = document.getElementById( "realizadas" );

btn.addEventListener( "click" , criarTarefa);

function criarTarefa(){
    const texto = input.value.trim();

    if(!texto) return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${texto}</span>
        <button>Realizar</button>
    `;

    const botao = li.querySelector( "button" );

    botao.addEventListener( "click" , () => {
        botao.remove();

        li.classList.add( "realizada" );

        realizadas.appendChild(li);
    });

    pendentes.appendChild(li);
    input.value = "";
}