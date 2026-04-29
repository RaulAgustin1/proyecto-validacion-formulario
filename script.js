const submitFunction = (event) => {
    if (!validarFormulario()) {
        event.preventDefault(); // Esto previene la actualización de la web
    } else {
        event.preventDefault();
        alert(`Los datos enviados fueron:
Nombre: ${document.getElementById("nombre").value}
Apellido: ${document.getElementById("apellido").value}
Documento: ${document.getElementById("documento").value}
Email: ${document.getElementById("email").value}
Edad: ${document.getElementById("edad").value}
Actividad: ${document.getElementById("actividad").value}
Nivel de estudio: ${document.getElementById("nivelEstudio").value}
        `);
    }
    const valido = validarFormulario(); // Esto será true o false según sea válido o no el formulario
}

document.getElementById("formulario").addEventListener("submit", submitFunction); // Escucha el envío del formulario

function validarFormulario() {

    // Esto valida los campos de texto

    const camposTexto = document.querySelectorAll('input[type="text"]');
    let validacionCorrecta = true;

    camposTexto.forEach(campo => {
        let errorCampo = document.getElementById("error" + campo.id.charAt(0).toUpperCase() + campo.id.slice(1)); // error + ID con la primera letra en mayúscula

        if (campo.value.length == "") {
            mostrarError(errorCampo, "¡Este campo es requerido!");
            validacionCorrecta = false;
        } else if (campo.value.length > 0 && campo.value.length < 3) {
            mostrarError(errorCampo, "¡Este campo debe tener al menos 3 caracteres!");
            validacionCorrecta = false;
        } else {
            ocultarError(errorCampo);
        };
    });

    // Esto valida el campo de email

    const email = document.getElementById("email");
    let errorEmail = document.getElementById("errorEmail");

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { // Este regex valida que el formato del email sea válido
        ocultarError(errorEmail);
    } else {
        mostrarError(errorEmail, "¡Ingrese un correo electrónico válido!");
    };

    // Esto valida la edad

    const edad = document.getElementById("edad");
    let errorEdad = document.getElementById("errorEdad");

    if (edad.value < 18) {
        mostrarError(errorEdad, "¡Debes ser mayor de 18 años para registrarte!");
        validacionCorrecta = false;
    } else {
        ocultarError(errorEdad);
    };

    // Esto valida la actividad

    const actividad = document.getElementById("actividad");
    const errorActividad = document.getElementById("errorActividad");

    if (actividad.value == "") {
        mostrarError(errorActividad, "¡Por favor, selecciona una actividad!");
        validacionCorrecta = false;
    } else {
        ocultarError(errorActividad);
    };

    // Esto valida el nivel de estudio

    const nivelEstudio = document.getElementById("nivelEstudio");
    const errorNivelEstudio = document.getElementById("errorNivelEstudio");

    if (nivelEstudio.value == "") {
        mostrarError(errorNivelEstudio, "¡Por favor, selecciona un nivel de estudio!");
        validacionCorrecta = false;
    } else {
        ocultarError(errorNivelEstudio);
    };

    // Esto valida los términos y condiciones

    const aceptoTerminos = document.getElementById("aceptoTerminos");
    const errorAceptoTerminos = document.getElementById("errorAceptoTerminos");

    if (!aceptoTerminos.checked) {
        mostrarError(errorAceptoTerminos, "¡Debes aceptar los términos y condiciones!");
        validacionCorrecta = false;
    } else {
        ocultarError(errorAceptoTerminos);
    };

    return validacionCorrecta; // Esto dirá si el formulario completo es válido o no
}

const mostrarError = (elemento, mensaje) => {
    elemento.textContent = mensaje;
    elemento.style.display = "block";
}

const ocultarError = (elemento) => {
    elemento.textContent = "";
    elemento.style.display = "none";
}