function crearElemento(tag){
    return document.createElement(tag)
}

function adicionarTextoATag(texto, tag){
tag.innerHTML = texto
}

function adicionarTagAContenedor(tag, contenedor){
contenedor.appendChild(tag)
}

function adicionarTagABody(tag){
document.body.appendChild(tag)
}

function crearTagConTexto(tag, texto){
const elemento = crearElemento(tag)
adicionarTextoATag(texto, elemento)
return elemento;
}