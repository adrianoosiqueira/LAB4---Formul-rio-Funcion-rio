class Funcionario {
  constructor(nome, idade, cargo, salario) {
    this.nome = nome;
    this.idade = idade;
    this.cargo = cargo;
    this.salario = parseFloat(salario);
  }
  toString() {
    return `${this.nome} - ${this.cargo} - R$ ${this.salario.toFixed(2)}`;
  }
}

let funcionarios = [];
let indexEdicao = null;

const form = document.getElementById('form-funcionario');
const tabela = document.querySelector('#tabela-funcionarios tbody');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnAtualizar = document.getElementById('btnAtualizar');
const relatoriosDiv = document.getElementById('relatorios');

function atualizarTabela() {
  tabela.innerHTML = '';
  funcionarios.forEach((f, index) => {
    const row = tabela.insertRow();
    row.insertCell(0).textContent = f.nome;
    row.insertCell(1).textContent = f.idade;
    row.insertCell(2).textContent = f.cargo;
    row.insertCell(3).textContent = f.salario.toFixed(2);
    const acoes = row.insertCell(4);
    acoes.innerHTML = `
      <button onclick="editarFuncionario(${index})">Editar</button>
      <button onclick="excluirFuncionario(${index})">Excluir</button>
    `;
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const idade = document.getElementById('idade').value;
  const cargo = document.getElementById('cargo').value.trim();
  const salario = document.getElementById('salario').value;

  if (!nome || !idade || !cargo || salario === '') {
    alert('Preencha todos os campos.');
    return;
  }

  const novo = new Funcionario(nome, idade, cargo, salario);
  funcionarios.push(novo);
  atualizarTabela();
  form.reset();
});

function excluirFuncionario(index) {
  if (!confirm('Confirma exclusão deste funcionário?')) return;
  funcionarios.splice(index, 1);
  atualizarTabela();
}

function editarFuncionario(index) {
  const f = funcionarios[index];
  document.getElementById('nome').value = f.nome;
  document.getElementById('idade').value = f.idade;
  document.getElementById('cargo').value = f.cargo;
  document.getElementById('salario').value = f.salario;
  btnCadastrar.style.display = 'none';
  btnAtualizar.style.display = 'inline';
  indexEdicao = index;
}

btnAtualizar.onclick = () => {
  const nome = document.getElementById('nome').value.trim();
  const idade = document.getElementById('idade').value;
  const cargo = document.getElementById('cargo').value.trim();
  const salario = document.getElementById('salario').value;

  if (indexEdicao === null) return;
  funcionarios[indexEdicao] = new Funcionario(nome, idade, cargo, salario);
  atualizarTabela();
  form.reset();
  btnCadastrar.style.display = 'inline';
  btnAtualizar.style.display = 'none';
  indexEdicao = null;
};

document.getElementById('btnRelatorios').addEventListener('click', () => {
  const salariosAltos = funcionarios.filter(f => f.salario > 5000);
  const mediaSalario = funcionarios.length ? funcionarios.reduce((acc, f) => acc + f.salario, 0) / funcionarios.length : 0;
  const cargosUnicos = [...new Set(funcionarios.map(f => f.cargo))];
  const nomesMaiusculos = funcionarios.map(f => f.nome.toUpperCase());

  relatoriosDiv.innerHTML = `
    <p><strong>Funcionários com salário > 5000:</strong> ${salariosAltos.map(f => f.nome).join(', ') || 'Nenhum'}</p>
    <p><strong>Média salarial:</strong> R$ ${mediaSalario.toFixed(2)}</p>
    <p><strong>Cargos únicos:</strong> ${cargosUnicos.join(', ') || 'Nenhum'}</p>
    <p><strong>Nomes em maiúsculo:</strong> ${nomesMaiusculos.join(', ') || 'Nenhum'}</p>
  `;
});
