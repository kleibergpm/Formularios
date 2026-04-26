let currentPage = 1;

let registros = [];

//arreglo para guardar datos temporalmente
let data = {
  persona: {},
  familiares: [],
  condiciones: [],
  internamientos: []
};

// pagina de navegacion
function showPage(n) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page" + n).classList.add("active");

  // Mostrar registros automaticamente en pagina 
  if (n === 5) {
    verRegistros();
  }
}

function next() {
  if (currentPage < 5) {
    currentPage++;
    showPage(currentPage);
  }
}

function prev() {
  if (currentPage > 1) {
    currentPage--;
    showPage(currentPage);
  }
}

// Informacion de los familiares
function addFamiliar() {
  let f = {
    nombre: document.getElementById("famNombre").value,
    parentesco: document.getElementById("famParentesco").value,
    edad: document.getElementById("famEdad").value
  };

  data.familiares.push(f);

  document.getElementById("listaFamiliares").innerHTML +=
    `<li>${f.nombre} - ${f.parentesco} - ${f.edad}</li>`;
}

//= Informacion de las condiciones de salud
function addCondicion() {
  let c = {
    enfermedad: document.getElementById("enfermedad").value,
    tiempo: document.getElementById("tiempo").value
  };

  data.condiciones.push(c);

  document.getElementById("listaCondiciones").innerHTML +=
    `<li>${c.enfermedad} (${c.tiempo})</li>`;
}

// Fechas y centros de internamiento
function addInternamiento() {
  let i = {
    fecha: document.getElementById("fecha").value,
    centro: document.getElementById("centro").value,
    diagnostico: document.getElementById("diagnostico").value
  };

  data.internamientos.push(i);

  document.getElementById("listaInternamientos").innerHTML +=
    `<li>${i.fecha} - ${i.centro}</li>`;
}

//guardar en memoria y mostrar registros
function save() {
  data.persona = {
    nombre: document.getElementById("nombre").value,
    cedula: document.getElementById("cedula").value,
    edad: document.getElementById("edad").value
  };

  // Guardar en memoria
  registros.push(JSON.parse(JSON.stringify(data)));

  alert("Registro agregado");

  // Ir a página 5 directamente
  currentPage = 5;
  showPage(5);

}

// Mostrar todos los registros guardados en memoria
function verRegistros() {
  let contenedor = document.getElementById("listaRegistros");

  if (registros.length === 0) {
    contenedor.innerHTML = "<p>No hay registros aún</p>";
    return;
  }

  contenedor.innerHTML = "";

  registros.forEach((r, index) => {
    contenedor.innerHTML += `
      <div style="border:1px solid #ccc; margin:10px; padding:10px;">
        <strong>Registro ${index + 1}</strong><br>
        Nombre: ${r.persona.nombre}<br>
        Cédula: ${r.persona.cedula}<br>
        Edad: ${r.persona.edad}<br>

        <b>Familiares:</b>
        <ul>
          ${r.familiares.map(f => `<li>${f.nombre} - ${f.parentesco}</li>`).join("")}
        </ul>

        <b>Condiciones:</b>
        <ul>
          ${r.condiciones.map(c => `<li>${c.enfermedad} (${c.tiempo})</li>`).join("")}
        </ul>

        <b>Internamientos:</b>
        <ul>
          ${r.internamientos.map(i => `<li>${i.fecha} - ${i.centro}</li>`).join("")}
        </ul>
      </div>
    `;
  });
}

// resetear formulario y datos temporales
function resetForm() {
  data = {
    persona: {},
    familiares: [],
    condiciones: [],
    internamientos: []
  };

  document.querySelectorAll("input").forEach(i => i.value = "");
  document.querySelectorAll("ul").forEach(u => u.innerHTML = "");
}