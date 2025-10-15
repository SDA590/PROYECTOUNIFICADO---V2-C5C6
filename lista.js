let tareas = [];

// Referencias a los elementos del DOM
const inputTarea = document.getElementById("inputTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");

// Función para agregar una tarea
function agregarTarea() {
  const texto = inputTarea.value.trim();

  if (texto !== "") {
    tareas.push(texto);
    inputTarea.value = ""; // Limpiar input
    renderizarTareas();
  } else {
    alert("Por favor, escribe una tarea antes de añadirla.");
  }
}

// Función para renderizar las tareas en la lista
function renderizarTareas() {
  listaTareas.innerHTML = "";

  tareas.forEach((tarea, index) => {
    const li = document.createElement("li");
    li.textContent = tarea;

    // Crear botón de eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.addEventListener("click", () => {
      eliminarTarea(index);
    });

    li.appendChild(btnEliminar);
    listaTareas.appendChild(li);
  });
}

// Función para eliminar una tarea
function eliminarTarea(index) {
  tareas.splice(index, 1);
  renderizarTareas();
}

// Asignar evento al botón "Añadir Tarea"
btnAgregar.addEventListener("click", agregarTarea);
