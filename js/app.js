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

// Crea el elemento de una tarea y lo agrega al final de la lista
function crearTarea(texto) {
    const li = document.createElement('li');
    li.classList.add('tarea');

    const span = document.createElement('span');
    span.classList.add('tarea-texto');
    span.textContent = texto;

    const botones = document.createElement('div');
    botones.classList.add('tarea-botones');

    const btnCompletar = document.createElement('button');
    btnCompletar.classList.add('btn-completar');
    btnCompletar.textContent = 'Completar';
    btnCompletar.type = 'button';

    const btnEliminar = document.createElement('button');
    btnEliminar.classList.add('btn-eliminar');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.type = 'button';

    botones.append(btnCompletar, btnEliminar);
    li.append(span, botones);
    lista.append(li);
}

// Delegacion de eventos: un solo listener para Completar/Desmarcar y Eliminar
lista.addEventListener('click', (evento) => {
    const elemento = evento.target;
    const tarea = elemento.closest('.tarea');

    if (!tarea) {
        return;
    }

    if (elemento.classList.contains('btn-completar')) {
        const estaCompletada = tarea.classList.toggle('completada');
        elemento.textContent = estaCompletada ? 'Desmarcar' : 'Completar';
        actualizarResumen();
    } 

    if (elemento.classList.contains('btn-eliminar')) {
        tarea.remove();
        actualizarResumen();
    }
});