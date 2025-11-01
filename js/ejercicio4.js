var estudiantes = []

function guardar() {
    var nombre = document.getElementById("nombre")
    var edad = document.getElementById("edad")
    var identificacion = document.getElementById("identificacion")

    let estudiante = {
        nombre: nombre.value,
        edad: edad.value,
        identificacion: identificacion.value
    }

    estudiantes.push(estudiante)
    console.table(estudiantes)

    nombre.value = ""
    edad.value = ""
    identificacion.value = ""
    alert("El estudiante ha sido agregado correctamente.")
}

function consultar() {
    var buscarId = document.getElementById("buscarId").value
    var resultado = document.getElementById("resultado")
    let encontrado = false

    for (const estudiante of estudiantes) {
        if (estudiante.identificacion === buscarId) {
            resultado.innerText =
                "Nombre: " + estudiante.nombre + ", Edad: " + estudiante.edad + ", Número de Identificación: " + estudiante.identificacion;
            encontrado = true
            break
        }
    }

    if (!encontrado) {
        resultado.innerText = "Estudiante no encontrado."
    }
}