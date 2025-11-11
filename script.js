function getById(id) {
  return document.getElementById(id);
}

// 1
getById('calcular').addEventListener('click', () => {
  let peso = Number(getById('peso').value);
  let altura = Number(getById('altura').value);
  let imc = peso / (altura ** 2);
  let resposta = '';

    if (imc < 18.5) {
    resposta = "Abaixo do peso";
  } else if (imc < 24.9) {
    resposta = "Peso normal";
  } else if (imc < 29.9) {
    resposta = "Sobrepeso";
  } else {
    resposta = "Obesidade";
  }

  getById('IMC').innerText = `IMC: ${imc.toFixed(2)}`;
  getById('resultado').innerText = resposta;
});

// 2
let votos = [0, 0, 0];

getById('votar').addEventListener('click', () => {
  let voto = Number(getById('votacao').value);
  if (voto >= 0 && voto < 3) {
    votos[voto]++;
    getById("resposta").innerText = 'Voto confirmado!';
  } else {
    getById("resposta").innerText = 'Voto inválido.';
  }
});

getById("apurar").addEventListener('click', () => {
  let mais_votado;

  if (votos[0] > votos[1] && votos[0] > votos[2]) {
    mais_votado = 'Candidato 1 venceu!';
  } else if (votos[1] > votos[0] && votos[1] > votos[2]) {
    mais_votado = 'Candidato 2 venceu!';
  } else if (votos[2] > votos[0] && votos[2] > votos[1]) {
    mais_votado = 'Candidato 3 venceu!';
  } else {
    mais_votado = 'Empate!';
  }

  getById("resposta").innerText = mais_votado;
});

getById('zerar').addEventListener('click', () => {
  votos = [0, 0, 0];
  getById('resposta').innerText = 'Votos zerados!';
});

// 3
getById("converter").addEventListener("click", () => {
  let valor = Number(getById("valor").value);
  let tipo = Number(getById("conversao").value);
  let resultado3;

  if (isNaN(valor)) {
    getById("resultado3").innerText = "Digite um valor válido!";
    return;
  }

  if (tipo === 0) {
    resultado3 = (valor * 9 / 5) + 32;
    getById("resultado3").innerText = `${valor}°C = ${resultado3.toFixed(2)}°F`;
  } else {
    resultado3 = (valor - 32) * 5 / 9;
    getById("resultado3").innerText = `${valor}°F = ${resultado3.toFixed(2)}°C`;
  }
});

// 4
let total = 0;

getById("adicionar").addEventListener("click", () => {
  let valor = Number(getById("gasto").value);
  if (!isNaN(valor) && valor > 0) {
    total += valor;
    getById('total').innerText = `Total: R$ ${total.toFixed(2)}`;
  }
});

getById("resumo").addEventListener("click", () => {
  let msg = "";
  if (total < 50) msg = "Bom controle!";
  else if (total < 200) msg = "Atenção! Dinheiro não dá em árvore!";
  else msg = "Cuidado! Assim você vai falir!";

  getById("mensagem").innerText = msg;
});

// 5
let numero_random = Math.floor(Math.random() * 10) + 1;

getById('botaoverificar').addEventListener('click', () => {
  let numero_fornecido = Number(getById('numero').value);
  let mensagem = '';

  if (numero_fornecido > numero_random) {
    mensagem = "É MAIOR .";
  } else if (numero_fornecido < numero_random) {
    mensagem = "É MENOR .";
  } else {
    mensagem = "Acertou!";
  }

  getById('acerto').innerText = mensagem;
});
