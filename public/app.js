const API = "http://localhost:3000";

// Crear usuario
async function crearUsuario() {
    const name = document.getElementById("userName").value;

    if (!name) {
        alert("El nombre es obligatorio");
        return;
    }

    await fetch(API + "/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
    });

    document.getElementById("userName").value = "";

    cargarUsuarios();
    cargarUsuariosSelect();
}

// Cargar usuarios
async function cargarUsuarios() {
 const res = await fetch(API + "/users");
 const data = await res.json();

 const lista = document.getElementById("listaUsuarios");
 lista.innerHTML = "";

 data.forEach(u => {
   lista.innerHTML += `<li>${u.id} - ${u.name}</li>`;
 });
}

// Crear tarea
async function crearTarea() {
    const title = document.getElementById("taskTitle").value;
    const user_id = document.getElementById("userId").value;

    if (!title) {
        alert("La tarea es obligatoria");
        return;
    }

    await fetch(API + "/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, user_id })
    });

    document.getElementById("taskTitle").value = "";

    cargarTareas();
}

// Cargar tareas
async function cargarTareas() {
    const res = await fetch(API + "/tasks");
    const data = await res.json();

    const lista = document.getElementById("listaTareas");
    const filtro = document.getElementById("busqueda").value.toLowerCase();

    lista.innerHTML = "";

    data.forEach(t => {
        if (
            t.title.toLowerCase().includes(filtro) ||
            t.id.toString().includes(filtro)
        ) {
            lista.innerHTML += `<li>${t.id} - ${t.title} - ${t.name}<button onclick="editarTarea(${t.id})">Editar</button></li>`;
        }
    });
}
async function cargarUsuariosSelect() {
    const res = await fetch(API + "/users");
    const data = await res.json();

    const select = document.getElementById("userId");
    select.innerHTML = "";

    data.forEach(u => {
        select.innerHTML += `<option value="${u.id}">${u.name}</option>`;
    });
}
async function editarTarea(id) {
    const nuevoTitulo = prompt("Nuevo nombre de la tarea:");

    if (!nuevoTitulo) {
        alert("No puede estar vacío");
        return;
    }

    await fetch(API + "/tasks/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: nuevoTitulo })
    });

    cargarTareas();
}
cargarUsuariosSelect();
cargarUsuarios();
cargarTareas();
