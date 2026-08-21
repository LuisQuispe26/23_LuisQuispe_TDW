// ==========================================
// ACCIÓN 1: CAMBIAR TEXTO
// ==========================================

function cambiarTexto() {

    const titulo = document.getElementById("titulo");

    titulo.textContent = "Sistema de Registro de Personas";

}


// ==========================================
// ACCIÓN 2: CAMBIAR CONTENIDO
// ==========================================

function cambiarContenido() {

    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = "El sistema está funcionando correctamente con JavaScript.";

}


// ==========================================
// ACCIÓN 3: CAMBIAR ESTILO
// ==========================================

function cambiarEstilo() {

    const pagina = document.getElementById("pagina");

    pagina.classList.toggle("bg-gray-100");
    pagina.classList.toggle("bg-blue-100");

}


// ==========================================
// REGISTRAR PERSONA
// ==========================================

function registrarPersona() {

    const nombreInput = document.getElementById("nombre");

    const nombre = nombreInput.value.trim();

    if (nombre === "") {

        alert("Ingrese el nombre de una persona.");

        return;
    }


    const lista = document.getElementById("listaPersonas");


    const persona = document.createElement("div");

    persona.className =
        "bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3";


    persona.innerHTML = `
        <p class="font-semibold text-blue-800">
            ${nombre}
        </p>

        <p class="text-gray-600 text-sm">
            Persona registrada correctamente.
        </p>
    `;


    lista.appendChild(persona);


    nombreInput.value = "";

}