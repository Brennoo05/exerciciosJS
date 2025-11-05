// ex 1
const cores = [
        "red",
        "blue",
        "green"
]


function mudaCor (cores) {

const li = document.querySelectorAll("li");

cores.map((cor,i) => {
  if(li[lista]) {
            li[i].style.backgroundColor = cor;
  }
}
)
 }
mudaCor(cores);

// ex 2

function unfold(seed, func) {
  const result = [];
  let value = seed;

  while (value <= 1024) {
    result.push(value);
    value = func(value);
  }

  return result;
}

function gerarLista() {
  const numeros = unfold(1, n => n * 2);


  const ul = document.createElement("ul");

  numeros.map(num => {
    const li = document.createElement("li");
    li.textContent = num;
    ul.appendChild(li);
  });

  document.body.appendChild(ul);
}

gerarLista();



// ex 3

function unfoldLista() {
  const lista = [];
  for (let i = 1; i <= 50; i++) lista.push(i);
  return lista;
}

function listarPares() {
  const numeros = unfoldLista();
  const pares = numeros.filter(n => n % 2 === 0);

  const ul = document.createElement("ul");

  pares.forEach(num => {
    const li = document.createElement("li");
    li.textContent = num;
    ul.appendChild(li);
  });

  document.body.appendChild(ul);
}

listarPares();

// ex 4
function concatenar() {
  const divs = [...document.querySelectorAll("div")];

  const resultado = divs
    .map(div => div.textContent)
    .reduce((acc, texto) => acc.concat(" ", texto));

  const p = document.createElement("p");
  p.textContent = resultado;
  document.body.appendChild(p);
}
// ex 5
const alunos = [
  { nome: "Brenno", nota: 8 },
  { nome: "Murilo", nota: 5 },
  { nome: "Carlos", nota: 7 },
  { nome: "Caio", nota: 6 },
  { nome: "Lucas", nota: 9 }
];


const aprovados = alunos.filter(aluno => aluno.nota >= 7);


const nomesLI = aprovados.map(aluno => {
  const li = document.createElement("li");
  li.textContent = aluno.nome;
  return li;
});


const lista = document.getElementById("listaAprovados");

nomesLI.forEach(li => lista.appendChild(li));

// ex 6
const produtos = [
  { nome: "Mouse", preco: 50, quantidade: 10 },
  { nome: "Teclado", preco: 120, quantidade: 3 },
  { nome: "Monitor", preco: 800, quantidade: 7 },
  { nome: "Cadeira Gamer", preco: 1500, quantidade: 2 },
  { nome: "ControlePS4", preco: 200, quantidade: 6 }
];

const produtosFiltrados = produtos.filter(prod => prod.quantidade > 5);

const total = produtosFiltrados
  .map(prod => prod.preco * prod.quantidade) 
  .reduce((soma, valor) => soma + valor, 0); 

document.getElementById("resultado").textContent = 
  `Valor total: R$ ${total}`;