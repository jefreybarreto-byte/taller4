let numeroSecreto = Math.floor(Math.random() * 100) + 1;

function verificarIntento() {
    const input = document.getElementById('numeroUsuario');
    const valor = Number(input.value);
    const mensaje = document.getElementById('mensaje');

    if (!valor) {
        mensaje.textContent = "Por favor, ingresa un número válido.";
        return;
    }

    if (valor === numeroSecreto) {
        mensaje.textContent = "¡Correcto! El número era " + numeroSecreto;
    } else if (valor < numeroSecreto) {
        mensaje.textContent = 'El número es más alto.';
    } else {
        mensaje.textContent = 'El número es más bajo.';
    }
}

document.getElementById('btnAdivinar').onclick = verificarIntento;