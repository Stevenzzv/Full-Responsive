let main = document.getElementById("cajonetes");
let changeTheme = document.getElementById("theme-toggle");
let cambiatema = document.getElementById("botonin");
let divChange = document.querySelector(".change-theme-og");
let botonespro = document.querySelectorAll(".botones-up");



changeTheme.addEventListener("click", () => {
    document.body.classList.toggle("darkmode");
    divChange.classList.toggle("darkmode");
    cambiatema.classList.toggle("darkmode");
    document.querySelector('h1').classList.toggle("darkmode");
    botonespro.forEach((boton) => {
        boton.classList.toggle("darkmode");
    });
    
    
    if (document.body.classList.contains('darkmode')){
        changeTheme.src = 'assets/images/icon-sun.svg';
    } else {
        changeTheme.src = 'assets/images/icon-moon.svg';
    }
}); 

let container = document.getElementById("cajonetes"); // Main. cajas

let all = document.getElementById("btn-all"); //Botones
let active = document.getElementById("btn-active");
let inactive = document.getElementById("btn-inactive");

all.classList.add("selected"); // Por defecto, el filtro "All" está seleccionado
    
    let datosCajonetes = []; // Aquí guardaremos los datos del fetch
    let filtroActual = "all"; // Aquí recordamos en qué pestaña estamos
    let removed = []; // Aquí guardaremos los items eliminados (opcional)

// PASO 1: Traer los datos una sola vez


function inicializarApp() {
    fetch('data.json')
        .then(res => res.json())
        .then(data => {
            datosCajonetes = data; // <--- GUARDAMOS EN LA VARIABLE EXTERNA
            dibujarPantalla();     // Dibujamos por primera vez
        });
}
// PASO 2: Dibujar basándose en lo que hay en la variable externa
function dibujarPantalla() {
    container.innerHTML = ""; // Limpiamos

    all.classList.toggle("selected", filtroActual === "all");
active.classList.toggle("selected", filtroActual === "active");
inactive.classList.toggle("selected", filtroActual === "inactive");

    datosCajonetes.forEach((item, index) => {
        // Filtramos usando la variable externa 'filtroActual'
        if (filtroActual === "active" && !item.isActive) return;
        if (filtroActual === "inactive" && item.isActive) return;
        if (removed.includes(item.name)) return; // Si queremos ocultar los eliminados

        let elfokincajon = document.createElement("section");
        let checked = item.isActive ? "checked" : "";
        
        elfokincajon.innerHTML = `
           <div>
<img src="${item.logo}" alt="${item.name}">
<div>
<h2>${item.name}</h2>
<p>${item.description}</p>
</div>
</div>
<div class="cajin">
<button class="remove-btn">Remove</button>
<label class="switch">
<input type="checkbox" class="checked-box" ${checked}>
<span class="slider round"></span>
</label>
</div>
`;

        // EL SENSOR: Cuando el usuario toca el switch
        const cb = elfokincajon.querySelector(".checked-box");
        let botonRemove = elfokincajon.querySelector(".remove-btn");

            botonRemove.addEventListener("click", () => {
                removed.push(item.name); // Agregamos a la lista de eliminados
                dibujarPantalla(); // Redibujamos para que desaparezca
            });
        cb.addEventListener('change', () => {
            // ACTUALIZAMOS LA VARIABLE EXTERNA
            item.isActive = cb.checked; 
            
            // Si queremos que desaparezca al cambiar de estado: dibujar de nuevo
            //dibujarPantalla();
        });

        container.appendChild(elfokincajon);
    });
}

// PASO 3: Los botones solo cambian el filtro y mandan a dibujar
all.onclick = () => { filtroActual = "all"; dibujarPantalla(); };
active.onclick = () => { filtroActual = "active"; dibujarPantalla(); };
inactive.onclick = () => { filtroActual = "inactive"; dibujarPantalla(); };

inicializarApp(); // Arrancamos la fokin app
