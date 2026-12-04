// Referencias a elementos del DOM
const form = document.querySelector('#form-tarea');
const input = document.querySelector('#input-tarea');
const errorMensaje = document.querySelector('#error-mensaje');
const lista = document.querySelector('#lista-tareas');
const vacioMensaje = document.querySelector('#vacio-mensaje');

const totalEl = document.querySelector('#total');
const completadasEl = document.querySelector('#completadas');
const pendientesEl = document.querySelector('#pendientes');
const progresoRelleno = document.querySelector('#progreso-relleno');
const progresoTexto = document.querySelector('#progreso-texto');

// Agregar una tarea nueva al enviar el formulario
form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const texto = input.value.trim();

    if (texto === '') {
        errorMensaje.textContent = 'Escribe una tarea válida antes de agregarla.';
        return;
    }

    errorMensaje.textContent = '';
    crearTarea(texto);
    input.value = '';
    actualizarResumen();
});