function verificarCifras() {
  const num = document.getElementById('numero').value;
  const resultado = document.getElementById('resultado');

  if (num === "") {
    resultado.textContent = "Por favor, ingrese un número.";
    resultado.className = "fw-bold text-danger";
    return;
  }

  const longitud = num.length;

  if (longitud <= 3) {
    resultado.textContent = `El número tiene ${longitud} cifra${longitud == 1 ? '' : 's'}.`;
    resultado.className = "fw-bold text-success";
  } else {
    resultado.textContent = "Error: El número tiene más de 3 cifras.";
    resultado.className = "fw-bold text-danger";
  }
}
