const inputTarea = document.getElementById("input");
const btnAgregar = document.getElementById("botonagregar");
const tareasTotales= document.getElementById("tareastotales");
const tareasCompletadas= document.getElementById("tareascompletadas");
const listaId= document.getElementById("listaid");
const listaDeTareas= document.getElementById("listadetarea");

const tareas = [];

btnAgregar.addEventListener("click", () => {
  const nuevaTarea = inputTarea.value.trim();
  if (!nuevaTarea) return;

  tareas.push({ id: Date.now(), nombre: nuevaTarea, completado: false });
  inputTarea.value = "";
  render();
});

function borrarTarea(id) {
  const index = tareas.findIndex(t => t.id === id);
  if (index !== -1) tareas.splice(index, 1);
  render();
}

function render() {
  let html = "";
  for (let tarea of tareas) {
    html += `
      <li>
        <input type="checkbox" class="completar-checkbox" data-id="${tarea.id}" ${tarea.completada ? 'checked' : ''}>
        ${tarea.nombre}
        <button class="eliminar-btn" data-id="${tarea.id}">Eliminar</button>
      </li>
    `;
  }
  listaDeTareas.innerHTML = html;


  listaId.innerHTML = tareas.map(t => t.id).join("<ul></ul>");

  const completarCheckboxes = document.querySelectorAll('.completar-checkbox');
  completarCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      const id = parseInt(checkbox.getAttribute('data-id'));
      const tarea = tareas.find(t => t.id === id);
      if (tarea) {
        tarea.completada = checkbox.checked;
        render();
      }
    });
  });

  const eliminarBtns = document.querySelectorAll('.eliminar-btn');
  eliminarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      borrarTarea(id);
    });
  });

  tareasTotales.textContent = tareas.length;
  tareasCompletadas.textContent = tareas.filter(t => t.completada).length;
}
