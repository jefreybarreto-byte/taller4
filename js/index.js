function crearTagConTexto(tag, texto) {
  const elemento = document.createElement(tag);
  elemento.innerHTML = texto;
  return elemento;
}

function adicionarTagABody(elemento) {
  document.body.appendChild(elemento);
}

