// 1) Selección de elementos (herramientas DOM)
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// Elementos del Administrador
const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// --- FUNCIONES DE PERSISTENCIA (LOCALSTORAGE) ---

// Guarda el estado actual de la lista en el navegador
const guardarEnStorage = () => {
    const items = [];
    document.querySelectorAll("#lista .item").forEach(li => {
        items.push({
            titulo: li.querySelector(".item__title").textContent,
            tag: li.querySelector(".pill").textContent,
            fecha: li.querySelector(".muted").textContent,
            destacada: li.classList.contains("destacada")
        });
    });
    localStorage.setItem("misNoticias", JSON.stringify(items));
};

// Carga los datos guardados al abrir la página
const cargarStorage = () => {
    const datos = JSON.parse(localStorage.getItem("misNoticias")) || [];
    datos.forEach(d => {
        const nuevo = crearItem(d.titulo, d.tag, d.fecha);
        if (d.destacada) nuevo.classList.add("destacada");
        lista.append(nuevo); // Los añade al final para mantener el orden guardado
    });
};

// 2) Leer contenido y atributos iniciales
idInterno.textContent = nota.dataset.id; 
console.log("Título actual:", titulo.textContent);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
    titulo.textContent = "Panel de Noticias (Actualizado)";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
    nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src
btnCambiarImagen.addEventListener("click", () => {
    const nueva = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
    imgNota.setAttribute("src", nueva);
    texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});

// --- LÓGICA DEL ADMINISTRADOR DE NOTICIAS ---

// Crear elemento de lista (agregar nodos)
function crearItem(titulo, tag, fechaExistente = null) {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `
        <div>
            <strong class="item__title"></strong>
            <div class="item__meta">
                <span class="pill"></span>
                <span class="muted"></span>
            </div>
        </div>
        <div class="actions">
            <button data-action="toggle">Destacar</button>
            <button data-action="delete">Eliminar</button>
        </div>
    `;

    li.querySelector(".item__title").textContent = titulo;
    li.querySelector(".pill").textContent = tag;
    // Si cargamos de storage usamos su fecha, si es nuevo creamos una actual
    li.querySelector(".muted").textContent = fechaExistente || `Creado: ${new Date().toLocaleString()}`;

    return li;
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
    e.preventDefault();

    const tituloVal = inpTitulo.value.trim();
    const tagVal = inpTag.value.trim();

    if (!tituloVal || !tagVal) return;

    const item = crearItem(tituloVal, tagVal);
    lista.prepend(item); 

    formAdd.reset();
    inpTitulo.focus();
    
    // Guardar cambios
    guardarEnStorage();
});

// Delegación de eventos (eliminar y toggle)
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const li = e.target.closest(".item");
    const action = btn.dataset.action;

    if (action === "delete") {
        li.remove();
    }

    if (action === "toggle") {
        li.classList.toggle("destacada");
    }

    // Guardar cambios después de eliminar o destacar
    guardarEnStorage();
});

// --- INICIALIZACIÓN ---
// Cargar datos cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", cargarStorage);